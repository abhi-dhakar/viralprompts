import Link from "next/link";
import ClientImage from "./ClientImage";
import TagLink from "./TagLink";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function PromptCard({ prompt }) {
  // Gracefully handle the case where no prompt is passed
  if (!prompt) return null;

  const author = prompt.author || { name: "Anonymous", image: "" };
  const imageUrl = prompt.exampleImages?.[0]?.url || "/placeholder.png";
  const promptUrl = `/prompts/${prompt.slug}`;

  return (
    // The Card itself is no longer a link. The `group` class allows
    // internal elements to react to the card being hovered.
    <Card className="group overflow-hidden h-full flex flex-col transition-all duration-200 ease-in-out hover:shadow-lg p-0">
      {/* Image section - no padding */}
      <Link href={promptUrl} className="relative block aspect-square">
        <ClientImage
          src={imageUrl}
          alt={`AI image for the prompt: ${prompt.promptText.substring(0, 50)}`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
      </Link>

      {/* Content section with controlled padding */}
      <div className="pt-0 px-2 pb-2 sm:pt-0 sm:px-3 sm:pb-3 flex flex-col flex-grow bg-card">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-1">
          {prompt.tags?.slice(0, 3).map((tag) => (
            <TagLink key={tag} tag={tag} />
          ))}
        </div>

        {/* Prompt text */}
        <Link href={promptUrl} className="flex-grow mb-0">
          <p className="text-sm text-muted-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {prompt.promptText}
          </p>
        </Link>

        {/* Author section - flush to bottom */}
        {/* <div className="flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src={author.image} alt={author.name} />
            <AvatarFallback>{author.name?.[0] || "A"}</AvatarFallback>
          </Avatar>
          <span className="text-xs font-medium">{author.name}</span>
        </div> */}
      </div>
    </Card>
  );
}
