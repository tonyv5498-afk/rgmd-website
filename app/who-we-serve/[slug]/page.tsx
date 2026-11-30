import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AUDIENCES, audienceBySlug } from "@/data/audiences";
import { Hero, Paragraphs, ServiceCards, CtaSection, Breadcrumbs, CallBand, FaqList, Guarantees } from "@/components/Blocks";
import { IconArrow } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import { faqSchema, breadcrumbSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return AUDIENCES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = audienceBySlug((await params).slug);
  if (!a) return {};
  const path = `/who-we-serve/${a.slug}/`;
  return { title: a.title, description: a.description, alternates: { canonical: path }, openGraph: { url: path, title: a.title, description: a.description } };
}

export default async function AudiencePage({ params }: Props) {
  const a = audienceBySlug((await params).slug);
  if (!a) notFound();
  const crumbs = [{ name: "Home", path: "/" }, { name: "Who We Serve", path: "/who-we-serve/" }, { name: a.name, path: `/who-we-serve/${a.slug}/` }];

  return (
    <>
      <Breadcrumbs items={[crumbs[0], crumbs[1], { name: a.name }]} />
      <Hero eyebrow={a.eyebrow} h1={a.h1} lede={a.lede} />

      <section className="section">
        <div className="container cols">
          <div className="prose">
            <h2>{a.h2Intro}</h2>
            <Paragraphs items={a.intro} />
            {a.stat && (
              <figure className="stat-callout">
                <p><strong>{a.stat.figure}</strong> {a.stat.text}</p>
                <figcaption>Source: {a.stat.source}</figcaption>
              </figure>
            )}
          </div>
          <div>
            <h3>{a.listHeading}:</h3>
            <ul className="tick-list one-col">{a.list.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        </div>
      </section>

      {a.sections.map((sec, i) => (
        <section key={sec.h2} className={`section${i % 2 === 0 ? " section-alt" : ""}`}>
          <div className={sec.bullets ? "container cols" : "container"}>
            <div className="prose">
              <h2>{sec.h2}</h2>
              <Paragraphs items={sec.paragraphs} />
              {i === a.sections.length - 1 && a.extraLink && (
                <Link href={a.extraLink.href} className="text-link">{a.extraLink.label} <IconArrow size={16} /></Link>
              )}
            </div>
            {sec.bullets && <ul className="local-facts">{sec.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
          </div>
        </section>
      ))}

      <CallBand />

      <section className="section">
        <div className="container">
          <h2>Services for {a.name}</h2>
          <ServiceCards slugs={a.services} />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2>Questions From {a.name}</h2>
          <FaqList items={a.faq} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Warranty &amp; Financing</h2>
          <Guarantees />
        </div>
      </section>

      <CtaSection heading={a.h2Cta} text={a.ctaText} />
      <JsonLd data={[faqSchema(a.faq), breadcrumbSchema(crumbs)]} />
    </>
  );
}
