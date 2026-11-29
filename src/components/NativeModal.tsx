"use client";

import React, { useEffect, useId, useRef } from "react";

interface NativeModalProps {
  open: boolean;
  onClose: () => void;
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
}

export function NativeModal({
  open,
  onClose,
  eyebrow,
  title,
  children,
}: NativeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutsideRef.current = isOutside(e);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutsideRef.current && isOutside(e) && dialog.open) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto w-[calc(100%-1.5rem)] max-w-4xl max-h-[88dvh] border border-[#0A0A0A] bg-[#FFFFFF] p-0 text-[#0A0A0A] shadow-2xl open:flex open:flex-col"
    >
      <div className="flex items-start justify-between gap-4 border-b border-[#D8D8D8] px-6 py-5 sm:px-8">
        <div>
          {eyebrow && (
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#303030]">
              {eyebrow}
            </p>
          )}
          <h1
            id={titleId}
            className="mt-1 font-serif text-3xl tracking-tight text-[#0A0A0A] sm:text-4xl"
          >
            {title}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label={`Close ${title}`}
          className="inline-flex min-h-10 shrink-0 items-center border border-[#0A0A0A] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FFFFFF]"
        >
          Close [Esc]
        </button>
      </div>
      <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
        {children}
      </div>
    </dialog>
  );
}
