import type { Metadata } from "next";
import { honeytrap, htShots } from "@/content/ai-lab";
import { site } from "@/content/site";
import { HoneytrapCaseStudy } from "@/components/ai-lab/honeytrap/HoneytrapCaseStudy";

const description =
  "Case study: HONEYTRAP, a privacy-conscious tool that helps people examine romance-scam warning signs in their chats through six evidence-led lenses. Product decisions, privacy, testing and limits.";

export const metadata: Metadata = {
  title: honeytrap.seoTitle,
  description,
  alternates: { canonical: honeytrap.href },
  openGraph: { type: "article", url: honeytrap.href, title: `${honeytrap.seoTitle} · ${site.name}`, description, images: [htShots.hero.src] },
};

export default function HoneytrapPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: honeytrap.seoTitle,
    description,
    author: { "@type": "Person", name: site.name, url: site.url },
    url: `${site.url}${honeytrap.href}`,
    image: `${site.url}${htShots.hero.src}`,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <HoneytrapCaseStudy />
    </>
  );
}
