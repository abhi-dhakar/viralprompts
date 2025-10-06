// app/api/test-db/route.js
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";

export async function GET() {
  try {
    await connectDB();
    return NextResponse.json(
      { status: "success", message: "Successfully connected to MongoDB!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("DB Connection Test Failed:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to connect to MongoDB.",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
