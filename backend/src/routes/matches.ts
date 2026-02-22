import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { supabase } from "../supabaseClient";

const router = Router();

router.get("/", requireAuth, async (request, response) => {
  const currentUserId = request.authUserId;
  const limit = 20;

  const { data: humanSuggestions, error: humansError } = await supabase
    .from("users")
    .select("id, alias, vibe_line, interests, email")
    .neq("id", currentUserId)
    .not("email", "ilike", "bot%")
    .limit(limit);

  if (humansError) {
    return response.json({ matches: [] });
  }

  const humans = humanSuggestions ?? [];
  const remaining = limit - humans.length;

  let bots: typeof humans = [];

  if (remaining > 0) {
    const { data: botSuggestions, error: botsError } = await supabase
      .from("users")
      .select("id, alias, vibe_line, interests, email")
      .like("email", "bot%")
      .limit(remaining);

    if (!botsError && botSuggestions) {
      bots = botSuggestions;
    }
  }

  const combined = [...humans, ...bots];

  return response.json({
    matches: combined.map((user) => ({
      id: user.id,
      alias: user.alias,
      vibeLine: user.vibe_line ?? "Looking for a real connection.",
      interests: (user.interests as string[]) ?? []
    }))
  });
});

export default router;
