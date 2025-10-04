"use client";

import { useSession, signIn } from "next-auth/react";
import { useState, useTransition } from "react";
import { Button } from "./ui/button";
import { Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SaveButton({ promptId, initialSaved }) {

   const { data: session } = useSession();
  const [isSaved, setIsSaved] = useState(initialSaved);
  const [isPending, startTransition] = useTransition();

  const handleSave = () => {

     if (!session) {
       return signIn("google");
     }

    // Optimistic UI update
    setIsSaved((prev) => !prev);

    startTransition(async () => {
      const response = await fetch(`/api/prompts/${promptId}/save`, {
        method: "POST",
      });

      if (!response.ok) {
        // Revert on error
        setIsSaved((prev) => !prev);
        console.error("Failed to update save status");
      }
    });
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleSave}
      disabled={isPending}
      className="flex items-center gap-2"
    >
      <Bookmark
        className={cn(
          "h-4 w-4",
          isSaved ? "text-blue-500 fill-blue-500" : "text-gray-500"
        )}
      />
      <span>{isSaved ? "Saved" : "Save"}</span>
    </Button>
  );
}
