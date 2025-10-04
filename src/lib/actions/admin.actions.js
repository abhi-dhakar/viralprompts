"use server";

import connectDB from "../db";
import Prompt from "@/models/Prompt";
import User from "@/models/User";
import Like from "@/models/Like";
import mongoose from "mongoose";

export async function getTotalPrompts() {
  try {
    await connectDB();
    const count = await Prompt.countDocuments();
    return count;
  } catch (error) {
    console.error("Failed to fetch prompt count:", error);
    return 0;
  }
}

export async function getTotalUsers() {
  try {
    await connectDB();
    const count = await User.countDocuments();
    return count;
  } catch (error) {
    console.error("Failed to fetch user count:", error);
    return 0;
  }
}

export async function getTotalLikes() {
  try {
    await connectDB();
    const count = await Like.countDocuments();
    return count;
  } catch (error) {
    console.error("Failed to fetch like count:", error);
    return 0;
  }
}


export async function getRecentPrompts(limit = 5) {
  try {
    await connectDB();
    const prompts = await Prompt.find({})
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate({
        path: "author",
        model: User,
        select: "name",
      });
    return JSON.parse(JSON.stringify(prompts));
  } catch (error) {
    console.error("Failed to fetch recent prompts:", error);
    return [];
  }
}

export async function getPaginatedPrompts({ page = 1, limit = 10 }) {
  try {
    await connectDB();

    const skip = (page - 1) * limit;

    const prompts = await Prompt.find({})
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate({
        path: "author",
        model: User,
        select: "name",
      });

    const totalPrompts = await Prompt.countDocuments();
    const totalPages = Math.ceil(totalPrompts / limit);

    return {
      prompts: JSON.parse(JSON.stringify(prompts)),
      totalPages,
      currentPage: page,
    };
  } catch (error) {
    console.error("Failed to fetch paginated prompts:", error);
    return { prompts: [], totalPages: 0, currentPage: 1 };
  }
}

export async function getPromptById(promptId) {
  if (!mongoose.Types.ObjectId.isValid(promptId)) {
    return null;
  }
  try {
    await connectDB();
    const prompt = await Prompt.findById(promptId);
    if (!prompt) return null;
    return JSON.parse(JSON.stringify(prompt));
  } catch (error) {
    console.error("Failed to fetch prompt by ID:", error);
    return null;
  }
}

export async function getPaginatedUsers({ page = 1, limit = 10 }) {
  try {
    await connectDB();
    const skip = (page - 1) * limit;

    const users = await User.find({})
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalUsers = await User.countDocuments();
    const totalPages = Math.ceil(totalUsers / limit);

    return {
      users: JSON.parse(JSON.stringify(users)),
      totalPages,
      currentPage: page,
    };
  } catch (error) {
    console.error("Failed to fetch paginated users:", error);
    return { users: [], totalPages: 0, currentPage: 1 };
  }
}