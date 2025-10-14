import { getPromptsByTag, getAllPrompts } from "@/lib/actions/prompt.actions";
import PromptCard from "@/components/PromptCard";
import CategoryBar from "@/components/CategoryBar";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Tag, Sparkles, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const revalidate = 60;

export default async function TagPage({ params }) {
  const tagName = decodeURIComponent(params.tag);

  // Fetch prompts for this tag
  const prompts = await getPromptsByTag(tagName);

  // Fetch all prompts to get unique tags for CategoryBar
  const allPrompts = await getAllPrompts();
  const uniqueTags = [...new Set(allPrompts.flatMap((prompt) => prompt.tags))];

  // If tag doesn't exist, show 404
  if (!uniqueTags.includes(tagName)) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Category Bar */}
      {uniqueTags.length > 0 && <CategoryBar categories={uniqueTags} />}


      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Page Header */}
        <section className="mb-8 sm:mb-12">
          <div className="flex items-center gap-2 mb-3">
            <Tag className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
              Showing prompts tagged with
            </p>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white capitalize">
              {tagName}
            </h1>
            <Badge className="bg-blue-600 text-white text-sm sm:text-base px-3 py-1">
              {prompts.length} {prompts.length === 1 ? "Prompt" : "Prompts"}
            </Badge>
          </div>

          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            Browse all AI prompts related to {tagName}
          </p>
        </section>

        {/* Prompts Grid */}
        {prompts && prompts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {prompts.map((prompt) => (
              <PromptCard key={prompt._id} prompt={prompt} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 sm:py-16 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
            <div className="max-w-md mx-auto px-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                No Prompts Found
              </h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6">
                There are currently no prompts with the "{tagName}" tag.
              </p>
              <Link href="/">
                <Button>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Browse All Prompts
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
