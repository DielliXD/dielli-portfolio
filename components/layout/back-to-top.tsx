"use client";

export function BackToTop({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        history.replaceState(null, "", window.location.pathname);
      }}
      className={className}
    >
      <span aria-hidden="true">↑</span> Top
    </button>
  );
}
