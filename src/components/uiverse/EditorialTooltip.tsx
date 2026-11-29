"use client";

import React from "react";

/*
From Uiverse.io by mrhyddenn - https://uiverse.io/mrhyddenn/brown-penguin-10
MIT License, Copyright (c) mrhyddenn
*/
interface EditorialTooltipProps {
  text: string;
  darkSurface?: boolean;
  children: React.ReactNode;
}

export function EditorialTooltip({
  text,
  darkSurface = false,
  children,
}: EditorialTooltipProps) {
  return (
    <span
      className={`uiverse-tooltip-wrap ${
        darkSurface ? "uiverse-tooltip-wrap--dark" : ""
      }`}
    >
      {children}
      <span
        role="tooltip"
        className="uiverse-tooltip-bubble font-mono uppercase"
      >
        {text}
      </span>
    </span>
  );
}
