import Image from "next/image";
import Link from "next/link";
import { labProducts, type LabProduct } from "@/content/ai-lab";
import { lab } from "@/content/site";
import type { LabProject } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowGlyph } from "@/components/ui/button";
import { THEME } from "./theme";
import { cn } from "@/lib/utils";

/** One product card. Each product keeps its own accent and dark surface; layout is shared. */
function ProductCard({ p, i }: { p: LabProduct; i: number }) {
  const t = THEME[p.theme];
  return (
    <Reveal delay={i * 0.08} className="h-full">
      <article className={cn("on-dark group relative flex h-full flex-col overflow-hidden rounded-xl text-white ring-1 ring-white/10 transition-shadow duration-slow hover:shadow-lift", t.dark)}>
        <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10" aria-hidden="true">
          <Image
            src={p.image.src}
            alt=""
            width={p.image.w}
            height={p.image.h}
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
            className="h-full w-full object-cover object-top transition-transform duration-slow ease-out group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <span className={cn("label absolute left-4 top-4 rounded-full px-2.5 py-1.5", t.fill, t.fillText)}>Live</span>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <p className={cn("font-mono text-xs tracking-[0.16em]", t.onDark)}>{String(i + 1).padStart(2, "0")} · {p.name}</p>
          <h3 className="mt-3 font-display text-2xl italic leading-tight md:text-[1.75rem]">
            <Link href={p.href} className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none">
              {p.tagline}
            </Link>
          </h3>
          <p className="mt-4 flex-1 leading-relaxed text-white/70">{p.description}</p>

          <dl className="mt-6 grid grid-cols-3 border-t border-white/15">
            {p.metrics.map((m, j) => (
              <div key={m.label} className={cn("pt-4", j > 0 && "border-l border-white/15 pl-3")}>
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className={cn("block font-display text-3xl leading-none", t.onDark)}>{m.value}</span>
                  <span className="label mt-1.5 block text-white/50" aria-hidden="true">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.12em] transition-colors group-hover:text-white" aria-hidden="true">
              {p.cta} <ArrowGlyph />
            </span>
            <a
              href={p.liveHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("label relative z-20 link-draw", t.onDark)}
            >
              Live product ↗<span className="sr-only"> {p.name} (opens in new tab)</span>
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function LabProductCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {labProducts.map((p, i) => (
        <div key={p.slug} className={cn(i === 2 && "md:col-span-2 lg:col-span-1")}>
          <ProductCard p={p} i={i} />
        </div>
      ))}
    </div>
  );
}

function stageLabel(s: LabProject["stage"]) {
  return s === "LIVE PRODUCT" ? "Live" : s.charAt(0) + s.slice(1).toLowerCase();
}

/** The smaller experiments, kept as a compact index (HR Buddy has its own card above) */
export function MoreExperiments({ dark = true }: { dark?: boolean }) {
  const rest = lab.filter((p) => p.name !== "HR Buddy");
  return (
    <div>
      <p className={cn("label", dark ? "text-white/50" : "text-mute")}>More from the lab</p>
      <ul className={cn("mt-4 divide-y border-y", dark ? "divide-white/10 border-white/10" : "divide-ink/10 border-ink/10")}>
        {rest.map((p) => {
          const link = p.links?.[0] ?? (p.href ? { label: p.hrefLabel ?? "Open", href: p.href, external: true } : null);
          return (
            <Reveal as="li" key={p.name} className="grid gap-2 py-5 md:grid-cols-12 md:items-baseline md:gap-6">
              <div className="md:col-span-3">
                <p className="font-display text-xl">{p.name}</p>
                {p.subtitle && <p className={cn("text-sm", dark ? "text-white/50" : "text-mute")}>{p.subtitle}</p>}
              </div>
              <p className={cn("leading-relaxed md:col-span-6", dark ? "text-white/70" : "text-ink-2")}>{p.concept}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 md:col-span-3 md:justify-end">
                <span className={cn("label rounded-full px-2.5 py-1.5", p.stage === "LIVE PRODUCT" ? "bg-lime text-ink" : dark ? "border border-white/25 text-white/80" : "border border-ink/20 text-ink-2")}>
                  {stageLabel(p.stage)}
                </span>
                {link && (
                  <a
                    href={link.href}
                    {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={cn("label link-draw", dark ? "text-lime" : "text-cobalt")}
                  >
                    {link.label} {link.external ? "↗" : "→"}
                    {link.external && <span className="sr-only"> (opens in new tab)</span>}
                  </a>
                )}
              </div>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}
