/* eslint-disable @next/next/no-img-element -- post covers are the owner's uploads (/blog-images/*, already resized to 1600px by sharp) or https addresses; next/image would need every remote host listed */
import { categoryLabel } from "@/lib/blog/post";
import type { PostSummary } from "@/lib/blog/store";
import styles from "./blog.module.css";

// The blog's shared pieces: the date, the category-and-date line, a post's picture, and a post as a card (the blog index,
// a post's "More guides", the service pages). The card is one link: its title's link covers it.
// The picture is the post's cover (its first image); a post without one shows a flat tile with its category instead,
// so a row of cards stays even.

export const day = (d: Date | null) =>
  d ? d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "";

export function Meta({ p }: { p: Pick<PostSummary, "category" | "publishAt"> }) {
  return (
    <p className={styles.meta}>
      <span className={styles.tag}>{categoryLabel(p.category)}</span>
      {p.publishAt && <time dateTime={p.publishAt.toISOString()}>{day(p.publishAt)}</time>}
    </p>
  );
}

// eager: the one picture above the fold (the newest post on the index, the post page's cover)
export function Cover({ p, eager = false, className = "" }: { p: Pick<PostSummary, "cover" | "category">; eager?: boolean; className?: string }) {
  return (
    <div className={`${styles.cover} ${className}`}>
      {p.cover ? (
        <img src={p.cover.src} alt={p.cover.alt} loading={eager ? "eager" : "lazy"} decoding="async" {...(eager ? { fetchPriority: "high" as const } : {})} />
      ) : (
        <span className={styles.coverEmpty} aria-hidden="true">{categoryLabel(p.category)}</span>
      )}
    </div>
  );
}

export function PostCard({ p }: { p: PostSummary }) {
  return (
    <li className={`card ${styles.card} ${styles.media}`}>
      <Cover p={p} />
      <div className={styles.cardText}>
        <Meta p={p} />
        <h3>
          <a href={`/blog/${p.slug}`}>{p.headline}</a>
        </h3>
        <p>{p.description}</p>
      </div>
    </li>
  );
}
