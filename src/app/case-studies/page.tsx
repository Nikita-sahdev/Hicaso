import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { visibleCases } from "@/data/proof";
import { services } from "@/data/services";

// Real case studies everywhere; the sample ones (sample: true) are added only in development.
export const metadata: Metadata = {
  title: "App and Software Development Case Studies — Hicaso",
  description: "Apps and software Hicaso has built for clients and as its own products: the problem, what we built, the stack, and where each one is live today.",
  alternates: { canonical: "/case-studies" },
};

const serviceName = (slug: string) => services.find((s) => s.slug === slug)?.name ?? "";

export default function CaseStudiesPage() {
  const cases = visibleCases();
  if (!cases.length) notFound();
  return (
    <>
      <section className="section" aria-labelledby="cases-h">
        <div className="wrap stack-6">
          <div className="section-head">
            <h1 id="cases-h">Case studies</h1>
            <p className="t-lead">What was needed, what we built, and where it runs today.</p>
          </div>
          {cases.some((c) => c.sample) ? <p className="sample-note" role="note">Cases marked Sample have made-up clients and figures, shown only while the site is in development.</p> : null}
          <div className="grid">
            {cases.map((c) => (
              <article key={c.slug} className="card span-4 stack-3 case-card">
                <p className="t-small muted">{c.sample ? "Sample · " : c.own ? "Our own product · " : ""}{c.industry}, {serviceName(c.service)}</p>
                <h2 className="t-card">
                  <a href={`/case-studies/${c.slug}`}>{c.client}: {c.title}</a>
                </h2>
                <p>{c.summary}</p>
                <dl className="case-card__results">
                  {c.results.slice(0, 2).map((r) => (
                    <div key={r.label}>
                      <dt className="t-small muted">{r.label}</dt>
                      <dd>{r.value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
