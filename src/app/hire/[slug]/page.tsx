import type { Metadata } from "next";
import { orgRef } from "@/lib/schema";
import { notFound } from "next/navigation";
import ServiceHero from "@/components/services/ServiceHero";
import StackIcons from "@/components/services/StackIcons";
import { LinkRow } from "@/components/services/TechLinks";
import { caseLinks } from "@/data/proof";
import { content } from "@/components/services/content";
import HowWeWork from "@/components/common/HowWeWork";
import FAQ from "@/components/common/FAQ";
import { getService, serviceLink } from "@/data/services";
import { getTechnology } from "@/data/technologies";
import { hireRoles, hireTerms, getHireRole, hireLink } from "@/data/hire";
import { SITE_URL, breadcrumbLd, ldJson } from "@/lib/site";

// A "hire <role>" page, on the technology page's pattern (src/app/technologies/[slug]/page.tsx): the role's service
// lends the hero fragment and tools diagram; the dedicated-team service lends the terms and its FAQ.
// hero > the four steps > FAQ > what the developer does beside the tools diagram (R5).
export const dynamicParams = false;

export function generateStaticParams() {
  return hireRoles.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hire/[slug]">): Promise<Metadata> {
  const r = getHireRole((await params).slug);
  if (!r) return {};
  return { title: r.seoTitle, description: r.lead, alternates: { canonical: `/hire/${r.slug}` } };
}

export default async function HirePage({ params }: PageProps<"/hire/[slug]">) {
  const r = getHireRole((await params).slug);
  if (!r) notFound();
  const service = getService(r.service)!;
  const team = getService("dedicated-team")!;
  const c = content[r.service];
  const tech = r.tech.map((t) => getTechnology(t)!);
  const h1 = `Hire ${r.role}`;

  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: h1,
    serviceType: `Dedicated ${r.role}`,
    description: r.lead,
    url: `${SITE_URL}/hire/${r.slug}`,
    areaServed: "Worldwide",
    provider: orgRef,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(ld)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ldJson(breadcrumbLd([["Home", "/"], [team.name, `/services/${team.slug}`], [h1, `/hire/${r.slug}`]]))}
      />
      <ServiceHero
        h1={h1}
        lead={r.lead}
        secondary={{ label: "How a dedicated team works", href: `/services/${team.slug}` }}
        fragment={c.hero.html}
        label={c.hero.label}
        piece={c.hero.piece}
        contactHref={`/contact?service=${team.slug}`}
      />
      <HowWeWork />
      <FAQ items={[...r.faqs, ...team.faqs]} />
      {/* R5: a text-only FAQ never closes <main>; the tools diagram does (the service pages' order). */}
      <StackIcons title={`What your ${r.role.replace(/s$/, "")} does`} lines={[team.tagline]} spokes={c.spokes} alt={c.stackAlt} hm={2}>
        <ul className="rows">
          {[...r.does, ...hireTerms].map((d) => (
            <li key={d.title}>
              <span className="rows__name">{d.title}</span>
              <p>{d.body}</p>
            </li>
          ))}
          <LinkRow label="Case studies" links={caseLinks((x) => tech.some((t) => x.stack.includes(t.name)))} />
          <LinkRow label="Technologies" links={tech.map((t) => ({ href: `/technologies/${t.slug}`, name: t.name }))} />
          <LinkRow label="Services" links={[serviceLink(service), serviceLink(team)]} />
          <LinkRow label="Related developers" links={hireRoles.filter((x) => x.service === r.service && x.slug !== r.slug).map(hireLink)} />
        </ul>
      </StackIcons>
    </>
  );
}
