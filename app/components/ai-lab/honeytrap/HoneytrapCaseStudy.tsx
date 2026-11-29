import { honeytrap as h, htShots } from "@/content/ai-lab";
import { Section } from "@/components/case-study/CaseStudyView";
import { CaseToc, type TocItem } from "@/components/case-study/CaseToc";
import { Reveal } from "@/components/motion/Reveal";
import { CaseFooter, CaseHero, Decisions, Hypothesis, Lessons, LiveVsNext, NextSteps, ProblemBlock, StackTable, Users, Workflow } from "../CaseParts";
import { ProductShot } from "../ProductShot";
import { Lenses } from "./Lenses";
import { EvidenceFinding, PatternRule } from "./Evidence";
import { DataFlow } from "./DataFlow";

const SECTIONS = [
  { id: "problem", label: "The problem" },
  { id: "users", label: "Who it's for" },
  { id: "hypothesis", label: "Hypothesis" },
  { id: "experience", label: "Six detection lenses" },
  { id: "evidence", label: "Evidence-led Detective" },
  { id: "workflow", label: "Upload to report" },
  { id: "decisions", label: "Product decisions" },
  { id: "privacy", label: "Privacy & responsible AI" },
  { id: "architecture", label: "Architecture" },
  { id: "quality", label: "Build & evaluation" },
  { id: "status", label: "Live vs unvalidated" },
  { id: "lessons", label: "What I learned" },
  { id: "next", label: "What's next" },
];
const toc: TocItem[] = SECTIONS.map((s, i) => ({ ...s, n: String(i + 1).padStart(2, "0") }));
const n = (id: string) => toc.find((t) => t.id === id)!.n;
const LABEL = "HONEYTRAP · fictional sample case";

export function HoneytrapCaseStudy() {
  return (
    <article>
      <CaseHero
        theme="honey"
        crumb="HONEYTRAP"
        kicker={h.kicker}
        name={h.name}
        tagline={h.tagline}
        intro={h.intro}
        metrics={h.metrics}
        roles={h.roles}
        shot={htShots.report}
        shotLabel={LABEL}
        actions={[
          { label: "Try the live prototype", href: h.liveHref, external: true, primary: true },
          { label: "Open the sample case", href: h.sampleHref, external: true },
        ]}
      />

      <div className="shell grid gap-12 lg:grid-cols-12">
        <aside className="lg:col-span-3"><div className="h-full pt-16"><CaseToc items={toc} /></div></aside>

        <div className="min-w-0 lg:col-span-9 lg:pl-6">
          <Section n={n("problem")} id="problem" title="The problem">
            <ProblemBlock theme="honey" {...h.problem} />
          </Section>

          <Section n={n("users")} id="users" title="People who want a clearer view of an online relationship">
            <Users theme="honey" users={h.users} />
          </Section>

          <Section n={n("hypothesis")} id="hypothesis" title="Patterns, not verdicts">
            <Hypothesis theme="honey" {...h.hypothesis} />
          </Section>

          <Section n={n("experience")} id="experience" title="A digital case file, read through six lenses">
            <Reveal className="prose-case mb-8 max-w-prose">
              <p>
                Users upload a WhatsApp export, PDF, pasted text or up to 30 screenshots, then review the extracted messages before anything is analysed. The report reads
                the conversation through six lenses. Findings are labelled Red flag, Hmm moment or Plot twist, each with concern and confidence levels.
              </p>
            </Reveal>
            <Lenses />
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <Reveal><ProductShot shot={htShots.angles} label={LABEL} sizes="(min-width: 1024px) 34vw, 100vw" /></Reveal>
              <Reveal delay={0.08}><ProductShot shot={htShots.timeline} label={LABEL} sizes="(min-width: 1024px) 34vw, 100vw" /></Reveal>
            </div>
          </Section>

          <Section n={n("evidence")} id="evidence" title="A finding should be inspectable, not just persuasive">
            <Reveal className="prose-case mb-8 max-w-prose"><p>{h.detective.body}</p></Reveal>
            <EvidenceFinding />
            <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
              <Reveal className="lg:col-span-7"><ProductShot shot={htShots.detective} label={LABEL} sizes="(min-width: 1024px) 40vw, 100vw" /></Reveal>
              <Reveal delay={0.08} className="rounded-xl border border-ink/10 bg-paper p-6 lg:col-span-5">
                <p className="label text-honey-ink">How the Detective works</p>
                <p className="mt-3 font-display text-xl leading-snug">“{h.detective.question}”</p>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-2">{h.detective.how}</p>
              </Reveal>
            </div>
          </Section>

          <Section n={n("workflow")} id="workflow" title="Four steps from upload to a reviewable report">
            <Workflow theme="honey" steps={h.workflow} />
            <div className="mt-8 grid gap-6 md:grid-cols-2 md:items-start">
              <Reveal><ProductShot shot={htShots.wizard} label="HONEYTRAP · live" sizes="(min-width: 1024px) 34vw, 100vw" /></Reveal>
              <Reveal delay={0.08} className="rounded-xl bg-plum p-6 text-white md:p-8">
                <p className="label text-honey">The fictional sample case</p>
                <p className="mt-4 text-lg leading-relaxed text-white/85">{h.sampleCase}</p>
              </Reveal>
            </div>
          </Section>

          <Section n={n("decisions")} id="decisions" title="Patterns, not verdicts. Privacy over convenience.">
            <Decisions theme="honey" items={h.decisions} />
            <div className="mt-8"><PatternRule /></div>
          </Section>

          <Section n={n("privacy")} id="privacy" title="Sensitive conversations need clear boundaries">
            <Reveal className="prose-case mb-8 max-w-prose">
              <p>Privacy is described here exactly as it is implemented, not as intended: screenshots never leave the device, but text does go to HONEYTRAP&apos;s own API to be analysed.</p>
            </Reveal>
            <DataFlow />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {h.safety.map((s, i) => (
                <Reveal as="li" key={s} delay={(i % 2) * 0.05} className="flex gap-3 rounded-lg border border-ink/10 bg-paper p-4 text-[0.9375rem] leading-relaxed">
                  <span className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-honey" aria-hidden="true" />
                  {s}
                </Reveal>
              ))}
            </ul>
          </Section>

          <Section n={n("architecture")} id="architecture" title="A small, deliberately boring architecture">
            <div className="grid gap-8 lg:grid-cols-12">
              <Reveal className="prose-case lg:col-span-5">
                <p>
                  The initial interface was designed in Lovable, then rebuilt as a React single-page app. A Python FastAPI service does the parsing and analysis; it keeps
                  nothing between requests.
                </p>
                <p>
                  Analysis is three layers: statistics (every number in a report comes from here or from a finding&apos;s evidence), one rule-based detector per lens, and a
                  validator that every finding must pass, whichever engine produced it.
                </p>
              </Reveal>
              <div className="lg:col-span-7"><StackTable rows={h.stack} /></div>
            </div>
          </Section>

          <Section n={n("quality")} id="quality" title="A small, testable product built with an AI coding partner">
            <div className="grid gap-4 md:grid-cols-3">
              {h.quality.map((q, i) => (
                <Reveal key={q.label} delay={i * 0.06} className="rounded-xl border border-ink/10 bg-paper p-6">
                  <p className="font-display text-5xl leading-none">{q.value}</p>
                  <p className="label mt-2 text-honey-ink">{q.label}</p>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-2">{q.body}</p>
                </Reveal>
              ))}
            </div>
            <Reveal><p className="mt-4 text-sm text-mute">{h.qualityNote} Built over two days (18 and 24 November 2026) with Claude as the coding partner.</p></Reveal>
          </Section>

          <Section n={n("status")} id="status" title="A working prototype; real-world accuracy is not yet established">
            <LiveVsNext
              theme="honey"
              live={h.live}
              next={h.unvalidated}
              nextLabel="Not yet validated"
              note={<p className="leading-relaxed"><span className="label mr-2 text-honey">Read this</span>{h.verdictNote}</p>}
            />
          </Section>

          <Section n={n("lessons")} id="lessons" title="On a sensitive topic, trust is part of the product">
            <Lessons theme="honey" items={h.lessons} />
          </Section>

          <Section n={n("next")} id="next" title="What I would build next" className="pb-24">
            <NextSteps theme="honey" items={h.next} />
          </Section>
        </div>
      </div>

      <CaseFooter theme="honey" liveHref={h.liveHref} liveLabel="Open HONEYTRAP" next={{ label: "Next: AI Signal", href: "/ai-lab/ai-signal" }} />
    </article>
  );
}
