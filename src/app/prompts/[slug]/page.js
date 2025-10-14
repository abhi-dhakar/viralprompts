export const revalidate = 3600;
import { getPromptBySlug } from "@/lib/actions/prompt.actions";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import CopyButton from "@/components/CopyButton";
import {
  getPromptLikeCount,
  hasUserLikedPrompt,
  hasUserSavedPrompt,
} from "@/lib/actions/prompt.actions";
import LikeButton from "@/components/LikeButton";
import SaveButton from "@/components/SaveButton";
import ShareButton from "@/components/ShareButton";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Info, Sparkles, Copy, Settings, Wand2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default async function PromptDetailPage({ params }) {
  const { slug } = params;
  const prompt = await getPromptBySlug(slug);

  if (!prompt) {
    notFound();
  }

  const initialLikes = await getPromptLikeCount(prompt._id);
  const initialLiked = await hasUserLikedPrompt(prompt._id);
  const initialSaved = await hasUserSavedPrompt(prompt._id);

  const shareData = {
    title: `${prompt.aiModel} Prompt`,
    text: prompt.promptText.substring(0, 100) + "...",
    url:
      typeof window !== "undefined"
        ? `${window.location.origin}/prompts/${slug}`
        : `/prompts/${slug}`,
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Back Button */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Prompts
            </Button>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left Column: Image */}
          <div className="w-full lg:col-span-2">
            <div className="sticky top-24">
              <div className="aspect-square relative rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-lg max-w-lg mx-auto">
                <Image
                  src={prompt.exampleImages[0].url}
                  alt={`Example for ${prompt.promptText.substring(0, 30)}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="flex flex-col space-y-6 lg:col-span-3">
            {/* Header Card */}
            <Card className="border-gray-200 dark:border-gray-800">
              <CardContent className="pt-6">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {prompt.tags.map((tag) => (
                    <Link key={tag} href={`/tags/${encodeURIComponent(tag)}`}>
                      <Badge
                        variant="secondary"
                        className="hover:bg-blue-100 hover:text-blue-700 dark:hover:bg-blue-900 dark:hover:text-blue-300 transition-colors cursor-pointer"
                      >
                        {tag}
                      </Badge>
                    </Link>
                  ))}
                </div>

                {/* Title */}
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {prompt.aiModel} Prompt
                </h1>

                {/* AI Model Badge */}
                <Badge className="bg-blue-600 hover:bg-blue-700 text-white mb-4">
                  <Sparkles className="h-3 w-3 mr-1" />
                  {prompt.aiModel}
                </Badge>

                <Separator className="my-4" />

                {/* Author Info */}
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage
                      src={prompt.author.image}
                      alt={prompt.author.name}
                    />
                    <AvatarFallback className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                      {prompt.author.name[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Created by
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {prompt.author.name}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Main Prompt Card */}
            <Card className="border-gray-200 dark:border-gray-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Copy className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  Prompt
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg relative group border border-gray-200 dark:border-gray-700">
                  <p className="text-gray-900 dark:text-gray-100 font-mono text-sm whitespace-pre-wrap leading-relaxed">
                    {prompt.promptText}
                  </p>
                  <CopyButton
                    textToCopy={prompt.promptText}
                    className="opacity-100 bg-blue-600 hover:bg-blue-700 text-white shadow-md"
                    buttonText="Copy Prompt"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Negative Prompt Card (Conditional) */}
            {prompt.negativePrompt && (
              <Card className="border-gray-200 dark:border-gray-800">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Settings className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    Negative Prompt
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg relative group border border-gray-200 dark:border-gray-700">
                    <p className="text-gray-900 dark:text-gray-100 font-mono text-sm whitespace-pre-wrap leading-relaxed">
                      {prompt.negativePrompt}
                    </p>
                    <CopyButton
                      textToCopy={prompt.negativePrompt}
                      className="opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 bg-gray-600 hover:bg-gray-700 text-white"
                      buttonText="Copy Negative"
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Action Buttons Card */}
            <Card className="border-gray-200 dark:border-gray-800">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <LikeButton
                      promptId={prompt._id.toString()}
                      initialLikes={initialLikes}
                      initialLiked={initialLiked}
                    />
                    <SaveButton
                      promptId={prompt._id.toString()}
                      initialSaved={initialSaved}
                    />
                  </div>
                  <ShareButton
                    textToShare={shareData}
                    urlToShare={`/prompts/${slug}`}
                  />
                </div>
              </CardContent>
            </Card>

            {/* How to Use Card */}
            <Card className="border-blue-200 dark:border-blue-900 bg-blue-50/50 dark:bg-blue-950/20">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg text-gray-900 dark:text-white">
                  <Info className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  How to Use This Prompt
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                      <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                        1
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-gray-900 dark:text-white mb-1">
                        Copy the prompt
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Click the copy button above to copy the prompt to your
                        clipboard.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                      <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                        2
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-gray-900 dark:text-white mb-1">
                        Open {prompt.aiModel}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Navigate to your {prompt.aiModel} interface or
                        application.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                      <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                        3
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-gray-900 dark:text-white mb-1">
                        Paste and customize
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Paste the prompt and adjust any parameters or details to
                        fit your needs.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                      <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                        4
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-gray-900 dark:text-white mb-1">
                        Generate
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Run the prompt and enjoy your AI-generated content!
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pro Tip */}
                {prompt.aiModel && (
                  <div className="mt-4 p-4 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg text-white">
                    <div className="flex items-start gap-2">
                      <Sparkles className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-semibold mb-1">Pro Tip:</p>
                        <p className="text-sm opacity-90">
                          {getModelTip(prompt.aiModel)}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function for model-specific tips
function getModelTip(model) {
  const tips = {
    Midjourney:
      "Use --ar 16:9 for landscape or --ar 9:16 for portrait orientation.",
    "DALL-E":
      "Be specific about style, lighting, and composition for best results.",
    "Stable Diffusion":
      "Experiment with different sampling methods and CFG scale values.",
    ChatGPT: "Provide context and examples for more accurate responses.",
    Claude: "Break down complex requests into clear, structured instructions.",
  };

  return (
    tips[model] ||
    "Experiment with different variations to find what works best."
  );
}
