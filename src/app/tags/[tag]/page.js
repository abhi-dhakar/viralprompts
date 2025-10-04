import { getPromptsByTag } from "@/lib/actions/prompt.actions";
import PromptCard from "@/components/PromptCard";
import { notFound } from "next/navigation";

// The `params` object contains the dynamic parts of the URL.

export default async function TagPage({ params }) {
  // Decode the tag from the URL to handle special characters (e.g., "sci-fi").
  const tagName = decodeURIComponent(params.tag);

  const prompts = await getPromptsByTag(tagName);

  if (prompts.length === 0) {
    return (
      <h1>No prompts found</h1>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-12">
        <p className="text-lg text-muted-foreground">
          Showing prompts tagged with
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl capitalize">
          {tagName}
        </h1>
      </section>

      {prompts && prompts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-4 md:gap-5 lg:gap-6">
          {prompts.map((prompt) => (
            <PromptCard key={prompt._id} prompt={prompt} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold">No Prompts Found</h2>
          <p className="mt-2 text-muted-foreground">
            There are currently no prompts with the "{tagName}" tag.
          </p>
        </div>
      )}
    </div>
  );
}
