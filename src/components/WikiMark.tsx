/** A plain serif "W" badge used for the wiki-style result. */
export default function WikiMark({ className = "h-7 w-7 text-sm" }: { className?: string }) {
  return (
    <span
      className={`inline-grid shrink-0 place-items-center rounded-full border border-[var(--border)] bg-white font-serif font-semibold leading-none text-black dark:bg-[#f2f2f2] ${className}`}
      aria-hidden
    >
      W
    </span>
  );
}
