import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import connectDB from "@/lib/db";
import Prompt from "@/models/Prompt";
import Like from "@/models/Like";
import User from "@/models/User";
import cloudinary from "@/lib/cloudinary";

export async function DELETE(request, { params }) {
  const session = await getServerSession(authOptions);

  // 1. Security Check: Ensure user is an admin
  if (session?.user?.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { promptId } = params;

  try {
    await connectDB();

    // 2. Find the prompt to get image public_ids
    const promptToDelete = await Prompt.findById(promptId);
    if (!promptToDelete) {
      return NextResponse.json({ error: "Prompt not found" }, { status: 404 });
    }

    // 3. Delete the prompt document from the database
    await Prompt.findByIdAndDelete(promptId);

    // 4. Clean up related data (cascade delete)
    // Delete all likes associated with this prompt
    await Like.deleteMany({ prompt: promptId });
    // Remove the prompt ID from all users' savedPrompts arrays
    await User.updateMany(
      { savedPrompts: promptId },
      { $pull: { savedPrompts: promptId } }
    );

    // 5. Delete associated images from Cloudinary
    if (
      promptToDelete.exampleImages &&
      promptToDelete.exampleImages.length > 0
    ) {
      const publicIds = promptToDelete.exampleImages.map(
        (img) => img.public_id
      );
      // Use Promise.all to delete all images concurrently
      await Promise.all(
        publicIds.map((publicId) => cloudinary.uploader.destroy(publicId))
      );
    }

    return NextResponse.json(
      { message: "Prompt and associated data deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting prompt:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  //admin
  if (session?.user?.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { promptId } = params;

  try {
    await connectDB();
    const body = await request.json();
    const { promptText, negativePrompt, aiModel, tags, slug } = body;

    // Optional: Add validation here for the incoming data

    
    const updatedPrompt = await Prompt.findByIdAndUpdate(
      promptId,
      {
        promptText,
        negativePrompt,
        aiModel,
        tags,
        slug,
      },
      { new: true } //returns the updated document
    );

    if (!updatedPrompt) {
      return NextResponse.json({ error: "Prompt not found" }, { status: 404 });
    }

    // handling image updates in future
   

    return NextResponse.json(
      { message: "Prompt updated successfully", data: updatedPrompt },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating prompt:", error);
    // Handle potential duplicate slug errors
    if (error.code === 11000) {
      return NextResponse.json(
        { error: "This slug is already in use." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}