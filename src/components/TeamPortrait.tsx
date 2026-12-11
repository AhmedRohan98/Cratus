"use client";

import Image from "next/image";
import { useState } from "react";

export function TeamPortrait({ src, initials }: { src: string; initials: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative flex size-15 items-center justify-center overflow-hidden rounded-lg bg-steel-deep font-display text-xl font-semibold text-white sm:size-18 sm:text-2xl">
      <span aria-hidden="true">{initials}</span>
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          sizes="(min-width: 640px) 72px, 60px"
          className={`object-cover ${loaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(false)}
          unoptimized
        />
      ) : null}
    </div>
  );
}
