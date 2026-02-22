import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config";

export interface AuthPayload {
  userId: string;
}

declare module "express-serve-static-core" {
  interface Request {
    authUserId?: string;
  }
}

export function requireAuth(request: Request, response: Response, next: NextFunction) {
  const token =
    request.cookies[config.jwtCookieName] ??
    (request.headers.authorization?.startsWith("Bearer ")
      ? request.headers.authorization.slice("Bearer ".length)
      : undefined);

  if (!token) {
    return response.status(401).json({ message: "Authentication required" });
  }

  try {
    const payload = jwt.verify(token, config.jwtSecret) as AuthPayload;
    request.authUserId = payload.userId;
    return next();
  } catch {
    return response.status(401).json({ message: "Invalid token" });
  }
}

