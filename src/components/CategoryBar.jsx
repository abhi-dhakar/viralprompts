"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CategoryBar({ categories = [] }) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);
  const scrollContainerRef = useRef(null);
  const pathname = usePathname();

  // Auto-hide on scroll down
  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window === 'undefined') return;
      
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 70) {
        if (currentScrollY > lastScrollY) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlNavbar, { passive: true });
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  // Check scroll position for arrows
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const checkScroll = () => {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainer;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    };

    // Initial check
    checkScroll();
    
    // Add event listeners
    scrollContainer.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);

    return () => {
      scrollContainer.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [categories]);

  const scroll = (direction) => {
    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      const scrollAmount = 300;
      scrollContainer.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Check if current route matches the tag
  const isActiveTag = (tag) => {
    return pathname === `/tags/${encodeURIComponent(tag)}`;
  };

  // Check if on home page (all categories)
  const isHomePage = pathname === '/';

  // Don't render if no categories
  if (categories.length === 0) return null;

  return (
    <nav
      className={cn(
        "sticky top-16 z-40 w-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-all duration-300 ease-in-out shadow-sm",
        isVisible ? 'translate-y-0' : '-translate-y-full'
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Left Gradient Fade */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-16 md:w-20 bg-gradient-to-r from-white/95 via-white/80 to-transparent dark:from-gray-900/95 dark:via-gray-900/80 dark:to-transparent z-10 pointer-events-none" />

        {/* Left Scroll Arrow - Hidden on mobile */}
        {showLeftArrow && (
          <div className="hidden md:block absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 z-20">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => scroll('left')}
              className="h-8 w-8 rounded-full bg-white dark:bg-gray-900 shadow-md hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </div>
        )}

        {/* Categories Container */}
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-2 overflow-x-auto py-2.5 sm:py-3 no-scrollbar scroll-smooth px-0 md:px-10 lg:px-12"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {/* All Categories Link */}
          <Link 
            href="/"
            className="flex-shrink-0"
          >
            <Badge 
              variant={isHomePage ? 'default' : 'outline'}
              className={cn(
                "px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer flex items-center gap-1 sm:gap-1.5",
                isHomePage
                  ? "bg-blue-600 text-white hover:bg-blue-700 shadow-sm" 
                  : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:border-blue-600 dark:hover:border-blue-400"
              )}
            >
              <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>All</span>
            </Badge>
          </Link>

          {/* Category Tags */}
          {categories.map((tag) => (
            <Link 
              key={tag} 
              href={`/tags/${encodeURIComponent(tag)}`}
              className="flex-shrink-0"
            >
              <Badge 
                variant={isActiveTag(tag) ? 'default' : 'outline'}
                className={cn(
                  "px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap",
                  isActiveTag(tag)
                    ? "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
                    : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:border-blue-600 dark:hover:border-blue-400"
                )}
              >
                {tag}
              </Badge>
            </Link>
          ))}
        </div>

        {/* Right Scroll Arrow - Hidden on mobile */}
        {showRightArrow && (
          <div className="hidden md:block absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 z-20">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => scroll('right')}
              className="h-8 w-8 rounded-full bg-white dark:bg-gray-900 shadow-md hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}

        {/* Right Gradient Fade */}
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-16 md:w-20 bg-gradient-to-l from-white/95 via-white/80 to-transparent dark:from-gray-900/95 dark:via-gray-900/80 dark:to-transparent z-10 pointer-events-none" />
      </div>
    </nav>
  );
}