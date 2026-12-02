export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-dvh items-center justify-center bg-[#0A0B0E] px-5"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#2DD4BF]/30 border-t-[#FB923C]" />
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9CA3AF]">
          Loading Experience
        </span>
      </div>
    </div>
  );
}
