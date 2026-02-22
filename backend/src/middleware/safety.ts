import type { Request, Response, NextFunction } from "express";

const phonePattern = /(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}/;
const urlPattern = /(https?:\/\/[^\s]+)/i;
const profanityList = ["fuck", "shit", "bitch"];

export function moderateMessage(request: Request, response: Response, next: NextFunction) {
  const text = String(request.body.text ?? "");

  const lowered = text.toLowerCase();
  if (profanityList.some((word) => lowered.includes(word))) {
    return response.status(400).json({ message: "Message failed moderation" });
  }

  if (phonePattern.test(text)) {
    return response.status(400).json({ message: "Sharing phone numbers is not allowed yet" });
  }

  request.body.text = text.replace(urlPattern, "[link hidden until reveal]");

  return next();
}

