import { test } from "node:test";
import { existsSync } from "node:fs";
import assert from "node:assert/strict";
import { getCaseStudy, proof, showProof, visibleCases } from "./proof.ts";
import { services } from "./services.ts";
import { products } from "./products.ts";

test("demo proof is hidden in production and shown in development", () => {
  assert.equal(showProof(true, "production"), false);
  assert.equal(showProof(true, "development"), true);
  assert.equal(showProof(true, undefined), true);
});

test("real proof always shows", () => {
  assert.equal(showProof(false, "production"), true);
  assert.equal(showProof(false, "development"), true);
});

test("case studies link to existing services", () => {
  const slugs = new Set(services.map((s) => s.slug));
  for (const c of proof.caseStudies) assert.ok(slugs.has(c.service), c.client);
});

test("every case study has a unique slug and enough to fill its page", () => {
  const slugs = proof.caseStudies.map((c) => c.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const c of proof.caseStudies) {
    assert.match(c.slug, /^[a-z0-9-]+$/, c.client);
    assert.ok(c.title && c.challenge && c.built.length >= 2 && c.results.length >= 1, c.client);
  }
});

test("real case studies fit search results: title at most 60, description 120-160", () => {
  for (const c of visibleCases("production")) {
    const title = c.seoTitle ?? `${c.client}: ${c.title} — Hicaso`;
    assert.ok(title.length <= 60, `${c.slug} title ${title.length}`);
    assert.ok(c.summary.length >= 120 && c.summary.length <= 160, `${c.slug} summary ${c.summary.length}`);
  }
});

test("every case study screen is a JPEG or PNG under public/ with a WebP copy beside it", () => {
  for (const c of proof.caseStudies) for (const s of c.screens ?? []) {
    assert.match(s.src, /\.(jpg|png)$/, s.src);
    assert.ok(existsSync(`public${s.src}`), s.src);
    assert.ok(existsSync(`public${s.src.replace(/\.(jpg|png)$/, ".webp")}`), `${s.src} has no .webp`);
    assert.ok(s.alt.length > 10, s.src);
  }
});

test("an own-product case study names a product in products.ts and links to its page here", () => {
  const own = proof.caseStudies.filter((c) => c.own);
  assert.deepEqual(own.map((c) => c.client).sort(), products.map((p) => p.name).sort());
  for (const c of own) {
    const p = products.find((x) => x.name === c.client)!;
    assert.ok(!c.sample, c.slug);
    assert.ok(c.links?.some((l) => l.href === p.url), `${c.slug}: ${p.url}`);
    assert.ok(c.links?.some((l) => l.href === `/products/${p.slug}`), c.slug);
  }
});

test("case study links are https or site paths", () => {
  for (const c of proof.caseStudies) for (const l of c.links ?? []) assert.match(l.href, /^(https:\/\/|\/)/, l.href);
});

test("getCaseStudy finds a case by slug and nothing for an unknown one", () => {
  const first = proof.caseStudies[0];
  assert.equal(getCaseStudy(first.slug)?.client, first.client);
  assert.equal(getCaseStudy("no-such-case"), undefined);
});

test("production shows only real case studies; development adds the samples", () => {
  const prod = visibleCases("production");
  assert.ok(prod.length >= 1 && prod.every((c) => !c.sample));
  assert.ok(prod.some((c) => c.slug === "prephacker-nursing-exam-prep-app"));
  assert.equal(visibleCases("development").length, proof.caseStudies.length);
});
