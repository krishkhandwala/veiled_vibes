import "dotenv/config";
import bcrypt from "bcryptjs";
import { supabase } from "../supabaseClient";

async function main() {
  const email = "bot@veiledvibes.local";

  const { data: existing, error: existingError } = await supabase
    .from("users")
    .select("id")
    .eq("email", email)
    .maybeSingle();

  if (existingError) {
    console.error("Error checking existing bot user", existingError);
    process.exit(1);
  }

  if (existing) {
    console.log("Bot user already exists with id", existing.id);
    process.exit(0);
  }

  const passwordHash = await bcrypt.hash("bot-password", 12);

  const { data: created, error: insertError } = await supabase
    .from("users")
    .insert({
      email,
      password_hash: passwordHash,
      alias: "MidnightMuse",
      is_premium: false,
      vibe_line: "Late-night playlists and deeper talks",
      interests: ["lo-fi", "deep chats", "night walks"]
    })
    .select("id")
    .single();

  if (insertError || !created) {
    console.error("Failed to create bot user", insertError);
    process.exit(1);
  }

  console.log("Bot user created with id", created.id);
  process.exit(0);
}

void main();

