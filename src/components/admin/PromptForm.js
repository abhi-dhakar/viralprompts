"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

// This form handles both creating a new prompt and editing an existing one.
export default function PromptForm({ initialData }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    promptText: initialData?.promptText || "",
    negativePrompt: initialData?.negativePrompt || "",
    aiModel: initialData?.aiModel || "Midjourney v6",
    tags: initialData?.tags?.join(", ") || "",
    slug: initialData?.slug || "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Determine if we are in 'edit' mode based on the presence of initialData
  const isEditMode = !!initialData;

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const apiEndpoint = isEditMode
        ? `/api/prompts/${initialData._id}`
        : "/api/prompts"; // Note: Creating prompts is not handled here, only updating.

      const method = isEditMode ? "PUT" : "POST";

      const response = await fetch(apiEndpoint, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          tags: formData.tags.split(",").map((tag) => tag.trim()),
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Something went wrong");
      }

      alert(`Prompt ${isEditMode ? "updated" : "created"} successfully!`);
      // After submission, redirect to the main management page.
      router.push("/admin/prompts");
      router.refresh(); // Important to refresh server-side data
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div>
        <Label htmlFor="promptText">Prompt</Label>
        <Textarea
          id="promptText"
          value={formData.promptText}
          onChange={handleChange}
          required
          rows={5}
        />
      </div>
      <div>
        <Label htmlFor="negativePrompt">Negative Prompt (Optional)</Label>
        <Textarea
          id="negativePrompt"
          value={formData.negativePrompt}
          onChange={handleChange}
          rows={3}
        />
      </div>
      <div>
        <Label htmlFor="aiModel">AI Model</Label>
        <Input
          id="aiModel"
          value={formData.aiModel}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <Label htmlFor="tags">Tags (comma-separated)</Label>
        <Input id="tags" value={formData.tags} onChange={handleChange} />
      </div>
      <div>
        <Label htmlFor="slug">URL Slug</Label>
        <Input
          id="slug"
          value={formData.slug}
          onChange={handleChange}
          required
        />
      </div>

      {error && <p className="text-red-500">{error}</p>}

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting
          ? "Saving..."
          : isEditMode
          ? "Save Changes"
          : "Create Prompt"}
      </Button>
    </form>
  );
}
