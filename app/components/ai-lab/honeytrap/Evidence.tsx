import { honeytrap } from "@/content/ai-lab";
import { Reveal } from "@/components/motion/Reveal";

/**
 * One finding, rebuilt in HTML from the fictional sample case: what was observed, the
 * messages behind it, the interpretation, and the alternative explanation that every
 * finding must carry.
 */
export function EvidenceFinding() {
  const f = honeytrap.finding;
  return (
    <figure className="overflow-hidden rounded-xl border border-ink/10 bg-paper">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-5 py-4 md:px-7">
        <div>
          <p className="label text-honey-ink">{f.exhibit} · fictional sample case</p>
          <p className="mt-1 font-display text-2xl">{f.title}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="label rounded-full bg-[rgb(200_40_40/0.1)] px-2.5 py-1.5 text-[rgb(160_30_30)]">● {f.label}</span>
          <span className="label rounded-full border border-ink/15 px-2.5 py-1.5">{f.concern}</span>
          <span className="label rounded-full border border-ink/15 px-2.5 py-1.5">{f.confidence}</span>
        </div>
      </figcaption>

      <div className="grid gap-px bg-ink/10 md:grid-cols-2">
        <div className="bg-paper p-5 md:p-7">
          <p className="label text-mute">1 · Observed in the messages</p>
          <p className="mt-3 font-medium leading-relaxed">{f.observed}</p>
          <ul className="mt-5 space-y-3">
            {f.messages.map((m) => (
              <li key={m.id}>
                <p className="font-mono text-[0.6875rem] text-mute">{m.id} · {m.who} · {m.when}</p>
                <p className="mt-1 max-w-sm rounded-2xl rounded-tl-sm bg-ink/[0.06] px-4 py-2.5 text-[0.9375rem] leading-snug">{m.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-px bg-ink/10">
          <div className="flex-1 bg-paper p-5 md:p-7">
            <p className="label text-mute">2 · Interpretation</p>
            <p className="mt-3 leading-relaxed text-ink-2">{f.interpretation}</p>
          </div>
          <div className="flex-1 bg-[rgb(252_243_222)] p-5 md:p-7">
            <p className="label text-honey-ink">3 · Alternative explanation (required)</p>
            <p className="mt-3 leading-relaxed text-ink-2">{f.alternative}</p>
          </div>
        </div>
      </div>
    </figure>
  );
}

/** The pattern rule as a picture: three messages on two days, or it is only an observation */
export function PatternRule() {
  const days = [
    { day: "Day 1", msgs: 2 },
    { day: "Day 2", msgs: 1 },
  ];
  return (
    <Reveal className="grid gap-6 rounded-xl border border-ink/10 bg-paper p-6 md:grid-cols-2 md:p-8">
      <div>
        <p className="label text-honey-ink">The pattern threshold</p>
        <p className="mt-3 font-display text-2xl leading-snug">≥ 3 messages across ≥ 2 days</p>
        <p className="mt-3 leading-relaxed text-ink-2">
          Below that, a finding is an isolated observation: low confidence, with concern capped at medium. One bad evening is not a pattern.
        </p>
      </div>
      <div className="flex items-end gap-6" aria-hidden="true">
        {days.map((d) => (
          <div key={d.day} className="flex-1">
            <div className="flex flex-col gap-2">
              {Array.from({ length: d.msgs }).map((_, i) => (
                <span key={i} className="h-7 rounded-full rounded-bl-sm bg-honey/60" />
              ))}
            </div>
            <p className="label mt-3 border-t border-ink/15 pt-2 text-mute">{d.day}</p>
          </div>
        ))}
        <p className="label shrink-0 rounded-full bg-plum px-3 py-2 text-honey">= pattern</p>
      </div>
    </Reveal>
  );
}
