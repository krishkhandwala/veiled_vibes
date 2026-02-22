import { Schema, model, type Document, type Types } from "mongoose";

export type RevealStatus = "locked" | "pending" | "revealed";

export interface ChatDocument extends Document {
  participants: Types.ObjectId[];
  messageCount: number;
  revealStatus: RevealStatus;
  user1RevealChoice?: boolean | null;
  user2RevealChoice?: boolean | null;
  createdAt: Date;
}

const chatSchema = new Schema<ChatDocument>(
  {
    participants: [{ type: Schema.Types.ObjectId, ref: "User", required: true }],
    messageCount: { type: Number, default: 0 },
    revealStatus: {
      type: String,
      enum: ["locked", "pending", "revealed"],
      default: "locked"
    },
    user1RevealChoice: { type: Boolean, default: null },
    user2RevealChoice: { type: Boolean, default: null }
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

export const ChatModel = model<ChatDocument>("Chat", chatSchema);

