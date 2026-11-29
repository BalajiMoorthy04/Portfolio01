"use client";

import React from "react";

/*
From Uiverse.io by Navarog21 - https://uiverse.io/Navarog21/loud-bird-67
MIT License, Copyright (c) Navarog21 (Arkiweez)
*/
interface BracketButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function BracketButton({
  children,
  className = "",
  ...props
}: BracketButtonProps) {
  return (
    <button
      type="button"
      className={`uiverse-bracket-btn inline-flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.18em] ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
