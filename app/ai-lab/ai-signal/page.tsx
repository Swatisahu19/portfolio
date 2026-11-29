import type { Metadata } from "next";
import { aiSignal, asShots } from "@/content/ai-lab";
import { site } from "@/content/site";
import { AiSignalCaseStudy } from "@/components/ai-lab/ai-signal/AiSignalCaseStudy";

const description =
  "Case study: AI Signal, a daily AI intelligence desk tracking 76 companies, leaders and labs across ~340 sources, with importance scoring, factuality controls and a 225-case evaluation framework.";

export const metadata: Metadata = {
  title: aiSignal.seoTitle,
  description,
  alternates: { canonical: aiSignal.href },
  openGraph: { type: "article", url: aiSignal.href, title: `${aiSignal.seoTitle} · ${site.name}`, description, images: [asShots.home.src] },
};

export default function AiSignalPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: aiSignal.seoTitle,
    description,
    author: { "@type": "Person", name: site.name, url: site.url },
    url: `${site.url}${aiSignal.href}`,
    image: `${site.url}${asShots.home.src}`,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <AiSignalCaseStudy />
    </>
  );
}
