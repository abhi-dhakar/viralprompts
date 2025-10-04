import { searchPrompts } from "@/lib/actions/prompt.actions";
import PromptCard from "@/components/PromptCard";
import SearchBar from "@/components/SearchBar";

export default async function SearchPage({ searchParams }) {
  const query = searchParams.q || ""; // Get the query from URL: /search?q=...
  const prompts = await searchPrompts(query);

  return (
    <div className="container mx-auto px-4 py-8">
      {query && (
        <h2 className="text-xl font-semibold mb-6">
          Showing results for: <span className="italic">"{query}"</span>
        </h2>
      )}

      {prompts && prompts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-4 md:gap-5 lg:gap-6">
          {prompts.map((prompt) => (
            <PromptCard key={prompt._id} prompt={prompt} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold">No Results Found</h2>
          <p className="mt-2 text-muted-foreground">
            {query
              ? "Try searching for something else."
              : "Start by typing a keyword in the search bar."}
          </p>
        </div>
      )}
    </div>
  );
}
