// app/page.jsx

import { getAllPrompts } from "@/lib/actions/prompt.actions";
import PromptCard from "@/components/PromptCard";
import CategoryBar from "@/components/CategoryBar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  Sparkles,
  TrendingUp,
  Zap,
  Search,
  Users,
  ArrowRight,
} from "lucide-react";

export const revalidate = 60;

export default async function HomePage() {
  const prompts = await getAllPrompts();
  const uniqueTags = [...new Set(prompts.flatMap((prompt) => prompt.tags))];

  // Get featured prompts (first 5)
  const featuredPrompts = prompts.slice(0, 5);
  const trendingPrompts = prompts.slice(5);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Category Bar */}
      {uniqueTags.length > 0 && <CategoryBar categories={uniqueTags} />}

      {/* Featured Prompts Section */}
      {featuredPrompts.length > 0 && (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Featured Prompts
              </h2>
            </div>
            <Link href="/explore">
              <Button variant="ghost" size="sm" className="text-xs sm:text-sm">
                View All
                <ArrowRight className="ml-1 sm:ml-2 h-3 w-3 sm:h-4 sm:w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {featuredPrompts.map((prompt) => (
              <PromptCard key={prompt._id} prompt={prompt} />
            ))}
          </div>
        </section>
      )}

      {/* Trending Prompts Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Trending Prompts
            </h2>
          </div>
        </div>

        {trendingPrompts && trendingPrompts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {trendingPrompts.map((prompt) => (
              <PromptCard key={prompt._id} prompt={prompt} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 sm:py-16 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
            <div className="max-w-md mx-auto px-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No Prompts Yet!
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4 sm:mb-6">
                Be the first to share a prompt with the community.
              </p>
              <Button className="text-sm sm:text-base">
                <Zap className="mr-2 h-4 w-4" />
                Submit First Prompt
              </Button>
            </div>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 border-y border-blue-700 dark:border-blue-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
              Ready to Create Amazing Content?
            </h2>
            <p className="text-base sm:text-lg text-blue-100 mb-6 sm:mb-8">
              Join thousands of creators using AI prompts to boost their
              productivity.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Button
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                <Users className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Join Community
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto bg-transparent text-white border-white hover:bg-white hover:text-blue-600"
              >
                Learn More
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
