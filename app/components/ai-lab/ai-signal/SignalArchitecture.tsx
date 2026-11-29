import { aiSignal } from "@/content/ai-lab";
import { cn } from "@/lib/utils";

/**
 * Verified against the repository (29 Nov 2026): GitHub Actions only orchestrates; the work
 * runs inside the Vercel app next to Neon. The model is reached only from the Mac, by a
 * launchd job that writes analysis back to the same database. Actions never calls Ollama.
 */
function Node({ title, sub, chips, className, tone = "plain" }: { title: string; sub: string; chips?: string[]; className?: string; tone?: "plain" | "signal" | "ink" }) {
  return (
    <div
      className={cn(
        "rounded-md border p-4",
        tone === "signal" && "border-signal/40 bg-signal-soft/60",
        tone === "ink" && "border-ink bg-ink text-ivory",
        tone === "plain" && "border-ink/15 bg-paper",
        className,
      )}
    >
      <p className="font-medium leading-snug">{title}</p>
      <p className={cn("mt-1 text-sm leading-snug", tone === "ink" ? "text-ivory/65" : "text-mute")}>{sub}</p>
      {chips && (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {chips.map((c) => (
            <li key={c} className={cn("rounded-xs px-2 py-1 font-mono text-[0.6875rem]", tone === "ink" ? "bg-white/10 text-ivory/80" : "bg-ink/[0.05] text-ink-2")}>{c}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Flow({ label }: { label: string }) {
  return (
    <p className="flex items-center gap-2 py-2 pl-5 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-mute" aria-hidden="true">
      <svg viewBox="0 0 12 24" className="h-6 w-3 text-ink/40" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M6 0v22M2 18l4 5 4-5" /></svg>
      {label}
    </p>
  );
}

export function SignalArchitecture() {
  return (
    <figure className="rounded-xl border border-ink/10 bg-ivory p-4 sm:p-8">
      <figcaption className="sr-only">{aiSignal.architecture.summary}</figcaption>
      <div className="grid gap-6 lg:grid-cols-2" aria-hidden="true">
        {/* Cloud path */}
        <div>
          <p className="label mb-2 text-mute">In the cloud · free tiers</p>
          <Node title="GitHub Actions" sub="Schedules only: collection every six hours and the morning briefing. Never calls the model." chips={["4 collections a day", "1 briefing a day"]} />
          <Flow label="triggers, in ≤60 s chunks" />
          <Node tone="ink" title="Vercel app" sub="Collects ~340 sources, de-duplicates, classifies, scores by rules, builds the briefing and carousel draft." chips={["Next.js", "Chromium slides", "Vercel Cron backup"]} />
          <Flow label="reads & writes" />
          <Node title="Neon Postgres" sub="Stories, sources, briefings, slides and editorial actions." chips={["Full-text search"]} />
        </div>

        {/* Local path */}
        <div className="flex flex-col">
          <p className="label mb-2 text-mute">On a Mac · local model</p>
          <Node tone="signal" title="Background job (launchd)" sub="Runs about 30 minutes after each collection. Missed runs catch up when the Mac wakes." />
          <Flow label="local only" />
          <Node tone="signal" title="Ollama · Qwen3 8B" sub="Drafts 'why it matters' and 'what's next' for up to 40 stories a run, most important first." />
          <Flow label="checked, then written to the same database" />
          <Node title="Fact-check guard" sub="Rejects new numbers, non-verbatim quotes and unsupported names before anything is saved." />
          <div className="mt-4 rounded-md border border-dashed border-ink/25 p-4 text-sm leading-relaxed text-ink-2">
            Mac off? The site keeps working: stories are still collected, ranked by rules and shown with their source facts. The missing analysis is labelled, not invented.
          </div>
        </div>
      </div>
    </figure>
  );
}
