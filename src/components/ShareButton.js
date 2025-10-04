"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Share2 } from "lucide-react";

export default function ShareButton({ textToShare, urlToShare }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Check this AI Prompt",
          text: textToShare,
          url: urlToShare,
        });
      } catch (err) {
        console.error("Share canceled", err);
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(urlToShare);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("Failed to copy link", err);
      }
    }
  };

  return (
    <Button
      size="icon"
      variant="ghost"
      onClick={handleShare}
      aria-label="Share prompt"
      className="opacity-70 hover:opacity-100 transition"
    >
      {copied ? (
        <span className="text-xs text-green-500">✔</span>
      ) : (
        <Share2 className="h-4 w-4" />
      )}
    </Button>
  );
}
