"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function CopyButton({
  textToCopy,
  className,
  buttonText = "Copy",
}) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    // This guard clause is all we need to prevent re-clicks
    if (isCopied) return;

    // Modern, Secure API
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(textToCopy);
        setIsCopied(true);
        toast.success("Prompt copied!");
      } catch (err) {
        console.error("Failed to copy with modern API: ", err);
        legacyCopy();
      }
    } else {
      // Fallback for insecure contexts (HTTP) and older browsers
      legacyCopy();
    }

    setTimeout(() => setIsCopied(false), 2000);
  };

  const legacyCopy = () => {
    const textArea = document.createElement("textarea");
    textArea.value = textToCopy;

    textArea.style.position = "absolute";
    textArea.style.left = "-9999px";
    textArea.style.top = "0";

    document.body.appendChild(textArea);
    textArea.focus({ preventScroll: true });
    textArea.select();

    try {
      const successful = document.execCommand("copy");
      if (successful) {
        setIsCopied(true);
        toast.success("Prompt copied!");
      } else {
        toast.error("Copy failed. Please copy manually.");
      }
    } catch (err) {
      console.error("Fallback copy failed: ", err);
      toast.error("Copy failed. Please copy manually.");
    }

    document.body.removeChild(textArea);
  };

  return (
    <Button
      size="sm"
      variant="secondary"
      className={cn(
        "absolute top-2 right-2 flex items-center gap-2",
        "transition-all duration-200",
        "hover:scale-105 active:scale-95",
        className
      )}
      onClick={handleCopy}
      aria-label="Copy prompt text to clipboard"
      title={isCopied ? "Copied!" : "Copy to clipboard"}
      // *** THIS LINE IS REMOVED ***
      // disabled={isCopied}
    >
      {isCopied ? (
        <>
          <Check className="h-4 w-4 text-green-600" />
          <span>Copied!</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" />
          <span>{buttonText}</span>
        </>
      )}
    </Button>
  );
}
