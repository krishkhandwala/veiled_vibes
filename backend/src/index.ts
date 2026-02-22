import http from "http";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import { config } from "./config";
import { connectDatastores } from "./db";
import authRoutes from "./routes/auth";
import matchesRoutes from "./routes/matches";
import chatsRoutes from "./routes/chats";
import { createSocketServer } from "./socket";

async function start() {
  await connectDatastores();

  const app = express();

  app.set("trust proxy", 1);
  app.use(
    cors({
      origin: config.corsOrigin,
      credentials: true
    })
  );
  app.use(helmet());
  app.use(express.json());
  app.use(cookieParser());
  app.use(
    rateLimit({
      windowMs: 60_000,
      max: 120
    })
  );

  app.get("/health", (_request, response) => {
    response.json({ ok: true });
  });

  app.use("/auth", authRoutes);
  app.use("/matches", matchesRoutes);
  app.use("/chats", chatsRoutes);

  const server = http.createServer(app);
  createSocketServer(server);

  server.listen(config.port, () => {
    console.log(`Veiled Vibes backend listening on port ${config.port}`);
  });
}

void start();
