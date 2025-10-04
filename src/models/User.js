import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required."],
    },
    email: {
      type: String,
      required: [true, "Email is required."],
      unique: true,
    },
    image: {
      type: String, // URL for the user's profile picture, provided by NextAuth.
    },
    savedPrompts: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Prompt",
        },
      ],
      default: [],
    },
    role: {
      type: String,
      enum: ["normalUser", "admin"],
      default: "normalUser",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
