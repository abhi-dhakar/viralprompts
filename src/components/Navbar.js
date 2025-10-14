"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Menu } from "lucide-react";
import { Suspense } from "react";
import LoginButton from "./LoginButton";
import SearchBar from "./SearchBar";
import SearchBarFallback from "./SearchBarFallback";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll for shadow effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when search opens
  useEffect(() => {
    if (searchOpen) {
      setMobileMenuOpen(false);
    }
  }, [searchOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: "#", label: "Explore" },
    { href: "#", label: "Trending" },
    { href: "#", label: "Submit" },
  ];

  return (
    <header
      className={`bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <nav className="container mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-16">
          {/* MOBILE VIEW */}
          <div className="flex md:hidden items-center justify-between w-full">
            {!searchOpen ? (
              <>
                {/* Logo & Menu Button */}
                <div className="flex items-center gap-3">
                  <button
                    className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                  >
                    <Menu className="h-5 w-5" />
                  </button>
                  <Link href="/" className="flex items-center gap-2">
                    <Image
                      src="/logo.jpg"
                      alt="ViralPrompts Logo"
                      width={32}
                      height={32}
                    />
                    <span className="text-lg font-semibold text-gray-900 dark:text-white">
                      ViralPrompts
                    </span>
                  </Link>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1">
                  <button
                    className="p-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors active:scale-95"
                    onClick={() => setSearchOpen(true)}
                    aria-label="Open search"
                  >
                    <Search className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                  </button>
                  <LoginButton />
                </div>
              </>
            ) : (
              <div className="w-full">
                <Suspense fallback={<SearchBarFallback />}>
                  <SearchBar
                    isMobileSearchOpen={true}
                    onMobileClose={() => setSearchOpen(false)}
                  />
                </Suspense>
              </div>
            )}
          </div>

          {/* DESKTOP VIEW */}
          <div className="hidden md:flex items-center justify-between w-full">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center gap-2 group">
                <Image
                  src="/logo.jpg"
                  alt="ViralPrompts Logo"
                  width={36}
                  height={36}
                  className="group-hover:scale-105 transition-transform"
                />
                <span className="text-xl font-semibold text-gray-900 dark:text-white">
                  ViralPrompts
                </span>
              </Link>
            </div>

            {/* Navigation Links */}
            <div className="flex items-center gap-1 mx-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md transition-all"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md">
              <Suspense fallback={<SearchBarFallback />}>
                <SearchBar />
              </Suspense>
            </div>

            {/* Login Button */}
            <div className="flex-shrink-0 ml-4">
              <LoginButton />
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU DROPDOWN */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 top-16 z-40 bg-black/30 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="container mx-auto px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
