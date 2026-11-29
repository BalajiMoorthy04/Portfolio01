import React from "react";

/*
From Uiverse.io by Mahmoud-walid - https://uiverse.io/Mahmoud-walid/cuddly-dingo-93
MIT License, Copyright (c) Jerry Low - https://codepen.io/jerrylow/pen/JjdrmwY
*/
export function RealBallLoader({ label = "Loading..." }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-3 py-8"
    >
      <div className="uiverse-ball-loader" aria-hidden="true">
        <div className="uiverse-ball-sphere" />
        <div className="uiverse-ball-shadow" />
      </div>
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#303030]">
        {label}
      </span>
    </div>
  );
}
