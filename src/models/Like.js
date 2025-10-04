import mongoose from "mongoose";

const LikeSchema = new mongoose.Schema(
  {
    // The user who performed the like action
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // The prompt that was liked
    prompt: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Prompt",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// The database will now throw an error if you try to insert a document
// with the same user and prompt ID pair more than once.

LikeSchema.index({ user: 1, prompt: 1 }, { unique: true });

export default mongoose.models.Like || mongoose.model("Like", LikeSchema);
