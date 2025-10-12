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
import SaveButton from '@/components/SaveButton';
import ShareButton from '@/components/ShareButton'; // You'll need to create this
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Info, Sparkles, Copy, Settings, Wand2 } from "lucide-react";

export default async function PromptDetailPage({ params }) {
  
  const { slug } = params;
  const prompt = await getPromptBySlug(slug);

  if (!prompt) {
    notFound();
  }

  const initialLikes = await getPromptLikeCount(prompt._id);
  const initialLiked = await hasUserLikedPrompt(prompt._id);
  const initialSaved = await hasUserSavedPrompt(prompt._id);

  // Generate sharing data
  const shareData = {
    title: `${prompt.aiModel} Prompt`,
    text: prompt.promptText.substring(0, 100) + "...",
    url:
      typeof window !== "undefined"
        ? `${window.location.origin}/prompts/${slug}`
        : `/prompts/${slug}`,
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Left Column: Image */}
        <div className="w-full aspect-square relative rounded-lg overflow-hidden">
          <Image
            src={prompt.exampleImages[0].url}
            alt={`Example for ${prompt.promptText.substring(0, 30)}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Right Column: Details */}
        <div className="flex flex-col space-y-6">
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              {prompt.tags.map((tag) => (
                <Link key={tag} href={`/tags/${encodeURIComponent(tag)}`}>
                  <Badge
                    variant="secondary"
                    className="hover:bg-primary/20 transition-colors"
                  >
                    {tag}
                  </Badge>
                </Link>
              ))}
            </div>

            <h1 className="text-3xl font-bold">{prompt.aiModel} Prompt</h1>
          </div>

          {/* Author Info */}
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={prompt.author.image} alt={prompt.author.name} />
              <AvatarFallback>{prompt.author.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm text-muted-foreground">Created by</p>
              <p className="font-semibold">{prompt.author.name}</p>
            </div>
          </div>

          {/* Main Prompt */}
          <div className="space-y-2">
            <h2 className="font-semibold text-lg">Prompt</h2>
            <div className="p-4 bg-secondary rounded-md relative group">
              <p className="text-secondary-foreground font-mono text-sm whitespace-pre-wrap">
                {prompt.promptText}
              </p>
              <CopyButton
                textToCopy={prompt.promptText}
                className="opacity-100 bg-yellow-400 hover:bg-amber-300"
                buttonText="Copy Prompt"
              />
            </div>
          </div>

          {/* Negative Prompt (Conditional) */}
          {prompt.negativePrompt && (
            <div className="space-y-2">
              <h2 className="font-semibold text-lg">Negative Prompt</h2>
              <div className="p-4 bg-secondary rounded-md relative group">
                <p className="text-secondary-foreground font-mono text-sm whitespace-pre-wrap">
                  {prompt.negativePrompt}
                </p>
                <CopyButton
                  textToCopy={prompt.negativePrompt}
                  className="opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100"
                  buttonText="Copy Negative"
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-4 border-t flex items-center justify-between">
            <div className="flex items-center space-x-2">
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

          {/* How to Use This Prompt Section */}
          <Card className="mt-6 bg-muted/50">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Info className="h-5 w-5" />
                How to Use This Prompt
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <Copy className="h-4 w-4 mt-1 text-primary" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">
                      Step 1: Copy the prompt
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Click the copy button above to copy the prompt to your
                      clipboard.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Wand2 className="h-4 w-4 mt-1 text-primary" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">
                      Step 2: Open {prompt.aiModel}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Navigate to your {prompt.aiModel} interface or
                      application.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Settings className="h-4 w-4 mt-1 text-primary" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">
                      Step 3: Paste and customize
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Paste the prompt and adjust any parameters or details to
                      fit your needs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Sparkles className="h-4 w-4 mt-1 text-primary" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">Step 4: Generate</p>
                    <p className="text-sm text-muted-foreground">
                      Run the prompt and enjoy your AI-generated content!
                    </p>
                  </div>
                </div>
              </div>

              {/* Optional: Model-specific tips */}
              {prompt.aiModel && (
                <div className="mt-4 p-3 bg-primary/5 rounded-md">
                  <p className="text-xs font-medium text-primary mb-1">
                    Pro Tip:
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {getModelTip(prompt.aiModel)}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Helper function for model-specific tips
function getModelTip(model) {
  const tips = {
    'Midjourney': 'Use --ar 16:9 for landscape or --ar 9:16 for portrait orientation.',
    'DALL-E': 'Be specific about style, lighting, and composition for best results.',
    'Stable Diffusion': 'Experiment with different sampling methods and CFG scale values.',
    'ChatGPT': 'Provide context and examples for more accurate responses.',
    'Claude': 'Break down complex requests into clear, structured instructions.',
  };
  
  return tips[model] || 'Experiment with different variations to find what works best.';
}