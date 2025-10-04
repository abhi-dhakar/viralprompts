import mongoose, { Schema } from "mongoose";

const PromptSchema = new Schema(
  {
    promptText: {
      type: String,
      required: [true, "Prompt text is required."],
      trim: true,
    },
    negativePrompt: {
      type: String,
      trim: true, // Optional
    },
    aiModel: {
      type: String,
      required: [true, "The AI model is required."],
    },
    tags: {
      type: [String],
    },
    exampleImages: {
      type: [
        {
          url: { type: String, required: true },
          public_id: { type: String, required: true },
        },
      ],
      validate: [
        (v) => Array.isArray(v) && v.length > 0,
        "At least one example image is required.",
      ],
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    slug: {
      type: String,
      required: [true, "A unique slug is required for the URL."],
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Prompt || mongoose.model("Prompt", PromptSchema);
