import type { SVGProps } from "react";

/** Ray end points: 8 short rays around a circle, on a 24×24 grid. */
export const SUN_RAYS: ReadonlyArray<readonly [number, number, number, number]> = Array.from(
  { length: 8 },
  (_, i) => {
    const a = (i * Math.PI) / 4;
    const r = (n: number) => Math.round(n * 100) / 100;
    return [
      r(12 + Math.cos(a) * 7.5),
      r(12 + Math.sin(a) * 7.5),
      r(12 + Math.cos(a) * 10.5),
      r(12 + Math.sin(a) * 10.5),
    ] as const;
  },
);

/** The signature sun: a circle with short rays. Uses `currentColor`. */
export function SunMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <circle cx="12" cy="12" r="4.5" fill="currentColor" stroke="none" />
      {SUN_RAYS.map(([x1, y1, x2, y2]) => (
        <line key={`${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} />
      ))}
    </svg>
  );
}
