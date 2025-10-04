"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { LoaderCircle } from "lucide-react";

export default function SubmitForm() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [promptText, setPromptText] = useState("");
  const [tags, setTags] = useState("");
  const [aiModel, setAiModel] = useState("Google Banana");
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("Please select an image file.");
      return;
    }
    setIsSubmitting(true);
    setError("");

    const formData = new FormData();
    formData.append("promptText", promptText);
    formData.append("aiModel", aiModel);
    formData.append(
      "tags",
      JSON.stringify(tags.split(",").map((tag) => tag.trim()))
    );
    formData.append("image", file);

    const slug = promptText
      .toLowerCase()
      .slice(0, 50)
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");
    formData.append("slug", `${slug}-${Date.now()}`);

    try {
      const response = await fetch("/api/prompts", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to submit prompt");
      }

      router.push("/"); // redirect after successful submission
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status === "loading") return <p>Loading...</p>;
  if (status === "unauthenticated") {
    router.push("/sign-in");
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Submit a New Prompt</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Prompt Text */}
        <div>
          <Label htmlFor="promptText">Prompt</Label>
          <Textarea
            id="promptText"
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            required
          />
        </div>

        {/* Example Image */}
        <div>
          <Label htmlFor="image">Example Image</Label>
          <Input
            id="image"
            type="file"
            onChange={handleFileChange}
            accept="image/png, image/jpeg, image/webp"
            required
          />
          {previewUrl && (
            <div className="mt-4 relative w-full h-64">
              <Image
                src={previewUrl}
                alt="Image preview"
                fill
                className="object-contain"
              />
            </div>
          )}
        </div>

        {/* Tags */}
        <div>
          <Label htmlFor="tags">Tags (comma separated)</Label>
          <Input
            id="tags"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </div>

        {/* AI Model */}
        <div>
          <Label htmlFor="aiModel">AI Model</Label>
          <Input
            id="aiModel"
            placeholder="e.g., Midjourney v6, DALL·E 3..."
            value={aiModel}
            onChange={(e) => setAiModel(e.target.value)}
            required
          />
        </div>

        {error && <p className="text-red-500">{error}</p>}

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2"
        >
          {isSubmitting ? "Submitting..." : "Submit Prompt"}
          {isSubmitting && <LoaderCircle className="animate-spin w-5 h-5" />}
        </Button>
      </form>
    </div>
  );
}
