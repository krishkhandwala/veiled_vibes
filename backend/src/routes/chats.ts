import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { supabase } from "../supabaseClient";

const router = Router();

router.get("/", requireAuth, async (request, response) => {
  const userId = request.authUserId;

  const { data: chats, error } = await supabase
    .from("chats")
    .select("id, participants")
    .contains("participants", [userId]);

  if (error || !chats) {
    return response.json({ chats: [] });
  }

  const partnerIds = Array.from(
    new Set(
      chats
        .map((chat) => (chat.participants as string[]).find((participant) => participant !== userId))
        .filter((id): id is string => Boolean(id))
    )
  );

  const { data: partners } = await supabase
    .from("users")
    .select("id, alias")
    .in("id", partnerIds);

  const partnerMap = new Map<string, string>();
  (partners ?? []).forEach((partner) => {
    partnerMap.set(partner.id as string, partner.alias as string);
  });

  return response.json({
    chats: chats.map((chat) => {
      const participants = chat.participants as string[];
      const partnerId = participants.find((participant) => participant !== userId) ?? "";
      return {
        id: chat.id,
        partnerAlias: partnerMap.get(partnerId) ?? "Anonymous match"
      };
    })
  });
});

router.post("/start", requireAuth, async (request, response) => {
  const userId = request.authUserId;
  const { targetUserId } = request.body as { targetUserId?: string };

  if (!targetUserId) {
    return response.status(400).json({ message: "targetUserId is required" });
  }

  const { data: existingChats } = await supabase
    .from("chats")
    .select("id, participants")
    .contains("participants", [userId, targetUserId])
    .limit(1);

  if (existingChats && existingChats.length > 0) {
    return response.json({ chatId: existingChats[0].id });
  }

  const { data: created, error } = await supabase
    .from("chats")
    .insert({
      participants: [userId, targetUserId],
      message_count: 0,
      reveal_status: "locked"
    })
    .select("id")
    .single();

  if (error || !created) {
    return response.status(500).json({ message: "Unable to start chat" });
  }

  return response.json({ chatId: created.id });
});

export default router;

