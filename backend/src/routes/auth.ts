import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { config } from "../config";
import { requireAuth } from "../middleware/auth";
import { supabase } from "../supabaseClient";

const router = Router();

function generateAlias() {
  const adjectives = ["Midnight", "Velvet", "Neon", "Silent", "Crimson", "Lunar"];
  const nouns = ["Muse", "Echo", "Pulse", "Aura", "Shadow", "Signal"];
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  return `${adjective}${noun}`;
}

router.post("/signup", async (request, response) => {
  const { email, password, alias } = request.body as {
    email?: string;
    password?: string;
    alias?: string;
  };

  if (!email || !password) {
    return response.status(400).json({ message: "Email and password are required" });
  }

  const { data: existing, error: existingError } = await supabase
    .from("users")
    .select("id")
    .eq("email", email)
    .maybeSingle();
  if (existingError) {
    return response.status(500).json({ message: "Error checking existing user" });
  }
  if (existing) {
    return response.status(409).json({ message: "Email already in use" });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const finalAlias = alias && alias.trim().length > 0 ? alias.trim() : generateAlias();

  const { data: created, error: insertError } = await supabase
    .from("users")
    .insert({
      email,
      password_hash: passwordHash,
      alias: finalAlias,
      is_premium: false
    })
    .select("id, alias, is_premium")
    .single();

  if (insertError || !created) {
    return response.status(500).json({ message: "Unable to create user" });
  }

  const token = jwt.sign({ userId: created.id }, config.jwtSecret, { expiresIn: "30d" });
  response.cookie(config.jwtCookieName, token, {
    httpOnly: true,
    secure: config.nodeEnv === "production",
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24 * 30
  });

  return response.status(201).json({
    user: {
      id: created.id,
      alias: created.alias,
      isPremium: created.is_premium ?? false
    }
  });
});

router.post("/login", async (request, response) => {
  const { email, password } = request.body as { email?: string; password?: string };

  if (!email || !password) {
    return response.status(400).json({ message: "Email and password are required" });
  }

  const { data: user, error } = await supabase
    .from("users")
    .select("id, password_hash, alias, is_premium")
    .eq("email", email)
    .single();

  if (error || !user) {
    return response.status(401).json({ message: "Invalid credentials" });
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    return response.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ userId: user.id }, config.jwtSecret, { expiresIn: "30d" });
  response.cookie(config.jwtCookieName, token, {
    httpOnly: true,
    secure: config.nodeEnv === "production",
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24 * 30
  });

  return response.json({
    user: {
      id: user.id,
      alias: user.alias,
      isPremium: user.is_premium ?? false
    }
  });
});

router.post("/logout", (request, response) => {
  response.clearCookie(config.jwtCookieName);
  return response.status(204).end();
});

router.get("/me", requireAuth, async (request, response) => {
  const { data: user, error } = await supabase
    .from("users")
    .select("id, email, alias, is_premium")
    .eq("id", request.authUserId)
    .single();
  if (error || !user) {
    return response.status(404).json({ message: "User not found" });
  }
  return response.json({
    user: {
      id: user.id,
      email: user.email,
      alias: user.alias,
      isPremium: user.is_premium ?? false
    }
  });
});

export default router;
