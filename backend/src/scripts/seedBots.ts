import "dotenv/config";
import bcrypt from "bcryptjs";
import { supabase } from "../supabaseClient";

type BotPersona = {
  email: string;
  alias: string;
  vibeLine: string;
  interests: string[];
};

const personas: BotPersona[] = [
  {
    email: "bot1@veiledvibes.local",
    alias: "MidnightMuse",
    vibeLine: "Late-night playlists and deeper talks",
    interests: ["lo-fi", "deep chats", "night walks"]
  },
  {
    email: "bot2@veiledvibes.local",
    alias: "SunriseSoul",
    vibeLine: "Early mornings, coffee rituals, and soft starts",
    interests: ["sunrises", "coffee", "journaling"]
  },
  {
    email: "bot3@veiledvibes.local",
    alias: "PixelPoet",
    vibeLine: "Design, code, and tiny pieces of internet art",
    interests: ["design", "indie hacking", "pixel art"]
  },
  {
    email: "bot4@veiledvibes.local",
    alias: "WanderWave",
    vibeLine: "Backpacks, hostels, and stories from wrong trains",
    interests: ["solo travel", "hostels", "photography"]
  },
  {
    email: "bot5@veiledvibes.local",
    alias: "QuietComet",
    vibeLine: "Introvert energy with occasional bursts of chaos",
    interests: ["reading", "anime", "game nights"]
  },
  {
    email: "bot6@veiledvibes.local",
    alias: "NeonNomad",
    vibeLine: "City lights, rooftop views, and street food missions",
    interests: ["street food", "city walks", "long drives"]
  },
  {
    email: "bot7@veiledvibes.local",
    alias: "BinaryBard",
    vibeLine: "Bug fixing by day, guitar riffs by night",
    interests: ["coding", "rock music", "meetups"]
  },
  {
    email: "bot8@veiledvibes.local",
    alias: "VelvetVoid",
    vibeLine: "Soft aesthetics, heavy playlists, gentle replies",
    interests: ["aesthetics", "alt music", "journaling"]
  },
  {
    email: "bot9@veiledvibes.local",
    alias: "CosmicChai",
    vibeLine: "Astrology charts, tarot pulls, and chai refills",
    interests: ["astrology", "tarot", "chai"]
  },
  {
    email: "bot10@veiledvibes.local",
    alias: "StudioSage",
    vibeLine: "Paint-stained hands and playlists on loop",
    interests: ["painting", "museum dates", "indie films"]
  },
  {
    email: "bot11@veiledvibes.local",
    alias: "CircuitHeart",
    vibeLine: "Robotics, sci-fi, and overthinking everything",
    interests: ["sci-fi", "robotics", "podcasts"]
  },
  {
    email: "bot12@veiledvibes.local",
    alias: "LoFiLighthouse",
    vibeLine: "Study sessions, calm beats, and gentle check-ins",
    interests: ["lo-fi", "focus sessions", "minimalism"]
  },
  {
    email: "bot13@veiledvibes.local",
    alias: "AfterglowInk",
    vibeLine: "Spoken word, night walks, and open mics",
    interests: ["poetry", "open mics", "city nights"]
  },
  {
    email: "bot14@veiledvibes.local",
    alias: "SoftGlitch",
    vibeLine: "Digital art, broken pixels, and soft chaos",
    interests: ["glitch art", "synthwave", "gaming"]
  },
  {
    email: "bot15@veiledvibes.local",
    alias: "ForestFrequency",
    vibeLine: "Hikes, rivers, and disappearing offline for days",
    interests: ["hiking", "camping", "acoustic playlists"]
  },
  {
    email: "bot16@veiledvibes.local",
    alias: "CandleCode",
    vibeLine: "Clean commits, messy candles, cozy rooms",
    interests: ["candles", "frontend", "cozy cafes"]
  },
  {
    email: "bot17@veiledvibes.local",
    alias: "EchoAurora",
    vibeLine: "Northern lights, quiet cabins, loud laughs",
    interests: ["auroras", "travel", "board games"]
  },
  {
    email: "bot18@veiledvibes.local",
    alias: "RetroRebel",
    vibeLine: "VHS films, old consoles, and new ideas",
    interests: ["retro games", "vinyl", "thrift shops"]
  },
  {
    email: "bot19@veiledvibes.local",
    alias: "OceanOrbit",
    vibeLine: "Sea breeze, long talks, and late-night drives",
    interests: ["beaches", "road trips", "podcasts"]
  },
  {
    email: "bot20@veiledvibes.local",
    alias: "NeonNovella",
    vibeLine: "Bookstores, neon signs, and half-finished drafts",
    interests: ["writing", "bookstores", "soundtracks"]
  }
];

async function main() {
  for (const persona of personas) {
    const { data: existing, error: existingError } = await supabase
      .from("users")
      .select("id")
      .eq("email", persona.email)
      .maybeSingle();

    if (existingError) {
      console.error("Error checking existing bot user", persona.email, existingError);
      continue;
    }

    if (existing) {
      console.log("Bot user already exists", persona.email, "id", existing.id);
      continue;
    }

    const passwordHash = await bcrypt.hash("bot-password", 12);

    const { data: created, error: insertError } = await supabase
      .from("users")
      .insert({
        email: persona.email,
        password_hash: passwordHash,
        alias: persona.alias,
        is_premium: false,
        vibe_line: persona.vibeLine,
        interests: persona.interests
      })
      .select("id")
      .single();

    if (insertError || !created) {
      console.error("Failed to create bot user", persona.email, insertError);
    } else {
      console.log("Created bot user", persona.email, "id", created.id);
    }
  }

  console.log("Seeding complete");
}

void main();

