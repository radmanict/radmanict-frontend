import test from "node:test";
import assert from "node:assert/strict";
import { cmsPreviewPath, createCmsBlock, moveCmsBlock, normalizeCmsSlug, validateCmsPageForPreview } from "../lib/cms-page-studio.ts";

test("normalizes Persian and invalid URL characters into a safe slug", () => {
  assert.equal(normalizeCmsSlug("  About Us!!  "), "about-us");
  assert.equal(normalizeCmsSlug("NETWORK---SERVICES"), "network-services");
});

test("creates blocks with stable defaults and spacer height", () => {
  const hero = createCmsBlock("hero", "Hero", "test-hero");
  assert.deepEqual(hero, { id: "test-hero", type: "hero", enabled: true, data: { title: "Hero", body: "", items: [] } });
  assert.equal(createCmsBlock("spacer", "Space", "space").data.height, "64");
});

test("moves blocks without mutating the source array", () => {
  const source = ["hero", "text", "cta"];
  const moved = moveCmsBlock(source, 0, 2);
  assert.deepEqual(moved, ["text", "cta", "hero"]);
  assert.deepEqual(source, ["hero", "text", "cta"]);
  assert.equal(moveCmsBlock(source, -1, 2), source);
});

test("validates title and URL before preview", () => {
  assert.match(validateCmsPageForPreview({ title: "", slug: "about" }) || "", /عنوان/);
  assert.match(validateCmsPageForPreview({ title: "درباره ما", slug: "" }) || "", /شناسه URL/);
  assert.match(validateCmsPageForPreview({ title: "درباره ما", slug: "bad slug" }) || "", /حروف انگلیسی/);
  assert.equal(validateCmsPageForPreview({ title: "درباره ما", slug: "about-us" }), null);
});

test("routes preview to the correct site section and encodes the slug", () => {
  assert.equal(cmsPreviewPath("main", "about-us"), "/preview/about-us");
  assert.equal(cmsPreviewPath("blog", "about-us"), "/blog/preview/about-us");
  assert.equal(cmsPreviewPath("academy", "a b"), "/academy/preview/a%20b");
  assert.equal(cmsPreviewPath("main", "about-us", "fa"), "/fa/preview/about-us");
  assert.equal(cmsPreviewPath("blog", "about-us", "en-US"), "/en-US/blog/preview/about-us");
});
