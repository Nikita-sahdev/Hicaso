import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { proof, visibleCases } from "@/data/proof";
import { breadcrumbLd, ldJson } from "@/lib/site";
import { services } from "@/data/services";

// One case study (src/data/proof.ts). A sample one (sample: true) exists only in development, never indexed.
const visible = (slug: string) => visibleCases().find((c) => c.slug === slug);

export function generateStaticParams() {
  return visibleCases().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const c = visible((await params).slug);
  if (!c) return {};
  return {
    title: c.seoTitle ?? `${c.client}: ${c.title} — Hicaso`,
    description: c.summary,
    alternates: { canonical: `/case-studies/${c.slug}` },
    ...(c.sample ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
  const c = visible((await params).slug);
  if (!c) notFound();
  const service = services.find((s) => s.slug === c.service);
  const quote = proof.testimonials.find((t) => t.company === c.client);
  const [sw, sh] = c.screenSize ?? [800, 1731];
  const wide = sw > sh; // web screenshots sit two to a row; phone screenshots stay a strip
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(breadcrumbLd([["Home", "/"], ["Case studies", "/case-studies"], [c.client, `/case-studies/${c.slug}`]]))} />
      <section className="section" id="case-hero" aria-labelledby="case-h">
        <div className="wrap stack-6">
          <p><a className="link" href="/case-studies">All case studies</a></p>
          <div className="section-head">
            <h1 id="case-h">{c.client}: {c.title}</h1>
            <p className="t-lead">{c.summary}</p>
          </div>
          {c.own ? <p className="sample-note" role="note">{c.client} is Hicaso&apos;s own product: we designed, built and run it.</p> : null}
          {c.sample ? <p className="sample-note" role="note">A sample case study: the client, the quote and the figures are made up for the layout.</p> : null}
          <ul className="rows">
            <li><span className="rows__name">Industry</span><p>{c.industry}</p></li>
            <li><span className="rows__name">Service</span><p>{service ? <a className="link" href={`/services/${service.slug}`}>{service.name}</a> : null}</p></li>
            <li><span className="rows__name">Platforms</span><p>{c.platforms.join(", ")}</p></li>
            <li><span className="rows__name">Built with</span><p>{c.stack.join(", ")}</p></li>
            {c.duration ? <li><span className="rows__name">Time to launch</span><p>{c.duration}</p></li> : null}
            {c.links?.length ? (
              <li><span className="rows__name">Live on</span><p className="case-links">
                {c.links.map((l) => <a key={l.href} className="link" href={l.href} {...(l.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener" })}>{l.label}</a>)}
              </p></li>
            ) : null}
          </ul>
        </div>
      </section>

      <section className="section ground-surface" aria-labelledby="case-work-h">
        <div className="wrap grid">
          <div className="span-5 stack-4">
            <h2 id="case-work-h">The problem</h2>
            <p>{c.challenge}</p>
          </div>
          <div className="span-6 start-7 stack-4">
            <h2>What we built</h2>
            <ul className="stack-3 case-built">
              {c.built.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {c.screens?.length ? (
        <section className="section" aria-labelledby="case-screens-h">
          <div className="wrap stack-6">
            <h2 id="case-screens-h">{wide ? "Inside the product" : "Inside the app"}</h2>
            <ul className={wide ? "case-screens case-screens--wide" : "case-screens"}>
              {c.screens.map((s) => (
                <li key={s.src}>
                  {/* the srcset offers the WebP copy (a third of the bytes); src stays the JPEG or PNG, as the photos do */}
                  {/* eslint-disable-next-line @next/next/no-img-element -- static screenshots, already sized */}
                  <img src={s.src} srcSet={s.src.replace(/\.(jpg|png)$/, ".webp")} alt={s.alt} width={sw} height={sh} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section" aria-labelledby="case-results-h">
        <div className="wrap stack-6">
          <h2 id="case-results-h">The result</h2>
          <dl className="stats">
            {c.results.map((r) => (
              <div key={r.label}>
                <dt className="t-small muted">{r.label}</dt>
                <dd className="t-stat">{r.value}</dd>
              </div>
            ))}
          </dl>
          {quote ? (
            <figure className="quote case-quote">
              <blockquote>{quote.quote}</blockquote>
              <figcaption className="t-small muted">{quote.name}, {quote.role}, {quote.company}</figcaption>
            </figure>
          ) : null}
          <div className="btn-row">
            <a className="btn btn--primary" href={`/contact?service=${c.service}`}>Start a similar project</a>
          </div>
        </div>
      </section>
    </>
  );
}
