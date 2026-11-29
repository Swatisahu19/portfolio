import type { Theme } from "@/content/ai-lab";

/**
 * Per-product accents. Full class strings so Tailwind can see them.
 * The shared base (ivory, ink, type, spacing) never changes; only the accent does.
 */
export const THEME: Record<
  Theme,
  { text: string; fill: string; fillText: string; dark: string; onDark: string; ring: string; soft: string; dot: string; bar: string }
> = {
  honey: {
    text: "text-honey-ink",
    fill: "bg-honey",
    fillText: "text-plum",
    dark: "bg-plum",
    onDark: "text-honey",
    ring: "ring-honey/40",
    soft: "bg-honey/15",
    dot: "bg-honey",
    bar: "bg-honey",
  },
  signal: {
    text: "text-signal",
    fill: "bg-signal",
    fillText: "text-white",
    dark: "bg-[rgb(23_18_56)]",
    onDark: "text-[rgb(190_176_255)]",
    ring: "ring-signal/40",
    soft: "bg-signal-soft",
    dot: "bg-signal",
    bar: "bg-signal",
  },
  lime: {
    text: "text-lime-ink",
    fill: "bg-lime",
    fillText: "text-ink",
    dark: "bg-night",
    onDark: "text-lime",
    ring: "ring-lime/40",
    soft: "bg-lime/20",
    dot: "bg-lime",
    bar: "bg-lime",
  },
};
