import test from "node:test";
import assert from "node:assert/strict";
import { createAdminPage, updateAdminPage } from "../lib/admin-api.ts";

const originalFetch = globalThis.fetch;
const originalDocument = Object.getOwnPropertyDescriptor(globalThis, "document");
const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window");

function setupFetch(handler: (url: string, init?: RequestInit) => Response | Promise<Response>) {
  Object.defineProperty(globalThis, "document", { configurable: true, value: { cookie: "XSRF-TOKEN=csrf%2Btoken" } });
  Object.defineProperty(globalThis, "window", { configurable: true, value: { setTimeout, clearTimeout } });
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => handler(String(input), init)) as typeof fetch;
}

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalDocument) Object.defineProperty(globalThis, "document", originalDocument);
  else Reflect.deleteProperty(globalThis, "document");
  if (originalWindow) Object.defineProperty(globalThis, "window", originalWindow);
  else Reflect.deleteProperty(globalThis, "window");
});

test("createAdminPage obtains CSRF then persists the complete page payload", async () => {
  const calls: Array<{ url: string; init?: RequestInit }> = [];
  setupFetch((url, init) => {
    calls.push({ url, init });
    if (url.endsWith("/sanctum/csrf-cookie")) return new Response(null, { status: 204 });
    return Response.json({ message: "created", data: { slug: "about-us", title: "درباره ما", blocks: [] } }, { status: 201 });
  });

  const page = { slug: "about-us", site: "main" as const, title: "درباره ما", status: "draft" as const, blocks: [] };
  const result = await createAdminPage(page);

  assert.equal(result.data.slug, "about-us");
  assert.equal(calls.length, 2);
  assert.match(calls[0].url, /sanctum\/csrf-cookie$/);
  assert.equal(calls[0].init?.credentials, "include");
  assert.equal(calls[1].init?.method, "POST");
  assert.equal(calls[1].init?.credentials, "include");
  assert.equal((calls[1].init?.headers as Record<string, string>)["X-XSRF-TOKEN"], "csrf+token");
  assert.deepEqual(JSON.parse(String(calls[1].init?.body)), page);
});

test("updateAdminPage reports the backend validation error instead of silently failing", async () => {
  setupFetch((url) => {
    if (url.endsWith("/sanctum/csrf-cookie")) return new Response(null, { status: 204 });
    return Response.json({ message: "شناسه URL تکراری است." }, { status: 422 });
  });

  await assert.rejects(
    () => updateAdminPage("old-slug", { slug: "new-slug", title: "صفحه جدید" }),
    /HTTP 422.*شناسه URL تکراری است/,
  );
});

test("updateAdminPage sends PUT to the original page slug and preserves edited blocks", async () => {
  let saved: { url: string; init?: RequestInit } | undefined;
  setupFetch((url, init) => {
    if (url.endsWith("/sanctum/csrf-cookie")) return new Response(null, { status: 204 });
    saved = { url, init };
    return Response.json({ message: "saved", data: { slug: "about-us", title: "عنوان تازه", blocks: [{ id: "hero-1", type: "hero", enabled: true, data: { title: "تازه" } }] } });
  });

  const blocks = [{ id: "hero-1", type: "hero" as const, enabled: true, data: { title: "تازه" } }];
  const result = await updateAdminPage("about-us", { title: "عنوان تازه", blocks });

  assert.equal(result.data.title, "عنوان تازه");
  assert.match(saved?.url || "", /\/api\/v1\/admin\/pages\/about-us$/);
  assert.equal(saved?.init?.method, "PUT");
  assert.deepEqual(JSON.parse(String(saved?.init?.body)).blocks, blocks);
});

test("createAdminPage gives a clear error when the CSRF cookie cannot be read", async () => {
  Object.defineProperty(globalThis, "document", { configurable: true, value: { cookie: "" } });
  Object.defineProperty(globalThis, "window", { configurable: true, value: { setTimeout, clearTimeout } });
  globalThis.fetch = (async () => new Response(null, { status: 204 })) as typeof fetch;

  await assert.rejects(
    () => createAdminPage({ slug: "about-us", title: "درباره ما" }),
    /توکن امنیتی مرورگر دریافت نشد/,
  );
});
