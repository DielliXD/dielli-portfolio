import { ImageResponse } from "next/og";
import { SUN_RAYS } from "@/components/ui/sun-mark";
import { profile } from "@/data/profile";

export const NIGHT = "#0b0a09";
export const SUN = "#f59e0b";
const GOLD = "#fbbf24";
const TEXT = "#ede8e3";
const MUTED = "#9a918a";

/** The sun mark as plain JSX for Satori (next/og). */
export function OgSunMark({ size, color = SUN }: { size: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="4.5" fill={color} />
      {SUN_RAYS.map(([x1, y1, x2, y2]) => (
        <line
          key={`${x1}-${y1}`}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

export const ogSize = { width: 1200, height: 630 };

/** Shared renderer for the Open Graph + Twitter images. */
export function renderOgImage(): ImageResponse {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: NIGHT,
        backgroundImage: `radial-gradient(ellipse 900px 420px at 50% 115%, rgba(245,158,11,0.32), rgba(245,158,11,0) 70%), linear-gradient(rgba(255,230,200,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,230,200,0.035) 1px, transparent 1px)`,
        backgroundSize: "100% 100%, 56px 56px, 56px 56px",
        color: TEXT,
        fontFamily: "monospace",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, color: MUTED }}>
        <OgSunMark size={40} />
        <span style={{ color: TEXT }}>dielli</span>
        <span style={{ marginLeft: -16 }}>.dev</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 700, letterSpacing: -2 }}>
          {profile.name}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: MUTED, marginTop: 8 }}>
          /ˈdjɛl.li/ — &quot;the sun&quot; in Albanian
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 44, marginTop: 36 }}>
          {profile.role}
          <div
            style={{ width: 22, height: 46, background: GOLD, marginLeft: 14, display: "flex" }}
          />
        </div>
      </div>

      <div style={{ display: "flex", fontSize: 26, color: MUTED }}>
        React · Next.js · React Native · Node.js · {profile.location}
      </div>
    </div>,
    ogSize,
  );
}
