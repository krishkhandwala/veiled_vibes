import { Schema, model, type Document } from "mongoose";

export interface AnalyticsDocument extends Document {
  chatId: string;
  messagesBeforeReveal: number;
  revealSuccess: boolean;
  declined: boolean;
  timeSpentSeconds: number;
}

const analyticsSchema = new Schema<AnalyticsDocument>(
  {
    chatId: { type: String, index: true },
    messagesBeforeReveal: { type: Number, default: 0 },
    revealSuccess: { type: Boolean, default: false },
    declined: { type: Boolean, default: false },
    timeSpentSeconds: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const AnalyticsModel = model<AnalyticsDocument>("Analytics", analyticsSchema);

