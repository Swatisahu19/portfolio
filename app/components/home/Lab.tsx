import Link from "next/link";
import { labIntro } from "@/content/ai-lab";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { ArrowGlyph } from "@/components/ui/button";
import { LabProductCards } from "@/components/ai-lab/LabProducts";

/**
 * AI Lab. Three independent products lead (HONEYTRAP, AI Signal, HR Buddy), each linking to
 * its own case study. The full intro and the smaller experiments live on /ai-lab.
 */
export function Lab() {
  return (
    <section id="lab" data-theme="dark" className="on-dark relative overflow-hidden bg-night py-16 text-white md:py-24" aria-label="AI Lab">
      <div className="tech-grid-dark absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="shell relative">
        <SectionHead dark index="04" label="AI Lab" lines={labIntro.lines} intro={labIntro.lead} />

        <div className="mt-10"><LabProductCards /></div>

        <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl text-sm text-white/50">{labIntro.note}</p>
          <Link href="/ai-lab" className="inline-flex items-center gap-3 rounded-full border border-white/25 px-5 py-3 font-mono text-[0.6875rem] uppercase tracking-[0.12em] transition-colors hover:border-lime hover:text-lime">
            Visit the AI Lab <ArrowGlyph />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
