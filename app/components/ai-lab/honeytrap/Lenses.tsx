"use client";

import { useState } from "react";
import { honeytrap } from "@/content/ai-lab";
import { cn } from "@/lib/utils";

/**
 * The six detection lenses as a case-file index. Selecting a lens shows what it looks for
 * and what it found in the fictional sample case. Arrow keys move between lenses (ARIA tabs).
 */
export function Lenses() {
  const lenses = honeytrap.lenses;
  const [active, setActive] = useState(0);
  const l = lenses[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + lenses.length) % lenses.length;
    setActive(n);
    document.getElementById(`lens-tab-${n}`)?.focus();
  };

  return (
    <div className="on-dark overflow-hidden rounded-xl bg-plum text-white">
      <div className="grid lg:grid-cols-12">
        <div role="tablist" aria-label="Detection lenses" aria-orientation="vertical" className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-2">
          {lenses.map((x, i) => (
            <button
              key={x.n}
              id={`lens-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls="lens-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "group relative flex min-h-[8.5rem] flex-col justify-between p-5 text-left transition-colors md:p-6",
                i === active ? "bg-honey text-plum" : "bg-plum hover:bg-white/[0.06]",
              )}
            >
              <span className={cn("font-mono text-[0.6875rem] tracking-[0.12em]", i === active ? "text-plum/70" : "text-honey")}>FILE {x.n}</span>
              <span className="mt-4 font-display text-lg leading-tight md:text-xl">{x.name}</span>
            </button>
          ))}
        </div>

        <div id="lens-panel" role="tabpanel" aria-labelledby={`lens-tab-${active}`} aria-live="polite" className="flex flex-col p-6 md:p-10 lg:col-span-5">
          <p className="label text-honey">Lens {l.n} of 06</p>
          <p className="mt-4 font-display text-3xl leading-tight">{l.name}</p>
          <p className="label mt-8 text-white/45">Looks for</p>
          <p className="mt-2 text-lg leading-relaxed text-white/85">{l.looksFor}</p>
          <div className="mt-8 rounded-lg border border-dashed border-honey/40 p-4">
            <p className="label text-white/45">In the fictional sample case</p>
            <p className="mt-2 leading-relaxed">{l.sample}</p>
          </div>
          <ul className="mt-auto flex flex-wrap gap-2 pt-8" aria-label="Finding labels">
            {honeytrap.labels.map((lb) => (
              <li key={lb.name} className="label rounded-full border border-white/20 px-2.5 py-1.5 text-white/75" title={lb.body}>
                {lb.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
