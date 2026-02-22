import { Schema, model, type Document } from "mongoose";

export interface UserDocument extends Document {
  email: string;
  passwordHash: string;
  alias: string;
  realName?: string;
  age?: number;
  gender?: string;
  interestedIn?: string;
  interests: string[];
  vibeLine?: string;
  profilePhoto?: string;
  isPremium: boolean;
  createdAt: Date;
  blockedUserIds: string[];
}

const userSchema = new Schema<UserDocument>(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    alias: { type: String, required: true },
    realName: String,
    age: Number,
    gender: String,
    interestedIn: String,
    interests: { type: [String], default: [] },
    vibeLine: String,
    profilePhoto: String,
    isPremium: { type: Boolean, default: false },
    blockedUserIds: { type: [String], default: [] }
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

export const UserModel = model<UserDocument>("User", userSchema);

