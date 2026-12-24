import { ImageResponse } from "next/og";
import { hero, site } from "@/content/site";
import { loadFonts, loadPublicJpeg, loadTokens } from "@/lib/brand-image";

// The card shown when the site is linked in Slack, Discord, iMessage, LinkedIn, X and so on.
export const alt = `${site.name}. ${hero.title} ${hero.titleMuted}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [token, fonts, photo] = await Promise.all([loadTokens(), loadFonts(), loadPublicJpeg(hero.image)]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: token("night"), color: token("on-night"), fontFamily: "Geist" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt="" width={size.width} height={size.height} style={{ position: "absolute", top: 0, left: 0, objectFit: "cover" }} />
        <div style={{ position: "relative", width: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64 }}>
          <div style={{ display: "flex", alignItems: "flex-end", fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", textTransform: "uppercase" }}>
            {site.name}
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 128, fontWeight: 700, lineHeight: 1, letterSpacing: "-0.04em" }}>
            <div style={{ display: "flex" }}>{hero.title}</div>
            <div style={{ display: "flex", alignItems: "center" }}>
              {hero.titleMuted}
              <div style={{ width: 48, height: 96, marginLeft: 16, background: token("sunset") }} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 48, fontFamily: "Geist Mono", fontSize: 26 }}>
            {hero.facts.map((fact) => (
              <div key={fact} style={{ display: "flex", alignItems: "center" }}>
                <div style={{ width: 14, height: 14, marginRight: 14, borderRadius: 3, background: token("sunset") }} />
                {fact}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
