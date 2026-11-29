import { honeytrap } from "@/content/ai-lab";

/**
 * Where a conversation goes, as implemented (checked against the code on 29 Nov 2026):
 * screenshots are read in the browser, text goes to HONEYTRAP's own stateless API, cases live
 * only in the browser, and no external AI service is involved.
 */
export function DataFlow() {
  const d = honeytrap.dataFlow;
  return (
    <figure className="rounded-xl border border-ink/10 bg-ivory p-4 sm:p-8">
      <figcaption className="sr-only">
        HONEYTRAP data flow. On the device: screenshots are read with on-device OCR and cases are stored in the browser. Text is sent to HONEYTRAP&apos;s own API for
        parsing and analysis, processed in memory and not stored. No external AI service receives the chats.
      </figcaption>
      <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]" aria-hidden="true">
        <Column title="Your device" sub="Browser" items={d.device} tone="honey" />
        <div className="flex items-center justify-center gap-2 py-2 lg:flex-col lg:px-2">
          <Arrow label="Text only" />
          <Arrow label="Report" reverse />
        </div>
        <Column title="HONEYTRAP API" sub="Python · stateless" items={d.api} tone="plain" />
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2" aria-hidden="true">
        {d.never.map((n) => (
          <p key={n} className="flex items-center gap-3 rounded-md border border-dashed border-ink/25 px-4 py-3 text-sm text-ink-2">
            <span className="font-mono text-mute">✕</span>{n}
          </p>
        ))}
      </div>
    </figure>
  );
}

function Column({ title, sub, items, tone }: { title: string; sub: string; items: string[]; tone: "honey" | "plain" }) {
  return (
    <div className={tone === "honey" ? "rounded-lg bg-plum p-5 text-white md:p-6" : "rounded-lg border border-ink/15 bg-paper p-5 md:p-6"}>
      <p className={tone === "honey" ? "label text-honey" : "label text-mute"}>{sub}</p>
      <p className="mt-1 font-display text-2xl">{title}</p>
      <ul className="mt-4 space-y-3">
        {items.map((i) => (
          <li key={i} className={tone === "honey" ? "flex gap-3 text-[0.9375rem] leading-relaxed text-white/80" : "flex gap-3 text-[0.9375rem] leading-relaxed text-ink-2"}>
            <span className={tone === "honey" ? "mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-honey" : "mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40"} />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Arrow({ label, reverse = false }: { label: string; reverse?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <svg viewBox="0 0 48 12" className={`h-3 w-12 text-ink/50 max-lg:rotate-90 ${reverse ? "rotate-180 max-lg:-rotate-90" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M0 6h46M41 1l5 5-5 5" />
      </svg>
      <span className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-mute">{label}</span>
    </div>
  );
}
