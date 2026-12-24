import { brandIcon } from "@/lib/brand-icon";

// 96px: search results want a multiple of 48, and browsers scale it down for tabs.
export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default function Icon() {
  return brandIcon(size.width);
}
