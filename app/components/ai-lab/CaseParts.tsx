import Link from "next/link";
import type { ReactNode } from "react";
import type { Decision, Img, Metric, Step, Theme } from "@/content/ai-lab";
import { LineReveal, Reveal } from "@/components/motion/Reveal";
import { ArrowGlyph } from "@/components/ui/button";
import { ProductShot } from "./ProductShot";
import { THEME } from "./theme";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export function CaseHero({
  theme,
  crumb,
  kicker,
  name,
  tagline,
  intro,
  metrics,
  roles,
  shot,
  shotLabel,
  actions,
}: {
  theme: Theme;
  crumb: string;
  kicker: string;
  name: string;
  tagline: string;
  intro: string;
  metrics: Metric[];
  roles: { k: string; v: string }[];
  shot: Img;
  shotLabel: string;
  actions: { label: string; href: string; external?: boolean; primary?: boolean }[];
}) {
  const t = THEME[theme];
  return (
    <header className="relative overflow-hidden bg-paper pt-[calc(var(--nav-h)+3rem)]">
      <div className="tech-grid grid-fade absolute inset-0" aria-hidden="true" />
      <div className="shell relative pb-16 md:pb-24">
        <Reveal>
          <nav aria-label="Breadcrumb" className="label flex flex-wrap items-center gap-3 text-mute">
            <Link href="/ai-lab" className="link-draw hover:text-current">AI Lab</Link>
            <span aria-hidden="true">/</span>
            <span className={t.text} aria-current="page">{crumb}</span>
          </nav>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal><p className={cn("label mb-6", t.text)}>{kicker}</p></Reveal>
            <h1 className="font-display font-medium leading-[0.95] tracking-tight">
              <span className="block text-[clamp(2.75rem,7vw,5.5rem)]">{name}</span>
              <span className="mt-3 block text-[clamp(1.6rem,3.4vw,2.75rem)] italic text-ink-2">
                <LineReveal immediate delay={0.15} lines={[tagline]} />
              </span>
            </h1>
            <Reveal delay={0.3}><p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-2 md:text-xl">{intro}</p></Reveal>
            <Reveal delay={0.4} className="mt-8 flex flex-wrap gap-3">
              {actions.map((a) =>
                a.external ? (
                  <a
                    key={a.label}
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center gap-3 rounded-full px-5 py-3 font-mono text-[0.6875rem] uppercase tracking-[0.12em] transition-colors",
                      a.primary ? cn(t.fill, t.fillText) : "border border-ink/20 hover:border-ink",
                    )}
                  >
                    {a.label} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                ) : (
                  <Link
                    key={a.label}
                    href={a.href}
                    className={cn(
                      "inline-flex items-center gap-3 rounded-full px-5 py-3 font-mono text-[0.6875rem] uppercase tracking-[0.12em] transition-colors",
                      a.primary ? cn(t.fill, t.fillText) : "border border-ink/20 hover:border-ink",
                    )}
                  >
                    {a.label} <ArrowGlyph />
                  </Link>
                ),
              )}
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-5">
            <ProductShot shot={shot} label={shotLabel} priority caption={false} sizes="(min-width: 1024px) 40vw, 100vw" />
          </Reveal>
        </div>

        <Reveal delay={0.3} className="mt-14">
          <MetricStrip metrics={metrics} theme={theme} />
        </Reveal>

        <Reveal delay={0.35} className="mt-10">
          <dl className="grid gap-px overflow-hidden rounded-lg bg-ink/10 sm:grid-cols-2 lg:grid-cols-4" aria-label="My role">
            {roles.map((r) => (
              <div key={r.k} className="bg-paper p-5">
                <dt className="label text-mute">My role · {r.k}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-2">{r.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Metrics                                                             */
/* ------------------------------------------------------------------ */

export function MetricStrip({ metrics, theme, dark = false, compact = false }: { metrics: Metric[]; theme: Theme; dark?: boolean; compact?: boolean }) {
  const t = THEME[theme];
  return (
    <ul className={cn("grid border-t", metrics.length === 4 ? "grid-cols-2 md:grid-cols-4" : "grid-cols-3", dark ? "border-white/15" : "border-ink/10")}>
      {metrics.map((m, i) => (
        <li key={m.label} className={cn(compact ? "py-4 pr-3" : "py-6 pr-4", i > 0 && (dark ? "border-l border-white/15 pl-4" : "border-l border-ink/10 pl-4"), metrics.length === 4 && i === 2 && "max-md:border-l-0 max-md:pl-0", metrics.length === 4 && i >= 2 && (dark ? "max-md:border-t max-md:border-white/15" : "max-md:border-t max-md:border-ink/10"))}>
          <p className={cn("font-display leading-none", compact ? "text-3xl" : "text-4xl md:text-5xl", dark ? t.onDark : "text-ink")}>{m.value}</p>
          <p className={cn("label mt-2", dark ? "text-white/55" : "text-mute")}>{m.label}</p>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Narrative blocks                                                    */
/* ------------------------------------------------------------------ */

/** The problem, ending with the single product question that framed the work */
export function ProblemBlock({ title, body, question, theme }: { title: string; body: string[]; question: string; theme: Theme }) {
  const t = THEME[theme];
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <Reveal className="lg:col-span-7">
        <p className="font-display text-2xl leading-snug md:text-3xl">{title}</p>
        <div className="prose-case mt-6 max-w-prose">{body.map((p) => <p key={p}>{p}</p>)}</div>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-5">
        <blockquote className={cn("on-dark rounded-xl p-6 text-white md:p-8", t.dark)}>
          <p className={cn("label", t.onDark)}>The product question</p>
          <p className="mt-4 font-display text-2xl leading-snug">{question}</p>
        </blockquote>
      </Reveal>
    </div>
  );
}

export function Users({ users, theme }: { users: { who: string; need: string }[]; theme: Theme }) {
  const t = THEME[theme];
  return (
    <ul className={cn("grid gap-px overflow-hidden rounded-lg bg-ink/10", users.length > 2 ? "sm:grid-cols-2" : "md:grid-cols-2")}>
      {users.map((u, i) => (
        <Reveal as="li" key={u.who} delay={(i % 2) * 0.06} className="bg-paper p-6">
          <span className={cn("block h-1.5 w-8 rounded-full", t.dot)} aria-hidden="true" />
          <p className="mt-4 font-display text-xl">{u.who}</p>
          <p className="mt-1.5 leading-relaxed text-ink-2">{u.need}</p>
        </Reveal>
      ))}
    </ul>
  );
}

/** Hypothesis, the bets behind it, and what was deliberately left out */
export function Hypothesis({ statement, bets, excluded, theme }: { statement: string; bets: string[]; excluded: string[]; theme: Theme }) {
  const t = THEME[theme];
  return (
    <div className="space-y-6">
      <Reveal>
        <p className={cn("label", t.text)}>Hypothesis</p>
        <p className="mt-3 max-w-3xl font-display text-2xl leading-snug md:text-[2rem]">{statement}</p>
      </Reveal>
      <div className="grid gap-4 md:grid-cols-2">
        <Reveal className="rounded-lg border border-ink/10 bg-paper p-6">
          <p className="label text-mute">Bets I made</p>
          <ul className="mt-4 space-y-3">
            {bets.map((b) => (
              <li key={b} className="flex gap-3 leading-relaxed">
                <span className={cn("mt-[0.55em] h-2 w-2 shrink-0 rounded-full", t.dot)} aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="rounded-lg border border-dashed border-ink/25 p-6">
          <p className="label text-mute">Deliberately left out</p>
          <ul className="mt-4 space-y-3">
            {excluded.map((x) => (
              <li key={x} className="flex gap-3 leading-relaxed text-ink-2">
                <span className="mt-[0.15em] font-mono text-sm text-mute" aria-hidden="true">✕</span>
                {x}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  );
}

/** Numbered horizontal workflow; stacks on mobile */
export function Workflow({ steps, theme, dark = false }: { steps: Step[]; theme: Theme; dark?: boolean }) {
  const t = THEME[theme];
  const cols = steps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4";
  return (
    <ol className={cn("grid gap-px overflow-hidden rounded-lg sm:grid-cols-2", cols, dark ? "bg-white/10" : "bg-ink/10")}>
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={(i % 5) * 0.05} className={cn("relative p-6", dark ? "bg-night-2" : "bg-paper")}>
          <div className="flex items-center gap-3">
            <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full font-mono text-[0.6875rem]", i === steps.length - 1 ? cn(t.fill, t.fillText) : dark ? "bg-white text-ink" : "bg-ink text-ivory")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            {i < steps.length - 1 && <span className={cn("h-px flex-1", dark ? "bg-white/20" : "bg-ink/15")} aria-hidden="true" />}
          </div>
          <p className={cn("mt-4 font-display text-xl", dark && "text-white")}>{s.title}</p>
          <p className={cn("mt-2 text-sm leading-relaxed", dark ? "text-white/65" : "text-ink-2")}>{s.body}</p>
        </Reveal>
      ))}
    </ol>
  );
}

/** Decision, why, and the trade-off accepted */
export function Decisions({ items, theme }: { items: Decision[]; theme: Theme }) {
  const t = THEME[theme];
  return (
    <ol className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((d, i) => (
        <Reveal as="li" key={d.title} className="grid gap-4 py-7 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className={cn("label", t.text)}>Decision {String(i + 1).padStart(2, "0")}</p>
            <p className="mt-2 font-display text-xl leading-snug md:text-2xl">{d.title}</p>
          </div>
          <div className="space-y-3 md:col-span-8">
            <p className="leading-relaxed text-ink-2"><span className="label mr-2 text-mute">Why</span>{d.why}</p>
            {d.tradeoff && (
              <p className={cn("rounded-md px-4 py-3 text-[0.9375rem] leading-relaxed", t.soft)}>
                <span className="label mr-2 text-ink">Trade-off</span>{d.tradeoff}
              </p>
            )}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/** What is live, and what is still unproven */
export function LiveVsNext({ live, next, nextLabel, note, theme }: { live: string[]; next: string[]; nextLabel: string; note?: ReactNode; theme: Theme }) {
  const t = THEME[theme];
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Reveal className="rounded-xl border border-ink/10 bg-paper p-6 md:p-8">
          <p className="label inline-flex items-center gap-2 text-ink">
            <span className={cn("h-2 w-2 rounded-full", t.dot)} aria-hidden="true" /> Live today
          </p>
          <ul className="mt-5 space-y-2.5">
            {live.map((l) => (
              <li key={l} className="flex gap-3 leading-relaxed">
                <span className={cn("mt-0.5 font-mono text-sm", t.text)} aria-hidden="true">✓</span>{l}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="rounded-xl border border-dashed border-ink/25 p-6 md:p-8">
          <p className="label text-mute">{nextLabel}</p>
          <ul className="mt-5 space-y-2.5">
            {next.map((l) => (
              <li key={l} className="flex gap-3 leading-relaxed text-ink-2">
                <span className="mt-0.5 font-mono text-sm text-mute" aria-hidden="true">○</span>{l}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      {note && <Reveal><div className="rounded-lg bg-ink px-6 py-5 text-ivory">{note}</div></Reveal>}
    </div>
  );
}

export function Lessons({ items, theme }: { items: { title: string; body: string }[]; theme: Theme }) {
  const t = THEME[theme];
  return (
    <ol className={cn("grid gap-4", items.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3")}>
      {items.map((l, i) => (
        <Reveal as="li" key={l.title} delay={(i % 3) * 0.06} className="flex flex-col rounded-xl border border-ink/10 bg-paper p-6">
          <span className={cn("font-mono text-xs", t.text)}>{String(i + 1).padStart(2, "0")}</span>
          <p className="mt-4 font-display text-xl leading-snug">{l.title}</p>
          <p className="mt-2 leading-relaxed text-ink-2">{l.body}</p>
        </Reveal>
      ))}
    </ol>
  );
}

export function NextSteps({ items, theme }: { items: { title: string; body: string }[]; theme: Theme }) {
  const t = THEME[theme];
  return (
    <ol className={cn("on-dark grid gap-px overflow-hidden rounded-xl text-white md:grid-cols-3", t.dark)}>
      {items.map((n, i) => (
        <Reveal as="li" key={n.title} delay={i * 0.06} className="p-6 md:p-8">
          <p className={cn("font-mono text-xs", t.onDark)}>Next · {String(i + 1).padStart(2, "0")}</p>
          <p className="mt-4 font-display text-xl">{n.title}</p>
          <p className="mt-2 leading-relaxed text-white/70">{n.body}</p>
        </Reveal>
      ))}
    </ol>
  );
}

export function StackTable({ rows }: { rows: { layer: string; items: string[] }[] }) {
  return (
    <dl className="divide-y divide-ink/10 border-y border-ink/10">
      {rows.map((r) => (
        <div key={r.layer} className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
          <dt className="label pt-1 text-mute">{r.layer}</dt>
          <dd className="flex flex-wrap gap-2">
            {r.items.map((i) => (
              <span key={i} className="rounded-xs bg-ink/[0.05] px-2.5 py-1 font-mono text-[0.75rem] text-ink-2">{i}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Closing band: try the product, or go back to the lab */
export function CaseFooter({ theme, liveHref, liveLabel, next }: { theme: Theme; liveHref: string; liveLabel: string; next: { label: string; href: string } }) {
  const t = THEME[theme];
  return (
    <section className={cn("on-dark mt-8 text-white", t.dark)} aria-label="Explore further">
      <div className="shell flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-20">
        <div>
          <p className={cn("label", t.onDark)}>See it working</p>
          <p className="mt-4 max-w-xl font-display text-3xl leading-tight md:text-4xl">The product is live. Judge the decisions for yourself.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={liveHref} target="_blank" rel="noopener noreferrer" className={cn("inline-flex items-center gap-3 rounded-full px-5 py-3 font-mono text-[0.6875rem] uppercase tracking-[0.12em]", t.fill, t.fillText)}>
            {liveLabel} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in new tab)</span>
          </a>
          <Link href={next.href} className="inline-flex items-center gap-3 rounded-full border border-white/25 px-5 py-3 font-mono text-[0.6875rem] uppercase tracking-[0.12em] transition-colors hover:border-white">
            {next.label} <ArrowGlyph />
          </Link>
        </div>
      </div>
    </section>
  );
}
