import { test } from "node:test";
import assert from "node:assert/strict";
import { hireRoles, hireTerms, getHireRole, hireLink } from "./hire.ts";
import { getService } from "./services.ts";
import { getTechnology } from "./technologies.ts";
import { INVENTED_PROOF } from "./copyRules.ts";

test("hire roles have unique slugs, a real service and real technology pages", () => {
  const slugs = hireRoles.map((r) => r.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const r of hireRoles) {
    assert.match(r.slug, /^[a-z-]+-developers$/, r.slug);
    assert.ok(getService(r.service), `${r.slug}: ${r.service}`);
    for (const t of r.tech) assert.ok(getTechnology(t), `${r.slug}: ${t}`);
  }
  assert.equal(getHireRole("flutter-developers")?.role, "Flutter developers");
  assert.equal(getHireRole("nope"), undefined);
  assert.deepEqual(hireLink(hireRoles[1]), { href: "/hire/flutter-developers", name: "Hire Flutter developers" });
});

test("hire copy fits search results", () => {
  for (const r of hireRoles) {
    assert.ok(r.seoTitle.startsWith("Hire ") && r.seoTitle.endsWith(" — Hicaso"), r.seoTitle);
    assert.ok(r.seoTitle.length <= 60, `${r.slug} title ${r.seoTitle.length}`);
    assert.ok(r.lead.length >= 120 && r.lead.length <= 160, `${r.slug} lead ${r.lead.length}`);
    assert.ok(r.lead.startsWith(`Hire ${r.role}`), r.slug);
    assert.ok(r.does.length >= 3 && r.does.length <= 4, r.slug);
    assert.equal(r.faqs.length, 2, r.slug);
  }
});

test("we only offer developers the dedicated-team service lists", () => {
  const offered = new Set(getService("dedicated-team")!.stack.flatMap((g) => g.items));
  for (const r of hireRoles) for (const t of r.tech) assert.ok(offered.has(getTechnology(t)!.name), `${r.slug}: ${t}`);
});

test("no invented proof in hire copy", () => {
  assert.doesNotMatch(JSON.stringify([hireRoles, hireTerms]), INVENTED_PROOF);
  // no seniority, vetting or speed-of-hiring claims the owner has not given
  assert.doesNotMatch(JSON.stringify([hireRoles, hireTerms]), /\bsenior\b|\bvetted\b|\btop \d|\bwithin \d+ (hours|days)\b|\bpre-screened\b|\bcertified\b/i);
});
