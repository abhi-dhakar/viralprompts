import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";
import connectDB from "@/lib/db";
import Prompt from "@/models/Prompt";
import User from "@/models/User";
import cloudinary from "@/lib/cloudinary";

// Helper function to upload image buffer to Cloudinary
const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "viralprompts" }, // Optional: organize uploads in a folder
      (error, result) => {
        if (error) {
          return reject(error);
        }
        resolve(result);
      }
    );
    stream.end(buffer);
  });
};

//admin

export async function POST(request) {

  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (session.user?.role !== "admin") {
    return NextResponse.json(
      { error: "Forbidden: Access is restricted to admins." },
      { status: 403 }
    );
  }

  try {
    await connectDB();

    // Parse FormData instead of JSON
    const formData = await request.formData();
    const promptText = formData.get("promptText");
    const negativePrompt = formData.get("negativePrompt");
    const aiModel = formData.get("aiModel");
    const tags = formData.get("tags");
    const slug = formData.get("slug");
    const imageFile = formData.get("image"); // image file

    if (!imageFile) {
      return NextResponse.json(
        { error: "Image file is required." },
        { status: 400 }
      );
    }

    // Convert image to a buffer
    const bytes = await imageFile.arrayBuffer();
    const buffer = Buffer.from(bytes);


    const uploadResult = await uploadToCloudinary(buffer);

    if (!uploadResult || !uploadResult.secure_url) {
      throw new Error("Failed to upload image to Cloudinary.");
    }

    // Find the author
    const author = await User.findById(session.user.id);
    if (!author) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // 5. Create the new prompt
    const newPrompt = new Prompt({
      promptText,
      negativePrompt,
      aiModel,
      tags: JSON.parse(tags),
      slug,
      author: author._id,
      exampleImages: [
        {
          url: uploadResult.secure_url,
          public_id: uploadResult.public_id,
        },
      ],
    });

    await newPrompt.save();

    return NextResponse.json(
      { message: "Prompt created successfully!", data: newPrompt },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating prompt:", error);
    // console.log("error in creating prompt = ", error);
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
