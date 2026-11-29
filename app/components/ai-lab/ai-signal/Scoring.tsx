import { aiSignal } from "@/content/ai-lab";
import { Reveal } from "@/components/motion/Reveal";

/** The 60/40 blend, the 7/10 threshold, and a real test case where the rules got it wrong */
export function Scoring() {
  const s = aiSignal.scoring;
  const e = s.example;
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <Reveal className="rounded-xl border border-ink/10 bg-paper p-6 md:p-8 lg:col-span-7">
        <p className="label text-signal">Importance score, out of 10</p>
        <div className="mt-6 flex h-14 overflow-hidden rounded-md" role="img" aria-label={`${s.ai}% AI judgement, ${s.rules}% deterministic rules`}>
          <div className="flex items-center bg-signal px-4 text-white" style={{ width: `${s.ai}%` }}>
            <span className="font-display text-2xl">{s.ai}%</span>
            <span className="label ml-3 text-white/80 max-sm:hidden">AI judgement</span>
          </div>
          <div className="flex items-center bg-ink px-4 text-ivory" style={{ width: `${s.rules}%` }}>
            <span className="font-display text-2xl">{s.rules}%</span>
            <span className="label ml-3 text-ivory/70 max-sm:hidden">Rules</span>
          </div>
        </div>
        <p className="mt-6 leading-relaxed text-ink-2">{s.body}</p>

        <div className="mt-8 border-t border-ink/10 pt-6">
          <p className="label text-mute">The threshold</p>
          <div className="mt-4 flex items-end gap-1.5" aria-hidden="true">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className={`flex-1 rounded-sm ${i >= 6 ? "bg-signal" : "bg-ink/10"}`} style={{ height: `${14 + i * 5}px` }} />
            ))}
          </div>
          <div className="mt-2 flex justify-between font-mono text-[0.6875rem] text-mute" aria-hidden="true"><span>1</span><span>7+ = top stories</span><span>10</span></div>
          <p className="mt-4 leading-relaxed text-ink-2">{s.threshold}</p>
        </div>
      </Reveal>

      <Reveal delay={0.08} className="flex flex-col rounded-xl bg-[rgb(23_18_56)] p-6 text-white md:p-8 lg:col-span-5">
        <p className="label text-[rgb(190_176_255)]">Where the rules miss</p>
        <p className="mt-4 font-display text-xl leading-snug">{e.title}</p>
        <p className="mt-1 text-sm text-white/50">{e.note}</p>
        <ul className="mt-6 divide-y divide-white/10 border-y border-white/10 font-mono text-sm">
          {e.factors.map((f) => (
            <li key={f.f} className="flex justify-between py-2.5"><span className="text-white/75">{f.f}</span><span>{f.v}</span></li>
          ))}
        </ul>
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div><p className="font-display text-5xl leading-none">{e.scored}</p><p className="label mt-2 text-white/50">Rules scored</p></div>
          <div><p className="font-display text-5xl leading-none text-[rgb(190_176_255)]">{e.reference}</p><p className="label mt-2 text-white/50">Editorial reference</p></div>
        </div>
        <p className="mt-6 text-[0.9375rem] leading-relaxed text-white/70">{e.lesson}</p>
      </Reveal>
    </div>
  );
}
