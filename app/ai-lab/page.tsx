import type { Metadata } from "next";
import { labIntro, principles, labProducts } from "@/content/ai-lab";
import { site } from "@/content/site";
import { LineReveal, Reveal } from "@/components/motion/Reveal";
import { LabProductCards, MoreExperiments } from "@/components/ai-lab/LabProducts";

const title = "AI Lab: ideas into products, AI into action";
const description = `${labIntro.lead} ${labProducts.map((p) => p.name).join(", ")}: independent AI products, from problem to launch.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ai-lab" },
  openGraph: { type: "website", url: "/ai-lab", title: `${title} · ${site.name}`, description, images: [labProducts[0].image.src] },
};

export default function AiLabPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: `${site.url}/ai-lab`,
    author: { "@type": "Person", name: site.name, url: site.url },
    hasPart: labProducts.map((p) => ({ "@type": "CreativeWork", name: p.name, url: `${site.url}${p.href}` })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header className="relative overflow-hidden bg-paper pt-[calc(var(--nav-h)+3rem)]">
        <div className="tech-grid grid-fade absolute inset-0" aria-hidden="true" />
        <div className="shell relative pb-16 md:pb-24">
          <Reveal><p className="eyebrow mb-6"><span className="text-ink">04</span> / AI Lab</p></Reveal>
          <h1 className="text-d-xl font-medium"><LineReveal immediate lines={labIntro.lines} /></h1>
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <Reveal delay={0.25} className="space-y-4 text-lg leading-relaxed text-ink-2 lg:col-span-7">
              <p className="text-xl text-ink">{labIntro.lead}</p>
              {labIntro.body.map((p) => <p key={p}>{p}</p>)}
            </Reveal>
            <Reveal delay={0.35} className="rounded-xl border border-ink/10 bg-ivory p-6 lg:col-span-5">
              <p className="label text-cobalt">How I work</p>
              <p className="mt-3 leading-relaxed text-ink-2">{labIntro.howIWork}</p>
            </Reveal>
          </div>
        </div>
      </header>

      <section data-theme="dark" className="on-dark relative bg-night py-20 text-white md:py-28" aria-label="Products">
        <div className="tech-grid-dark absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="shell relative">
          <LabProductCards />
          <div className="mt-16"><MoreExperiments /></div>
        </div>
      </section>

      <section className="py-20 md:py-28" aria-labelledby="principles-h">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-cobalt">Shared principles</p>
            <h2 id="principles-h" className="mt-4 text-d-md font-medium">How every experiment is built</h2>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-lg bg-ink/10 sm:grid-cols-2 lg:col-span-8">
            {principles.map((p, i) => (
              <Reveal as="li" key={p} delay={(i % 2) * 0.05} className="bg-paper p-6">
                <span className="font-mono text-xs text-cobalt">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 text-lg leading-snug">{p}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="lg:col-span-8 lg:col-start-5">
            <p className="text-sm leading-relaxed text-mute">{labIntro.note} None is a hardened enterprise system.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
