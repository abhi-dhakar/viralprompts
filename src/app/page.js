// app/page.jsx

import { getAllPrompts } from "@/lib/actions/prompt.actions";
import PromptCard from "@/components/PromptCard";
import CategoryBar from "@/components/CategoryBar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const revalidate = 60;

export default async function HomePage() {
  // 1. Fetch data on the server
  const prompts = await getAllPrompts();

  // 2. Extract and de-duplicate tags to create your categories
  // .flatMap gets all tag arrays and merges them into one big array
  // new Set() automatically handles finding the unique values
  const uniqueTags = [...new Set(prompts.flatMap((prompt) => prompt.tags))];

  return (
    <>
      {/* --- Hero Section (No Changes) --- */}

      {/* 3. Pass the unique tags to the CategoryBar */}
      {/* We only render the bar if there are tags to show */}
      {uniqueTags.length > 0 && <CategoryBar categories={uniqueTags} />}

      {/* --- Prompts Grid Section (No Changes) --- */}
      <div className="container mx-auto px-2 md:px-6 py-6">
        {/* ... content remains the same ... */}
        <h2 className="text-3xl font-bold tracking-tight mb-8">
          Trending Prompts
        </h2>

        {prompts && prompts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-4 md:gap-5 lg:gap-6">
            {prompts.map((prompt) => (
              <PromptCard key={prompt._id} prompt={prompt} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold">No Prompts Yet!</h2>
            <p className="mt-2 text-muted-foreground">
              Be the first to share a prompt with the community.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
