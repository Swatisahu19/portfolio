import Link from "next/link";
import { labIntro } from "@/content/ai-lab";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { ArrowGlyph } from "@/components/ui/button";
import { LabProductCards, MoreExperiments } from "@/components/ai-lab/LabProducts";

/**
 * AI Lab. Three independent products lead (HONEYTRAP, AI Signal, HR Buddy), each linking to
 * its own case study; the smaller experiments follow as a compact index.
 */
export function Lab() {
  return (
    <section id="lab" data-theme="dark" className="on-dark relative overflow-hidden bg-night py-24 text-white md:py-32" aria-label="AI Lab">
      <div className="tech-grid-dark absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="shell relative">
        <SectionHead dark index="04" label="AI Lab" lines={labIntro.lines} intro={labIntro.lead} />

        <Reveal className="mt-10 grid gap-6 border-t border-white/10 pt-8 lg:grid-cols-12">
          <div className="space-y-4 text-white/70 lg:col-span-7">
            {labIntro.body.map((p) => <p key={p} className="leading-relaxed">{p}</p>)}
          </div>
          <div className="lg:col-span-5">
            <p className="label text-lime">How I work</p>
            <p className="mt-3 text-sm leading-relaxed text-white/60">{labIntro.howIWork}</p>
          </div>
        </Reveal>

        <div className="mt-14"><LabProductCards /></div>

        <div className="mt-16"><MoreExperiments /></div>

        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl text-sm text-white/50">{labIntro.note}</p>
          <Link href="/ai-lab" className="inline-flex items-center gap-3 rounded-full border border-white/25 px-5 py-3 font-mono text-[0.6875rem] uppercase tracking-[0.12em] transition-colors hover:border-lime hover:text-lime">
            Visit the AI Lab <ArrowGlyph />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
