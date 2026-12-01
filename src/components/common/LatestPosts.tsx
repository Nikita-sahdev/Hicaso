import type { PostSummary } from "@/lib/blog/store";
import { PostCard } from "@/components/blog/cards";
import styles from "@/components/blog/blog.module.css";

// Up to three newest posts as the blog's picture cards (the blog index's grid); renders nothing while the blog
// (or that category) is empty.
export default function LatestPosts({ posts, title }: { posts: PostSummary[]; title: string }) {
  if (!posts.length) return null;
  return (
    <section className={`section ${styles.blog}`} id="latest-posts" aria-labelledby="latest-posts-h">
      <div className={`wrap ${styles.stack}`}>
        <h2 id="latest-posts-h">{title}</h2>
        <ul className={styles.grid}>
          {posts.slice(0, 3).map((p) => (
            <PostCard key={p.slug} p={p} />
          ))}
        </ul>
        <p>
          <a className="link" href="/blog">See every post</a>
        </p>
      </div>
    </section>
  );
}
