import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { listLivePosts } from "@/lib/blog/store";
import { Cover, Meta, PostCard } from "@/components/blog/cards";
import styles from "@/components/blog/blog.module.css";

// The blog index, plain (owner's redesign 2026-11-28): a short header, the newest post as one large card, then
// every other post as a grid of cards. Each card is one link. Nothing is shown twice and there is no decoration.
// Rendered per request: a scheduled post shows once publish_at passes, with no rebuild.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
  title: "Software Development Blog — Hicaso",
  description: "Guides from the Hicaso team on planning, building and running AI, mobile and web software, written from the projects we ship.",
};

export default async function BlogPage() {
  // A database error throws (Next's error page); only an empty blog is a 404.
  const posts = await listLivePosts();
  if (!posts.length) notFound();
  const [newest, ...rest] = posts;

  return (
    <section className={`section ${styles.blog}`} aria-labelledby="blog-h">
      <div className="wrap">
        <header className={styles.head}>
          <p className={styles.eyebrow}>Blog</p>
          <h1 id="blog-h">Guides to building AI, mobile and web software</h1>
          <p className="t-lead muted">Written by the Hicaso team in India, from the projects we ship.</p>
        </header>

        <article className={`card ${styles.card} ${styles.featured}`}>
          <div className={styles.featuredText}>
            <Meta p={newest} />
            <h2>
              <a href={`/blog/${newest.slug}`}>{newest.headline}</a>
            </h2>
            <p>{newest.description}</p>
            <span className={styles.more} aria-hidden="true">Read the guide</span>
          </div>
          <Cover p={newest} eager className={styles.featuredCover} />
        </article>

        {rest.length > 0 && (
          <>
            <h2 className={styles.sub}>More guides</h2>
            <ul className={styles.grid}>
              {rest.map((p) => (
                <PostCard key={p.slug} p={p} />
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
