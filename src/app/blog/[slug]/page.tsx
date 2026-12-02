import type { Metadata } from "next";
import { orgNamed } from "@/lib/schema";
import { notFound } from "next/navigation";
import { cache } from "react";
import { getLivePost, listLivePostsSafe } from "@/lib/blog/store";
import { withTimeout } from "@/lib/db";
import { coverImage, renderSections, withoutCover } from "@/lib/blog/markdown";
import { ENQUIRY_TO } from "@/lib/enquiry";
import { services, serviceLink, POST_CATEGORY } from "@/data/services";
import { OG, SITE_URL, breadcrumbLd, ldJson } from "@/lib/site";
import { Cover, Meta, PostCard } from "@/components/blog/cards";
import styles from "@/components/blog/blog.module.css";

// One post, as a plain article (owner's redesign 2026-11-28): a link back to the blog, the headline and description,
// the text in one readable column with an "On this page" list beside it on a desktop (it stays in view), then a
// short card for questions and up to three more guides.
// Rendered per request: a draft or a scheduled post is a 404 until publish_at passes.
export const dynamic = "force-dynamic";

// generateMetadata and the page share one query per request.
// timed: with Postgres down the page errors in seconds instead of hanging (src/lib/db.ts)
// Google: brand titles concisely at the end; a title that would pass 60 characters stays as written.
const brandTitle = (t: string) => (/hicaso/i.test(t) || t.length > 51 ? t : `${t} — Hicaso`);

const load = cache((slug: string) => withTimeout(getLivePost(slug)));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await load(slug);
  if (!post) return {};
  return {
    title: brandTitle(post.seoTitle || post.headline),
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", ...OG },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await load(slug);
  if (!post) notFound();
  const url = `${SITE_URL}/blog/${post.slug}`;
  const hicaso = orgNamed; // the layout's Organization by @id, named here as Article requires
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.headline,
    description: post.description,
    datePublished: post.publishAt?.toISOString(),
    // an edit made before the post went live is not a modification after publishing
    dateModified: new Date(Math.max(post.updatedAt.getTime(), post.publishAt?.getTime() ?? 0)).toISOString(),
    image: `${SITE_URL}${OG.images[0].url}`,
    author: hicaso,
    publisher: hicaso,
    mainEntityOfPage: url,
  };
  // the services whose pages list this post's category (none for cost guides)
  const related = services.filter((s) => POST_CATEGORY[s.slug] === post.category).map(serviceLink);
  // the cover shows above the text, so the body leaves it out
  const cover = coverImage(post.body);
  const [intro, ...parts] = renderSections(withoutCover(post.body, cover));
  // more guides: the same category first, then the newest; a failed list only hides the row
  const others = (await listLivePostsSafe()).filter((p) => p.slug !== post.slug);
  const more = [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(ld)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(breadcrumbLd([["Home", "/"], ["Blog", "/blog"], [post.headline, `/blog/${post.slug}`]]))} />

      <article className={`section ${styles.blog}`} aria-labelledby="post-h">
        <div className="wrap">
          <a className={styles.back} href="/blog">All guides</a>
          <header className={styles.head}>
            <Meta p={post} />
            <h1 id="post-h">{post.headline}</h1>
            {post.description && <p className="t-lead muted">{post.description}</p>}
          </header>
          {cover && <Cover p={{ cover, category: post.category }} eager className={styles.postCover} />}

          <div className={styles.layout}>
            {/* each post section is an h2 under the post's h1, with the id outline() gave it */}
            <div className={`post-body ${styles.body}`}>
              {intro.html.trim() && <div dangerouslySetInnerHTML={{ __html: intro.html }} />}
              {parts.map((p) => (
                <section key={p.id} aria-labelledby={p.id!}>
                  <h2 id={p.id!}>{p.heading}</h2>
                  <div dangerouslySetInnerHTML={{ __html: p.html }} />
                </section>
              ))}
            </div>
            {parts.length > 1 && (
              <aside className={styles.toc}>
                <nav aria-labelledby="toc-h">
                  <p id="toc-h" className={styles.tocLabel}>On this page</p>
                  <ul>
                    {parts.map((p) => (
                      <li key={p.id}>
                        <a href={`#${p.id}`}>{p.heading}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </aside>
            )}
          </div>
        </div>
      </article>

      <section className={`section ${styles.blog} ${styles.after}`} aria-labelledby="ask-h">
        <div className="wrap">
          <div className={`card ${styles.ask}`}>
            <h2 id="ask-h">Questions about this guide?</h2>
            <p>Write to us about it, or about the software you want built.</p>
            <div className="btn-row">
              <a className="btn btn--primary" href="/contact">Start a project</a>
              <a className="btn btn--secondary" href={`mailto:${ENQUIRY_TO}`}>Email {ENQUIRY_TO}</a>
            </div>
            {related.length > 0 && (
              <p className={styles.related}>
                Related services:{" "}
                {related.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 && ", "}
                    <a href={l.href}>{l.name}</a>
                  </span>
                ))}
              </p>
            )}
          </div>

          {more.length > 0 && (
            <>
              <h2 className={styles.sub}>More guides</h2>
              <ul className={styles.grid}>
                {more.map((p) => (
                  <PostCard key={p.slug} p={p} />
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </>
  );
}
