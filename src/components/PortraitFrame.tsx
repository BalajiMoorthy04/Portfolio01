"use client";

import React, { useState } from "react";
import { ScrollParallax } from "@/components/ScrollParallax";

interface PortraitFrameProps {
  src: string;
  alt: string;
  caption?: string;
  figureCode?: string;
  aspectClass?: string;
  objectPositionClass?: string;
}

export function PortraitFrame({
  src,
  alt,
  caption,
  figureCode = "FIG. 01",
  aspectClass = "aspect-[4/5]",
  objectPositionClass = "object-[50%_70%]",
}: PortraitFrameProps) {
  const [missing, setMissing] = useState(false);

  return (
    <figure className="w-full">
      <div
        className={`relative w-full overflow-hidden border border-[#D8D8D8] bg-[#F5F5F5] ${aspectClass}`}
      >
        {!missing ? (
          <ScrollParallax depth={-22} jiggle className="h-full w-full">
            <img
              src={src}
              alt={alt}
              onError={() => setMissing(true)}
              className={`h-full w-full scale-[1.12] object-cover ${objectPositionClass} grayscale contrast-[1.06] transition-transform duration-500 ease-out hover:scale-[1.15]`}
            />
          </ScrollParallax>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#303030]">
              Portrait Placeholder
            </span>
            <span className="mt-2 font-mono text-[11px] text-[#A0A0A0]">
              Place image at public{src}
            </span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#303030]">
          <span>{caption}</span>
          <span className="text-[#A0A0A0]">{figureCode}</span>
        </figcaption>
      )}
    </figure>
  );
}
