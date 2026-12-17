import { ImageResponse } from "next/og";
import { NIGHT, OgSunMark } from "@/lib/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Favicon: the sun mark on a warm night tile. */
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: NIGHT,
        borderRadius: 7,
      }}
    >
      <OgSunMark size={28} />
    </div>,
    size,
  );
}
