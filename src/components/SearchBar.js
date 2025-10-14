"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Command } from "lucide-react";

export default function SearchBar({
  onMobileClose,
  isMobileSearchOpen = false,
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const inputRef = useRef(null);

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [isFocused, setIsFocused] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    if (onMobileClose) {
      onMobileClose();
    }

    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  const handleClear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  // Auto-focus on mobile search open
  useEffect(() => {
    if (isMobileSearchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isMobileSearchOpen]);

  // Keyboard shortcut (Cmd/Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <form onSubmit={handleSearch} className="flex items-center gap-2 w-full">
      <div
        className={`relative w-full transition-all duration-200 ${
          isFocused ? "ring-2 ring-blue-500 rounded-lg" : ""
        }`}
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />

        <Input
          ref={inputRef}
          type="text"
          placeholder="Search prompts, tags, models..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="w-full pl-10 pr-20 py-2 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-lg focus:bg-white dark:focus:bg-gray-900 transition-colors"
        />

        {/* Clear Button */}
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-12 top-1/2 -translate-y-1/2 p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label="Clear search"
          >
            <span className="text-gray-500 font-semibold text-lg">×</span>
          </button>
        )}

        {/* Keyboard Shortcut Hint (Desktop Only) */}
        {!isMobileSearchOpen && (
          <div className="hidden lg:flex absolute right-3 top-1/2 -translate-y-1/2 items-center gap-1 px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700">
            <Command className="h-3 w-3 text-gray-500" />
            <span className="text-xs text-gray-500">K</span>
          </div>
        )}
      </div>

      {/* Mobile Cancel Button */}
      {isMobileSearchOpen && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onMobileClose}
          className="md:hidden text-sm"
        >
          Cancel
        </Button>
      )}
    </form>
  );
}
