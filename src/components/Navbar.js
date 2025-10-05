"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";

import LoginButton from "./LoginButton";
import SearchBar from "./SearchBar";

import { Suspense } from "react";
import SearchBarFallback from "./SearchBarFallback";


export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="bg-white dark:bg-gray-900 border-b dark:border-gray-700 sticky top-0 z-50 transition-all duration-300">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/*
          MOBILE VIEW:
          This container will transform based on the `searchOpen` state.
        */}
        <div className="flex md:hidden items-center justify-between w-full">
          {!searchOpen ? (
            <>
              {/* Default Mobile View (Logo + Actions) */}
              <Link href="/" className="flex items-center gap-2">
                <Image
                  src="/favicon.png"
                  alt="ViralPrompts Logo"
                  width={40}
                  height={40}
                  className="pb-2.5"
                />
                {/* --- THE KEY CHANGE IS HERE --- */}
                {/* Removed 'hidden sm:inline' to make it visible on all mobile sizes by default */}
                <span className="text-xl font-bold">ViralPrompts</span>
              </Link>
              <div className="flex items-center gap-2">
                <button
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Open search"
                >
                  <Search className="h-6 w-6" />
                </button>
                <LoginButton />
              </div>
            </>
          ) : (
            <>
              {/* Search Active Mobile View (Full-width Search Bar) */}
              <div className="w-full">
                <Suspense fallback={<SearchBarFallback />}>
                  <SearchBar
                    isMobileSearchOpen={true}
                    onMobileClose={() => setSearchOpen(false)}
                  />
                </Suspense>
              </div>
            </>
          )}
        </div>

        {/*
          DESKTOP VIEW:
          This view remains consistent and is hidden on mobile.
        */}
        <div className="hidden md:flex items-center justify-between w-full gap-8">
          {/* Logo (Desktop) */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/favicon.png"
                alt="ViralPrompts Logo"
                width={40}
                height={40}
                className="pb-2.5"
              />
              <span className="text-xl font-bold">ViralPrompts</span>
            </Link>
          </div>

          {/* Desktop Search */}
          <div className="flex-1 max-w-xl">
            <Suspense fallback={<SearchBarFallback />}>
              <SearchBar />
            </Suspense>
          </div>

          {/* Desktop Links & Actions */}
          <div className="flex items-center gap-4">
            <LoginButton />
          </div>
        </div>
      </nav>
    </header>
  );
}
