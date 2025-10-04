"use server"; // This directive marks all functions in this file as server-side only

import connectDB from "../db";
import Prompt from "@/models/Prompt";
import User from "@/models/User";
import Like from "@/models/Like";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function getAllPrompts() {
  try {
    await connectDB();

    const prompts = await Prompt.find({})
      .populate({
        path: "author", // The field in the Prompt model we want to populate
        model: User, // The model to use for population
        select: "name image", // Specify which fields of the User to return
      })
      .sort({ createdAt: -1 }); // Sort by newest first

    return JSON.parse(JSON.stringify(prompts));
  } catch (error) {
    console.error("Failed to fetch prompts:", error);
    return [];
  }
}

export async function getPromptBySlug(slug) {
  try {
    await connectDB();

    const prompt = await Prompt.findOne({ slug: slug }).populate({
      path: "author",
      model: User,
      select: "name image",
    });

    if (!prompt) {
      
     // console.log("prompt is not found by using slug");
      return null;
    }

    return JSON.parse(JSON.stringify(prompt));
  } catch (error) {
    console.error("Failed to fetch prompt by slug:", error);
    return null;
  }
}

export async function getPromptLikeCount(promptId) {
  try {
    await connectDB();
    const count = await Like.countDocuments({ prompt: promptId });
    return count;
  } catch (error) {
    console.error("Failed to fetch like count:", error);
    return 0;
  }
}

export async function hasUserLikedPrompt(promptId) {
  const session = await getServerSession(authOptions);
  if (!session) return false;

  try {
    await connectDB();
    const like = await Like.findOne({
      prompt: promptId,
      user: session.user.id,
    });
    return !!like; // Returns true if a like document is found, false otherwise
  } catch (error) {
    console.error("Failed to check user like status:", error);
    return false;
  }
}

export async function hasUserSavedPrompt(promptId) {
  const session = await getServerSession(authOptions);
  if (!session) return false;

  try {
    await connectDB();
    // Find the user and check if the promptId is in their savedPrompts array.
    // The second argument `{ savedPrompts: 1 }` is a projection to only fetch the necessary field.
    const user = await User.findById(session.user.id, { savedPrompts: 1 });
    if (!user) return false;

    // The `some` method is a clean way to check for existence in an array of ObjectIDs
    return user.savedPrompts.some((savedId) => savedId.toString() === promptId);
  } catch (error) {
    console.error("Failed to check user save status:", error);
    return false;
  }
}

export async function getPromptsByCurrentUser() {
  const session = await getServerSession(authOptions);
  if (!session) return []; // Return empty array if not logged in

  try {
    await connectDB();
    const prompts = await Prompt.find({ author: session.user.id })
      .populate({ path: "author", model: User, select: "name image" })
      .sort({ createdAt: -1 });

    return JSON.parse(JSON.stringify(prompts));
  } catch (error) {
    console.error("Failed to fetch user's submitted prompts:", error);
    return [];
  }
}

export async function getSavedPromptsForCurrentUser() {
  const session = await getServerSession(authOptions);
  if (!session) return [];

  try {
    await connectDB();
  
    const user = await User.findById(session.user.id)
      .select("savedPrompts")
      .populate({
        path: "savedPrompts",
        model: Prompt,
        populate: {
          path: "author",
          model: User,
          select: "name image",
        },
      });

    if (!user) return [];

    return JSON.parse(JSON.stringify(user.savedPrompts.reverse())); // reverse to show newest saves first
  } catch (error) {
    console.error("Failed to fetch user's saved prompts:", error);
    return [];
  }
}

export async function searchPrompts(searchQuery) {
  
  if (!searchQuery || searchQuery.trim() === "") {
    return [];
  }

  try {
    await connectDB();

    // Use the $text operator to perform a search on your text index.
    const prompts = await Prompt.find(
      { $text: { $search: searchQuery } },
      { score: { $meta: "textScore" } }
    )
      .sort({ score: { $meta: "textScore" } })
      .populate({
        path: "author",
        model: User,
        select: "name image",
      });

    return JSON.parse(JSON.stringify(prompts));
  } catch (error) {
    console.error("Failed to search prompts:", error);
    return [];
  }
}

export async function getPromptsByTag(tagName) {
  if (!tagName) {
    return [];
  }

  try {
    await connectDB();

    const prompts = await Prompt.find({ tags: tagName })
      .sort({ createdAt: -1 }) // Sort by newest first
      .populate({
        path: "author",
        model: User,
        select: "name image",
      });

    return JSON.parse(JSON.stringify(prompts));
  } catch (error) {
    console.error("Failed to fetch prompts by tag:", error);
    return [];
  }
}
