import type { Server as HttpServer } from "http";
import { Server } from "socket.io";
import { config } from "../config";
import { moderatePlaintext } from "./moderatePlaintext";
import { supabase } from "../supabaseClient";

type BotUser = {
  id: string;
  alias: string;
  vibe_line: string | null;
  interests: string[] | null;
  email: string;
};

function buildBotReply(input: string, bot: BotUser) {
  const lowered = input.toLowerCase();
  const interests = bot.interests ?? [];
  const interestSnippet = interests.length > 0 ? interests[0] : null;

  if (lowered.includes("music")) {
    return `I am very much a ${interestSnippet ?? "music"} person. What do you usually listen to?`;
  }
  if (lowered.includes("work") || lowered.includes("job") || lowered.includes("study")) {
    return "I love hearing about what people are building or learning. What does a typical day look like for you?";
  }
  if (lowered.includes("where") && lowered.includes("from")) {
    return "Let’s keep locations a bit mysterious for now, but I’m definitely a night-owl timezone.";
  }
  if (lowered.includes("hobby") || lowered.includes("free time")) {
    return `Honestly, most of my free time goes into ${interestSnippet ?? "random side quests"}. What about you?`;
  }

  const base = bot.vibe_line ?? "I’m mostly here for good conversations and slow-burn connections.";
  return `${base} That sounds interesting, tell me more about that.`;
}

export function createSocketServer(httpServer: HttpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: config.corsOrigin,
      credentials: true
    }
  });

  io.on("connection", (socket) => {
    socket.on("join_room", (roomId: string) => {
      socket.join(roomId);
    });

    socket.on(
      "send_message",
      async (payload: { chatId: string; senderId: string; text: string }) => {
        const safeText = moderatePlaintext(payload.text);

        const { data: chat, error: chatError } = await supabase
          .from("chats")
          .select("id, message_count, reveal_status, participants")
          .eq("id", payload.chatId)
          .single();
        if (chatError || !chat) {
          return;
        }

        const participants = (chat.participants as string[]) ?? [];
        if (!participants.includes(payload.senderId)) {
          return;
        }

        const { data: message, error: messageError } = await supabase
          .from("messages")
          .insert({
            chat_id: chat.id,
            sender_id: payload.senderId,
            text: safeText
          })
          .select("id, created_at")
          .single();
        if (messageError || !message) {
          return;
        }

        let newRevealStatus = chat.reveal_status as "locked" | "pending" | "revealed";
        const newCount = (chat.message_count as number) + 1;
        if (newCount >= 100 && newRevealStatus === "locked") {
          newRevealStatus = "pending";
        }

        await supabase
          .from("chats")
          .update({ message_count: newCount, reveal_status: newRevealStatus })
          .eq("id", chat.id);

        io.to(payload.chatId).emit("receive_message", {
          id: message.id,
          chatId: chat.id,
          senderId: payload.senderId,
          text: safeText,
          createdAt: message.created_at,
          messageCount: newCount,
          revealStatus: newRevealStatus
        });

        const otherParticipantId =
          participants.find((participant) => participant !== payload.senderId) ?? null;

        if (otherParticipantId) {
          const { data: botCandidate } = await supabase
            .from("users")
            .select("id, alias, email, vibe_line, interests")
            .eq("id", otherParticipantId)
            .maybeSingle();

          if (botCandidate && botCandidate.email.startsWith("bot")) {
            const replyText = buildBotReply(safeText, botCandidate as BotUser);

            const { data: botMessage, error: botError } = await supabase
              .from("messages")
              .insert({
                chat_id: chat.id,
                sender_id: botCandidate.id,
                text: replyText
              })
              .select("id, created_at")
              .single();

            if (!botError && botMessage) {
              const updatedCount = newCount + 1;

              await supabase
                .from("chats")
                .update({ message_count: updatedCount })
                .eq("id", chat.id);

              io.to(payload.chatId).emit("receive_message", {
                id: botMessage.id,
                chatId: chat.id,
                senderId: botCandidate.id,
                text: replyText,
                createdAt: botMessage.created_at,
                messageCount: updatedCount,
                revealStatus: newRevealStatus
              });
            }
          }
        }
      }
    );

    socket.on("typing", (payload: { chatId: string; senderId: string }) => {
      socket.to(payload.chatId).emit("typing", payload);
    });

    socket.on(
      "reveal_request",
      async (payload: { chatId: string; userIndex: 1 | 2; choice: boolean }) => {
        const { data: chat, error: chatError } = await supabase
          .from("chats")
          .select(
            "id, message_count, reveal_status, user1_reveal_choice, user2_reveal_choice"
          )
          .eq("id", payload.chatId)
          .single();
        if (chatError || !chat || chat.reveal_status === "revealed") {
          return;
        }
        if ((chat.message_count as number) < 100) {
          return;
        }

        const updates: Record<string, unknown> = {};
        if (payload.userIndex === 1) {
          updates.user1_reveal_choice = payload.choice;
        } else {
          updates.user2_reveal_choice = payload.choice;
        }

        const user1Choice =
          payload.userIndex === 1 ? payload.choice : (chat.user1_reveal_choice as boolean | null);
        const user2Choice =
          payload.userIndex === 2 ? payload.choice : (chat.user2_reveal_choice as boolean | null);

        let revealStatus = chat.reveal_status as "locked" | "pending" | "revealed";
        let revealSuccess = false;
        let declined = false;

        if (user1Choice === false || user2Choice === false) {
          declined = true;
        }
        if (user1Choice && user2Choice) {
          revealStatus = "revealed";
          revealSuccess = true;
        }

        updates.reveal_status = revealStatus;

        await supabase.from("chats").update(updates).eq("id", chat.id);

        await supabase.from("analytics").insert({
          chat_id: chat.id,
          messages_before_reveal: chat.message_count,
          reveal_success: revealSuccess,
          declined,
          time_spent_seconds: 0
        });

        io.to(payload.chatId).emit("reveal_status_update", {
          chatId: chat.id,
          revealStatus
        });
      }
    );
  });

  return io;
}
