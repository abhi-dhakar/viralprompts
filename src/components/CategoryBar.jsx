"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

// This component now receives its categories as a prop from a Server Component.
// The default is an empty array to prevent errors if no categories are passed.
export default function CategoryBar({ categories = [] }) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // The scroll effect logic remains exactly the same.
  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined' && window.scrollY > 200) {
        if (window.scrollY > lastScrollY) {
          setIsVisible(false); // Scrolling Down
        } else {
          setIsVisible(true); // Scrolling Up
        }
      } else {
        setIsVisible(true);
      }
      setLastScrollY(window.scrollY);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', controlNavbar);
      return () => {
        window.removeEventListener('scroll', controlNavbar);
      };
    }
  }, [lastScrollY]);

  return (
    <nav
      className={cn(
        "sticky top-0 z-40 w-full bg-background/80 backdrop-blur-sm border-b transition-transform duration-300 ease-in-out",
        isVisible ? 'translate-y-0' : '-translate-y-full'
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 overflow-x-auto py-3 no-scrollbar">
          {/* We now map over the real tags passed in as props */}
          {categories.map((tag) => (
            <Link 
              key={tag} 
              href={`/tags/${encodeURIComponent(tag)}`}
              className="flex-shrink-0" // Prevents badges from shrinking
            >
              <Badge 
                variant="outline" 
                className="px-4 py-2 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground cursor-pointer"
              >
                {tag}
              </Badge>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}