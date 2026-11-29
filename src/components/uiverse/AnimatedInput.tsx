"use client";

import React, { useId } from "react";

/*
From Uiverse.io by eslam-hany - https://uiverse.io/eslam-hany/strange-goose-48
MIT License, Copyright (c) eslam-hany (Eslam Hany)
*/
interface AnimatedInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

/**
 * Reusable monochromatic animated input kept ready for future form or search integration.
 */
export function AnimatedInput({
  label,
  id,
  className = "",
  ...props
}: AnimatedInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className={`uiverse-input-group ${className}`}>
      <input
        id={inputId}
        placeholder=" "
        className="uiverse-input-field font-sans"
        {...props}
      />
      <label
        htmlFor={inputId}
        className="uiverse-input-label font-mono uppercase tracking-[0.14em]"
      >
        {label}
      </label>
      <span className="uiverse-input-topline" aria-hidden="true" />
      <span className="uiverse-input-underline" aria-hidden="true" />
    </div>
  );
}
