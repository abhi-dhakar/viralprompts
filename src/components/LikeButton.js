"use client";

import { useState, useTransition } from "react";
import { useSession, signIn } from "next-auth/react";
import { Button } from "./ui/button";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LikeButton({ promptId, initialLikes, initialLiked }) {
  const { data: session } = useSession(); // ✅ check login state
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(initialLiked);
  const [isPending, startTransition] = useTransition();

  const handleLike = async () => {
    if (!session) {
      // ✅ if not logged in, redirect to Google sign in
      return signIn("google");
    }

    setIsLiked((prev) => !prev);
    setLikes((prev) => (isLiked ? prev - 1 : prev + 1));

    startTransition(async () => {
      const response = await fetch(`/api/prompts/${promptId}/like`, {
        method: "POST",
      });

      if (!response.ok) {
        setIsLiked((prev) => !prev);
        setLikes((prev) => (isLiked ? prev + 1 : prev - 1));
        console.error("Failed to update like status");
      }
    });
  };

  return (
    <div className="flex items-center space-x-2">
      <Button
        variant="outline"
        size="sm"
        onClick={handleLike}
        disabled={isPending} // only disable while loading
        className="flex items-center gap-2"
      >
        <Heart
          className={cn(
            "h-4 w-4",
            isLiked ? "text-red-500 fill-red-500" : "text-gray-500"
          )}
        />
        <span>Like</span>
      </Button>
      <span className="text-sm font-medium text-gray-600">
        {likes} {likes === 1 ? "like" : "likes"}
      </span>
    </div>
  );
}
