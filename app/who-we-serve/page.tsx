import type { Metadata } from "next";
import Link from "next/link";
import { AUDIENCES } from "@/data/audiences";
import { Hero, CtaSection, Breadcrumbs } from "@/components/Blocks";
import { IconArrow } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Who We Serve | Restoration for Homeowners, Businesses, Realtors & More | Metro Detroit",
  description:
    "Water, fire, mold, and biohazard restoration for Metro Detroit homeowners, business owners, property managers, realtors, contractors, and insurance agents. 24/7. Call (313) 771-3673.",
  alternates: { canonical: "/who-we-serve/" },
};

export default function WhoWeServe() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Who We Serve" }]} />
      <Hero eyebrow="Who We Serve" h1="Who We Serve in Metro Detroit"
        lede="Homeowners, businesses, property managers, realtors, contractors, and insurance agents all need something different from a restoration company. Here’s how we work with each." />
      <section className="section">
        <div className="container">
          <div className="cards">
            {AUDIENCES.map((a) => (
              <Link key={a.slug} href={`/who-we-serve/${a.slug}/`} className="card">
                <h2 className="card-title">{a.name}</h2>
                <p>{a.summary}</p>
                <span className="card-link">Learn more <IconArrow size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaSection heading="Not Sure Where You Fit? Just Call." />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Who We Serve", path: "/who-we-serve/" }])} />
    </>
  );
}
