"use client"; 

import Link from "next/link";
import { Badge } from "./ui/badge";

// This component wraps the Link and Badge for a tag.
// It's a Client Component specifically so we can use the onClick event handler.

export default function TagLink({ tag }) {
  
  const handleClick = (e) => {
    // e.stopPropagation() prevents the click event from "bubbling up"
    e.stopPropagation();
  };

  return (
    <Link href={`/tags/${encodeURIComponent(tag)}`} onClick={handleClick}>
      <Badge
        variant="secondary"
        className="hover:bg-primary/20 transition-colors"
      >
        {tag}
      </Badge>
    </Link>
  );
}
