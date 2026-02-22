import { Schema, model, type Document, type Types } from "mongoose";

export interface MessageDocument extends Document {
  chatId: Types.ObjectId;
  senderId: Types.ObjectId;
  encryptedText: string;
  createdAt: Date;
}

const messageSchema = new Schema<MessageDocument>(
  {
    chatId: { type: Schema.Types.ObjectId, ref: "Chat", required: true },
    senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    encryptedText: { type: String, required: true }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const MessageModel = model<MessageDocument>("Message", messageSchema);

