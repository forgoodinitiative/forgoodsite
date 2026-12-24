import { ImageResponse } from "next/og";
import { loadFonts, loadTokens } from "./brand-image";

/** Square icon: the wordmark's first letter and its sunset cursor, on night. */
export async function brandIcon(size: number) {
  const [token, fonts] = await Promise.all([loadTokens(), loadFonts()]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: token("night"), color: token("on-night"), fontFamily: "Geist", fontWeight: 700, fontSize: size * 0.75, lineHeight: 1 }}>
        P
        <div style={{ width: size * 0.25, height: size * 0.1, marginLeft: size * 0.03, marginTop: size * 0.43, background: token("sunset") }} />
      </div>
    ),
    { width: size, height: size, fonts },
  );
}
