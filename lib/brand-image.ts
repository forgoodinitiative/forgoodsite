import { readFile } from "node:fs/promises";
import { join } from "node:path";

/*
 * Helpers for the images Next generates at build time (link preview, favicons).
 * ImageResponse cannot read CSS variables or web fonts, so both are loaded from disk.
 * Keep the paths literal: Next traces the whole project when it cannot tell what is read.
 */

/** Returns a lookup for the light-theme colours in app/tokens.css, e.g. `token("night")`. */
export async function loadTokens() {
  const css = await readFile(join(process.cwd(), "app/tokens.css"), "utf8");
  return (name: string) => {
    const value = css.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1];
    if (!value) throw new Error(`Token --${name} not found in app/tokens.css`);
    return value;
  };
}

export async function loadFonts() {
  const [regular, bold, mono] = await Promise.all([
    readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf")),
    readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Bold.ttf")),
    readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-mono/GeistMono-Regular.ttf")),
  ]);
  return [
    { name: "Geist", data: regular, weight: 400 as const },
    { name: "Geist", data: bold, weight: 700 as const },
    { name: "Geist Mono", data: mono, weight: 400 as const },
  ];
}

/** Reads a JPEG from /public as a data URL. */
export async function loadPublicJpeg(src: string) {
  const file = await readFile(join(process.cwd(), "public", src));
  return `data:image/jpeg;base64,${file.toString("base64")}`;
}
