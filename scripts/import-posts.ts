/**
 * Loads the post files in content/blog into the blog, the same way the admin does (BillMinute's import-posts, for
 * Postgres). Each file is content/blog/<slug>.md with a front matter of headline, seoTitle, description, category,
 * date (YYYY-MM-DD) and keyword, then the body in markdown with headings from ##.
 *
 *   npm run blog:import -- --check              # checks every file, touches no database
 *   npm run blog:import                         # adds them as drafts, to review and schedule in the admin
 *   npm run blog:import -- --schedule           # schedules each for 09:00 India time on its date
 *
 * On the server, run it with that server's DATABASE_URL. A post whose address already exists is skipped, never
 * changed, so running it twice is safe. A file or folder may follow the flags (default content/blog).
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { getPool } from "../src/lib/db.ts";
import { SLUG_RE, publishProblems, type PostFields } from "../src/lib/blog/post.ts";
import { createPost, publishPost, savePost } from "../src/lib/blog/store.ts";

const root = resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);
const check = args.includes("--check");
const schedule = args.includes("--schedule");
const target = resolve(args.find((a) => !a.startsWith("--")) ?? join(root, "content/blog"));
const files = statSync(target).isDirectory()
  ? readdirSync(target).filter((f) => f.endsWith(".md")).sort().map((f) => join(target, f))
  : [target];

// Claims a post may not make: tallies, guarantees, awards and prices (no source to back them).
const BANNED = /\d+\+|\b\d+ (projects|clients|years|countries)\b|\bawards?\b|\bguarantee[sd]?\b|[$₹€£]\s?\d|\bour clients\b/i;
// The site's own pages a post may link to: /services/x, /technologies/x, /industries/x, /products/x, a post, /contact
const PAGES = new Set(["/contact", "/blog", "/about"]);
for (const dir of ["services", "technologies", "industries", "products"]) {
  for (const m of readFileSync(join(root, `src/data/${dir}.ts`), "utf8").matchAll(/\bslug: "([a-z0-9-]+)"/g)) PAGES.add(`/${dir}/${m[1]}`);
}
// a post may link to another post in this folder or in the plan (content/blog-plan.tsv, slug in the third column)
const plan = join(root, "content/blog-plan.tsv");
const ALL_POSTS = new Set([
  ...readdirSync(join(root, "content/blog")).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3)),
  ...(existsSync(plan) ? readFileSync(plan, "utf8").split("\n").slice(1).map((l) => l.split("\t")[2]).filter(Boolean) : []),
]);

function parse(file: string) {
  const raw = readFileSync(file, "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta: Record<string, string> = {};
  for (const line of (m?.[1] ?? "").split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  const fields: PostFields = {
    slug: basename(file, ".md"),
    headline: meta.headline ?? "",
    seoTitle: meta.seoTitle ?? "",
    description: meta.description ?? "",
    category: meta.category ?? "",
    body: (m?.[2] ?? "").trim(),
  };
  const problems = m ? publishProblems(fields).map((p) => `${p.field}: ${p.message}`) : ["no front matter between --- lines"];
  if (!SLUG_RE.test(fields.slug)) problems.push("file name: lower-case words joined by hyphens");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date ?? "")) problems.push("date: YYYY-MM-DD");
  if (fields.seoTitle.length > 65) problems.push(`seoTitle: keep it to 65 characters; it is ${fields.seoTitle.length}`);
  const words = fields.body.split(/\s+/).length;
  if (words < 900) problems.push(`body: ${words} words; write at least 900`);
  const banned = `${fields.headline}\n${fields.description}\n${fields.body}`.match(BANNED);
  if (banned) problems.push(`claim without proof: "${banned[0]}"`);
  for (const [, href] of fields.body.matchAll(/\]\((\/[^)\s#]*)/g)) {
    const post = href.match(/^\/blog\/([a-z0-9-]+)$/);
    if (!(PAGES.has(href) || (post && ALL_POSTS.has(post[1])))) problems.push(`link to a page that does not exist: ${href}`);
  }
  return { fields, date: meta.date ?? "", problems };
}

let failed = 0;
const parsed = files.map((f) => parse(f));
for (const p of parsed.filter((p) => p.problems.length)) {
  failed++;
  console.log(`invalid  ${p.fields.slug}\n  - ${p.problems.join("\n  - ")}`);
}
if (check) {
  console.log(`${parsed.length - failed} of ${parsed.length} files ready`);
  process.exit(failed ? 1 : 0);
}

const pool = getPool();
if (!pool) {
  console.error("import-posts: set DATABASE_URL to the blog's database.");
  process.exit(1);
}
for (const p of parsed.filter((p) => !p.problems.length)) {
  const { rows } = await pool.query("select 1 from blog_posts where slug = $1", [p.fields.slug]);
  if (rows.length) {
    console.log(`skipped  ${p.fields.slug}  (already in the blog)`);
    continue;
  }
  const made = await createPost(p.fields.headline);
  const saved = made.ok ? await savePost(made.post.id, p.fields) : made;
  if (!saved.ok) {
    failed++;
    console.log(`failed   ${p.fields.slug}  (${saved.problems.map((x) => x.message).join("; ")})`);
    continue;
  }
  const at = new Date(`${p.date}T09:00:00+05:30`);
  if (schedule && at.getTime() > Date.now()) {
    const done = await publishPost(saved.post.id, at);
    console.log(done.ok ? `scheduled ${p.fields.slug}  (${p.date})` : `draft    ${p.fields.slug}  (not scheduled: ${done.problems[0]?.message})`);
  } else {
    console.log(`draft    ${p.fields.slug}${schedule ? "  (its date has passed: schedule it in the admin)" : ""}`);
  }
}
await pool.end();
process.exit(failed ? 1 : 0);
