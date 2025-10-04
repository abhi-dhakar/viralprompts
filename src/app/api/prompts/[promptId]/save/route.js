import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/lib/db";
import User from "@/models/User";
import mongoose from "mongoose";

export async function POST(request, { params }) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { promptId } = params;
  const userId = session.user.id;

  if (!mongoose.Types.ObjectId.isValid(promptId)) {
    return NextResponse.json({ error: "Invalid Prompt ID" }, { status: 400 });
  }

  try {
    await connectDB();

    // Find the user by their ID
    const user = await User.findById(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Check if the prompt is already in the user's savedPrompts array
    const isSaved = user.savedPrompts.includes(promptId);

    let updatedUser;
    if (isSaved) {
      // If already saved, "unsave" it by pulling the ID from the array
      updatedUser = await User.findByIdAndUpdate(
        userId,
        { $pull: { savedPrompts: promptId } },
        { new: true } // Return the updated document
      );
      return NextResponse.json(
        { message: "Prompt unsaved successfully", saved: false },
        { status: 200 }
      );
    } else {
      // If not saved, "save" it by adding the ID to the array
      updatedUser = await User.findByIdAndUpdate(
        userId,
        { $addToSet: { savedPrompts: promptId } }, // $addToSet prevents duplicates
        { new: true }
      );
      return NextResponse.json(
        { message: "Prompt saved successfully", saved: true },
        { status: 200 }
      );
    }
  } catch (error) {
    console.error("Error handling save action:", error);
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
