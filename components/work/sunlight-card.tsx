import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Card wrapper with a soft warm glow that follows the cursor inside the card.
 *
 * No state or listeners here: the single pointer listener in <CursorLight />
 * marks the hovered `.sunlight-card` and sets its --cx / --cy CSS variables,
 * and the glow is moved with a transform. Off on touch devices and with
 * prefers-reduced-motion (styles in app/globals.css).
 *
 * `soft` = about half the intensity, for cards without a screenshot.
 */
export function SunlightCard({
  children,
  soft = false,
  className,
}: {
  children: ReactNode;
  soft?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("sunlight-card", soft && "sunlight-soft", className)}>
      {children}
      <div aria-hidden="true" className="sunlight-glow-clip">
        <div className="sunlight-glow" />
      </div>
    </div>
  );
}

/** Diagonal light sweep across a screenshot on hover, like sunlight on glass. Pure CSS. */
export function SunlightGlare({ children }: { children: ReactNode }) {
  return (
    <div className="sunlight-glare-wrap">
      {children}
      <span aria-hidden="true" className="sunlight-glare" />
    </div>
  );
}
