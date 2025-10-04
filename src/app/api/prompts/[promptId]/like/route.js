import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/lib/db";
import Like from "@/models/Like";

export async function POST(request, { params }) {
  const session = await getServerSession(authOptions);

  
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { promptId } = params;
  const userId = session.user.id;

  if (!promptId) {
    return NextResponse.json(
      { error: "Prompt ID is required" },
      { status: 400 }
    );
  }

  try {
    await connectDB();

    // already liked this prompt
    const existingLike = await Like.findOne({ user: userId, prompt: promptId });

    if (existingLike) {
      
      await Like.findByIdAndDelete(existingLike._id);
      return NextResponse.json(
        { message: "Prompt unliked successfully", liked: false },
        { status: 200 }
      );
    } else {
      //  "like"(create a new document)
      const newLike = new Like({ user: userId, prompt: promptId });
      await newLike.save();
      return NextResponse.json(
        { message: "Prompt liked successfully", liked: true },
        { status: 201 }
      );
    }
  } catch (error) {
    // This will catch the unique index violation error if two requests come in at once
    console.error("Error handling like:", error);
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
