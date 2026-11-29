import { aiSignal as a, asShots } from "@/content/ai-lab";
import { Section } from "@/components/case-study/CaseStudyView";
import { CaseToc, type TocItem } from "@/components/case-study/CaseToc";
import { Reveal } from "@/components/motion/Reveal";
import { CaseFooter, CaseHero, Decisions, Hypothesis, Lessons, LiveVsNext, NextSteps, ProblemBlock, StackTable, Users } from "../CaseParts";
import { ProductShot } from "../ProductShot";
import { Scoring } from "./Scoring";
import { EvalBoard } from "./EvalBoard";
import { SignalArchitecture } from "./SignalArchitecture";

const SECTIONS = [
  { id: "problem", label: "Information overload" },
  { id: "users", label: "Who it's for" },
  { id: "hypothesis", label: "Hypothesis" },
  { id: "experience", label: "The product" },
  { id: "pipeline", label: "Collection & curation" },
  { id: "scoring", label: "Importance scoring" },
  { id: "decisions", label: "Product decisions" },
  { id: "responsible", label: "Responsible AI" },
  { id: "architecture", label: "Architecture" },
  { id: "evaluation", label: "Evaluation" },
  { id: "status", label: "Live vs what remains" },
  { id: "lessons", label: "What I learned" },
  { id: "next", label: "What's next" },
];
const toc: TocItem[] = SECTIONS.map((s, i) => ({ ...s, n: String(i + 1).padStart(2, "0") }));
const n = (id: string) => toc.find((t) => t.id === id)!.n;
const LABEL = "THE AI SIGNAL · live, 29 Nov 2026";

export function AiSignalCaseStudy() {
  return (
    <article>
      <CaseHero
        theme="signal"
        crumb="AI Signal"
        kicker={a.kicker}
        name={a.name}
        tagline={a.tagline}
        intro={a.intro}
        metrics={a.metrics}
        roles={a.roles}
        shot={asShots.home}
        shotLabel={LABEL}
        actions={[
          { label: "Read today's briefing", href: `${a.liveHref}/briefing`, external: true, primary: true },
          { label: "Open AI Signal", href: a.liveHref, external: true },
        ]}
      />

      <div className="shell grid gap-12 lg:grid-cols-12">
        <aside className="lg:col-span-3"><div className="h-full pt-16"><CaseToc items={toc} /></div></aside>

        <div className="min-w-0 lg:col-span-9 lg:pl-6">
          <Section n={n("problem")} id="problem" title="The problem: information overload">
            <ProblemBlock theme="signal" {...a.problem} />
          </Section>

          <Section n={n("users")} id="users" title="People who want signal, not another firehose">
            <Users theme="signal" users={a.users} />
          </Section>

          <Section n={n("hypothesis")} id="hypothesis" title="Choosing and explaining beats collecting">
            <Hypothesis theme="signal" {...a.hypothesis} />
          </Section>

          <Section n={n("experience")} id="experience" title="A morning newspaper built around AI">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <ol className="space-y-px overflow-hidden rounded-lg bg-ink/10 lg:col-span-5">
                {a.experience.map((x, i) => (
                  <Reveal as="li" key={x.title} delay={(i % 4) * 0.04} className="bg-paper p-5">
                    <p className="font-medium leading-snug"><span className="mr-2 font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>{x.title}</p>
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-2">{x.body}</p>
                  </Reveal>
                ))}
              </ol>
              <div className="space-y-6 lg:col-span-7">
                <Reveal><ProductShot shot={asShots.readOne} label={LABEL} sizes="(min-width: 1024px) 40vw, 100vw" /></Reveal>
                <Reveal><ProductShot shot={asShots.briefing} label={LABEL} sizes="(min-width: 1024px) 40vw, 100vw" /></Reveal>
              </div>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <Reveal><ProductShot shot={asShots.studio} label={LABEL} sizes="(min-width: 1024px) 34vw, 100vw" /></Reveal>
              <Reveal delay={0.08}><ProductShot shot={asShots.entities} label={LABEL} sizes="(min-width: 1024px) 34vw, 100vw" /></Reveal>
            </div>
          </Section>

          <Section n={n("pipeline")} id="pipeline" title="From ~340 sources to one briefing">
            <ol className="relative grid gap-px overflow-hidden rounded-xl bg-ink/10 md:grid-cols-5">
              {a.pipeline.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 0.05} className={i === a.pipeline.length - 1 ? "bg-signal p-5 text-white" : "bg-paper p-5"}>
                  <p className={i === a.pipeline.length - 1 ? "font-mono text-xs text-white/70" : "font-mono text-xs text-signal"}>{String(i + 1).padStart(2, "0")} · {s.title}</p>
                  <p className="mt-5 font-display text-4xl leading-none">{s.stat}</p>
                  <p className={i === a.pipeline.length - 1 ? "label mt-1 text-white/70" : "label mt-1 text-mute"}>{s.statLabel}</p>
                  <p className={i === a.pipeline.length - 1 ? "mt-5 text-sm leading-relaxed text-white/85" : "mt-5 text-sm leading-relaxed text-ink-2"}>{s.body}</p>
                </Reveal>
              ))}
            </ol>
            <Reveal className="mt-4">
              <p className="text-sm leading-relaxed text-mute">
                X and LinkedIn are not monitored automatically: there is no free read API and the product does not scrape. Posts from those platforms can be added by hand.
              </p>
            </Reveal>
          </Section>

          <Section n={n("scoring")} id="scoring" title="Importance: AI judgement plus rules, with the reasons shown">
            <Scoring />
            <Reveal className="mt-6"><ProductShot shot={asShots.feed} label={LABEL} /></Reveal>
          </Section>

          <Section n={n("decisions")} id="decisions" title="Optimise for relevance, explainability and editorial control">
            <Decisions theme="signal" items={a.decisions} />
          </Section>

          <Section n={n("responsible")} id="responsible" title="News is only useful when readers can check it">
            <ul className="grid gap-px overflow-hidden rounded-xl bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
              {a.responsible.map((r, i) => (
                <Reveal as="li" key={r.title} delay={(i % 3) * 0.05} className="bg-paper p-6">
                  <span className="block h-1.5 w-8 rounded-full bg-signal" aria-hidden="true" />
                  <p className="mt-4 font-display text-xl">{r.title}</p>
                  <p className="mt-1.5 leading-relaxed text-ink-2">{r.body}</p>
                </Reveal>
              ))}
              <Reveal as="li" className="flex flex-col justify-end bg-[rgb(23_18_56)] p-6 text-white lg:col-span-2">
                <p className="label text-[rgb(190_176_255)]">Publishing</p>
                <p className="mt-3 font-display text-xl leading-snug">Nothing is posted automatically. Ever.</p>
              </Reveal>
            </ul>
          </Section>

          <Section n={n("architecture")} id="architecture" title="Free-tier cloud, a local model, and one honest dependency">
            <Reveal className="prose-case mb-8 max-w-prose"><p>{a.architecture.summary}</p></Reveal>
            <SignalArchitecture />
            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7"><StackTable rows={a.stack} /></div>
              <Reveal className="rounded-xl border border-dashed border-ink/25 p-6 lg:col-span-5">
                <p className="label text-signal">On cost</p>
                <p className="mt-3 leading-relaxed text-ink-2">{a.architecture.cost}</p>
              </Reveal>
            </div>
          </Section>

          <Section n={n("evaluation")} id="evaluation" title="An evaluation framework that caught invented facts before launch">
            <Reveal className="prose-case mb-8 max-w-prose">
              <p>
                Before calling the product ready, I defined what “good” meant in 14 test suites and 225 cases, with weights that put factual accuracy first. The first
                runs failed in exactly the ways that would have destroyed trust: invented figures were accepted, and text inside an article could steer the output.
                The fixes came before the launch.
              </p>
            </Reveal>
            <EvalBoard />
          </Section>

          <Section n={n("status")} id="status" title="A live information product with ongoing evaluation needs">
            <LiveVsNext
              theme="signal"
              live={a.live}
              next={a.remains}
              nextLabel="What remains"
              note={<p className="leading-relaxed"><span className="label mr-2 text-[rgb(190_176_255)]">Dependency</span>{a.dependency}</p>}
            />
          </Section>

          <Section n={n("lessons")} id="lessons" title="The value is in choosing and explaining, not collecting">
            <Lessons theme="signal" items={a.lessons} />
          </Section>

          <Section n={n("next")} id="next" title="What I would build next" className="pb-24">
            <NextSteps theme="signal" items={a.next} />
          </Section>
        </div>
      </div>

      <CaseFooter theme="signal" liveHref={a.liveHref} liveLabel="Open AI Signal" next={{ label: "Back to the AI Lab", href: "/ai-lab" }} />
    </article>
  );
}
