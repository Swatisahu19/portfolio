"use client";

import { useState } from "react";
import { aiSignal } from "@/content/ai-lab";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

type View = "gates" | "all";

/**
 * The evaluation framework: headline score with its definition, then every suite's
 * baseline vs final result. Defaults to the four release-gate suites the source document
 * highlights; "All 14 suites" shows the full denominator so 225 cases add up.
 */
export function EvalBoard() {
  const ev = aiSignal.evaluation;
  const [view, setView] = useState<View>("gates");
  const rows = view === "gates" ? ev.rows.filter((r) => r.gate) : ev.rows;
  const total = ev.rows.reduce((a, r) => a + r.total, 0);
  const passed = ev.rows.reduce((a, r) => a + r.after, 0);

  return (
    <div className="space-y-6">
      {/* Headline */}
      <div className="on-dark grid gap-px overflow-hidden rounded-xl bg-white/10 text-white md:grid-cols-3">
        <Reveal className="bg-[rgb(23_18_56)] p-6 md:p-8">
          <p className="label text-[rgb(190_176_255)]">Weighted score</p>
          <p className="mt-4 font-display text-6xl leading-none md:text-7xl">{ev.headline.score}<span className="text-2xl text-white/40"> / {ev.headline.of}</span></p>
        </Reveal>
        <Reveal delay={0.05} className="bg-[rgb(23_18_56)] p-6 md:p-8">
          <p className="label text-[rgb(190_176_255)]">Cases passed</p>
          <p className="mt-4 font-display text-6xl leading-none md:text-7xl">{ev.headline.passed}<span className="text-2xl text-white/40"> / {ev.headline.total}</span></p>
        </Reveal>
        <Reveal delay={0.1} className="bg-[rgb(23_18_56)] p-6 md:p-8">
          <p className="label text-[rgb(190_176_255)]">Test suites</p>
          <p className="mt-4 font-display text-6xl leading-none md:text-7xl">{ev.headline.suites}</p>
          <p className="mt-2 text-sm text-white/55">plus 7 release gates</p>
        </Reveal>
      </div>

      <Reveal className="rounded-lg border-l-4 border-signal bg-signal-soft/60 px-5 py-4">
        <p className="font-medium leading-relaxed">{ev.scopeNote}</p>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{ev.scoreNote}</p>
      </Reveal>

      {/* Before / after */}
      <div className="rounded-xl border border-ink/10 bg-paper">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 px-5 py-4 md:px-7">
          <div>
            <p className="font-display text-xl">Before fixes → after fixes</p>
            <p className="mt-1 text-sm text-mute">First evaluation run against the original code, then the final run.</p>
          </div>
          <div role="group" aria-label="Choose suites" className="flex rounded-full border border-ink/15 p-1">
            {(["gates", "all"] as View[]).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className={cn("label rounded-full px-3 py-2 transition-colors", view === v ? "bg-ink text-ivory" : "text-ink-2 hover:text-ink")}
              >
                {v === "gates" ? "Trust & safety suites" : "All 14 suites"}
              </button>
            ))}
          </div>
        </div>

        <ul className="divide-y divide-ink/10">
          {rows.map((r) => {
            const pctBefore = r.beforeN !== undefined ? (r.beforeN / r.total) * 100 : 0;
            const pctAfter = (r.after / r.total) * 100;
            const improved = r.beforeN === undefined || r.after > r.beforeN;
            return (
              <li key={r.id} className="grid gap-3 px-5 py-4 md:grid-cols-12 md:items-center md:gap-6 md:px-7">
                <div className="md:col-span-4">
                  <p className="font-medium leading-snug">
                    <span className="mr-2 font-mono text-xs text-mute">{r.id}</span>{r.name}
                    {r.harness && <span className="ml-1 text-mute" title="Some baseline failures were harness defects">†</span>}
                  </p>
                  <p className="mt-0.5 font-mono text-[0.6875rem] text-mute">Weight {r.weight}{r.gate ? " · release gate" : ""}</p>
                </div>
                <div className="space-y-1.5 md:col-span-5" aria-hidden="true">
                  <Bar pct={pctBefore} tone="before" />
                  <Bar pct={pctAfter} tone={pctAfter === 100 ? "full" : "after"} />
                </div>
                <p className="font-mono text-sm md:col-span-3 md:text-right">
                  <span className="text-mute">{r.beforeN !== undefined ? `${r.before}/${r.total}` : r.before}</span>
                  <span className="mx-2 text-mute">→</span>
                  <span className={cn("font-medium", improved && "text-signal")}>{r.after}/{r.total}</span>
                </p>
                {r.note && <p className="text-sm leading-relaxed text-ink-2 md:col-span-12 md:-mt-2 md:pl-0">{r.note}</p>}
              </li>
            );
          })}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 px-5 py-4 text-sm md:px-7">
          <p className="text-mute">
            {view === "gates"
              ? `Showing 4 of 14 suites (${rows.reduce((a, r) => a + r.total, 0)} of ${total} cases). Switch to see all of them.`
              : `All 14 suites: ${passed} of ${total} cases passed. ${ev.harnessNote}`}
          </p>
          <p className="flex items-center gap-4 font-mono text-[0.6875rem] text-mute" aria-hidden="true">
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-4 rounded-sm bg-ink/25" />Before</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-4 rounded-sm bg-signal" />After</span>
          </p>
        </div>
      </div>

      <Reveal className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-ink/10 bg-paper p-5">
          <p className="label text-signal">Release gates</p>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{ev.gates}</p>
        </div>
        <div className="rounded-lg border border-dashed border-ink/25 p-5">
          <p className="label text-mute">The live model, measured separately</p>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{ev.modelNote}</p>
        </div>
      </Reveal>
    </div>
  );
}

function Bar({ pct, tone }: { pct: number; tone: "before" | "after" | "full" }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-ink/[0.06]">
      <div
        className={cn("h-full rounded-full transition-[width] duration-700 ease-out", tone === "before" ? "bg-ink/25" : tone === "full" ? "bg-signal" : "bg-signal/60")}
        style={{ width: `${Math.max(pct, 0)}%` }}
      />
    </div>
  );
}
