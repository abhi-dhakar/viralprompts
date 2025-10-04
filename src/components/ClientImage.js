"use client";

import { useState } from "react";
import Image from "next/image";

export default function ClientImage({ src, alt, ...props }) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
      {...props}
      src={imgSrc}
      alt={alt}
      onError={() => {
        setImgSrc("/placeholder.png");
      }}
    />
  );
}
