"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button"; // Assuming you have a Button component from shadcn/ui
import { Search, X } from "lucide-react";

// Add an `onClose` prop for mobile view
export default function SearchBar({
  onMobileClose,
  isMobileSearchOpen = false,
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const inputRef = useRef(null);

  const [query, setQuery] = useState(searchParams.get("q") || "");

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    // Close the mobile search view if the function is provided
    if (onMobileClose) {
      onMobileClose();
    }

    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  // Automatically focus the input when mobile search opens
  useEffect(() => {
    if (isMobileSearchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isMobileSearchOpen]);

  return (
    <form onSubmit={handleSearch} className="flex items-center gap-2 w-full">
      <div className="relative w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="search"
          placeholder="Search for prompts, tags, or models..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg"
        />
      </div>

      {/* Show a Cancel/Close button only in the mobile search view */}
      {isMobileSearchOpen && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onMobileClose}
          className="md:hidden" // Hide on medium screens and up
        >
          Cancel
        </Button>
      )}
    </form>
  );
}
