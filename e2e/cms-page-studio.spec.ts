import { test, expect, type Page } from "@playwright/test";

const initialPage = {
  id: 41,
  slug: "about-us",
  site: "main",
  title: "درباره رادمان",
  title_en: "",
  excerpt: "",
  excerpt_en: "",
  status: "draft",
  seo_title: "",
  seo_description: "",
  blocks: [
    { id: "hero-1", type: "hero", enabled: true, data: { title: "عنوان اولیه", body: "", items: [], button_label: "بیشتر بدانید" } },
  ],
};

async function mockAdminApi(page: Page) {
  let stored = structuredClone(initialPage);
  const writes: Array<{ method: string; body: Record<string, unknown> }> = [];
  await page.route("http://127.0.0.1:8000/**", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.pathname === "/sanctum/csrf-cookie") {
      await route.fulfill({ status: 204, headers: { "Set-Cookie": "XSRF-TOKEN=e2e-token; Path=/; SameSite=Lax" } });
      return;
    }
    if (url.pathname === "/api/v1/auth/user") {
      await route.fulfill({ json: { data: { user: { id: 1, name: "Radman Admin", email: "admin@example.test", role: "admin", last_login_at: null } } } });
      return;
    }
    if (url.pathname === "/api/v1/admin/pages/upload-media" && request.method() === "POST") {
      await route.fulfill({ json: { data: { url: "http://127.0.0.1:8000/api/v1/media/pages/image/hero-test.png", path: "pages/image/hero-test.png", mime: "image/png", size: 68, name: "hero-test.png" } } });
      return;
    }
    if (url.pathname === "/api/v1/media/pages/image/hero-test.png") {
      await route.fulfill({ contentType: "image/png", body: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/lS8AAAAASUVORK5CYII=", "base64") });
      return;
    }
    if (url.pathname === "/api/v1/admin/pages" && request.method() === "POST") {
      const body = request.postDataJSON() as Record<string, unknown>;
      writes.push({ method: "POST", body });
      stored = { ...stored, ...body, id: 42 };
      await route.fulfill({ status: 201, json: { message: "created", data: stored } });
      return;
    }
    if (url.pathname.startsWith("/api/v1/admin/pages/") && url.pathname !== "/api/v1/admin/pages/upload-media") {
      if (request.method() === "GET") {
        await route.fulfill({ json: { data: stored } });
        return;
      }
      if (request.method() === "PUT") {
        const body = request.postDataJSON() as Record<string, unknown>;
        writes.push({ method: "PUT", body });
        stored = { ...stored, ...body };
        await route.fulfill({ json: { message: "saved", data: stored } });
        return;
      }
    }
    await route.fulfill({ status: 404, json: { message: "Unexpected API request: " + request.method() + " " + url.pathname } });
  });
  return { writes };
}

test("all module buttons add their corresponding block and editor action buttons respond", async ({ page }) => {
  await mockAdminApi(page);
  await page.goto("/admin/pages/about-us");
  await expect(page.getByRole("heading", { name: "ویرایشگر بصری صفحه" })).toBeVisible();

  await page.getByRole("button", { name: "المان‌ها" }).click();
  const addButtons = page.locator(".cms-studio-library button[aria-label^='افزودن المان']");
  const moduleLabels = await addButtons.evaluateAll((buttons) => buttons.map((button) => button.getAttribute("aria-label") || ""));
  const moduleCount = moduleLabels.length;
  expect(moduleCount).toBeGreaterThanOrEqual(20);

  for (const label of moduleLabels) {
    await page.getByRole("button", { name: "المان‌ها" }).click();
    await page.getByRole("button", { name: label }).click();
    await expect(page.getByText(/بخش انتخاب‌شده:/)).toBeVisible();
    await page.getByRole("button", { name: "حذف" }).click();
  }

  await expect(page.getByText("1 سکشن")).toBeVisible();
  await page.getByRole("button", { name: "المان‌ها" }).click();
  await page.getByRole("button", { name: "افزودن المان کارت‌های ویژگی" }).click();
  await page.getByRole("button", { name: "افزودن آیتم جدید" }).click();
  await expect(page.getByText("1 آیتم")).toBeVisible();
  await page.getByRole("button", { name: "حذف آیتم" }).click();
  await expect(page.getByText("0 آیتم")).toBeVisible();

  await expect(page.getByText("2 سکشن")).toBeVisible();

  await page.getByRole("button", { name: "تبلت" }).click();
  await expect(page.getByRole("button", { name: "تبلت" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "موبایل" }).click();
  await expect(page.getByRole("button", { name: "موبایل" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "نمای دسکتاپ" }).click();
  await expect(page.getByRole("button", { name: "نمای دسکتاپ" })).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: "تکثیر" }).click();
  await expect(page.getByText("3 سکشن")).toBeVisible();
  await page.getByRole("button", { name: "↑ انتقال" }).click();
  await page.getByRole("button", { name: "حذف" }).click();
  await expect(page.getByText("2 سکشن")).toBeVisible();
});

test("save persists edited page and preview opens the saved page in a new tab", async ({ page }) => {
  const api = await mockAdminApi(page);
  await page.goto("/admin/pages/about-us");
  await expect(page.getByRole("heading", { name: "ویرایشگر بصری صفحه" })).toBeVisible();

  await page.getByRole("button", { name: "تنظیمات صفحه" }).click();
  await page.getByLabel("عنوان فارسی صفحه").fill("عنوان صفحه ذخیره‌شده");
  await page.getByLabel("عنوان فارسی", { exact: true }).fill("عنوان زنده برای پیش‌نمایش");
  await page.getByRole("button", { name: "ذخیره تغییرات" }).click();

  await expect(page.getByRole("status")).toContainText("تغییرات با موفقیت در سرور ذخیره شد");
  expect(api.writes.some((write) => write.body.title === "عنوان صفحه ذخیره‌شده")).toBeTruthy();

  await page.getByRole("button", { name: "ذخیره و انتشار تغییرات" }).click();
  await expect(page.getByRole("status")).toContainText("تغییرات با موفقیت در سرور ذخیره شد");

  const livePopupPromise = page.waitForEvent("popup");
  await page.getByRole("button", { name: "ذخیره و نمایش زنده" }).click();
  const livePreview = await livePopupPromise;
  await expect(livePreview).toHaveURL(/\/preview\/about-us\?preview=/);
  await expect(livePreview.getByText("عنوان زنده برای پیش‌نمایش")).toBeVisible();

  const popupPromise = page.waitForEvent("popup");
  await page.getByRole("button", { name: "پیش‌نمایش در تب جدید" }).click();
  const preview = await popupPromise;
  await expect(preview).toHaveURL(/\/preview\/about-us\?preview=/);
  await expect(preview.getByText("عنوان زنده برای پیش‌نمایش")).toBeVisible();
  expect(api.writes.length).toBeGreaterThanOrEqual(4);
});


test("new page opens required settings, generates a valid slug, creates via POST and opens saved preview", async ({ page }) => {
  const api = await mockAdminApi(page);
  await page.goto("/admin/pages/new");
  await expect(page.getByRole("heading", { name: "طراحی صفحه جدید" })).toBeVisible();
  await expect(page.getByLabel("عنوان فارسی صفحه")).toBeVisible();
  await page.getByLabel("عنوان فارسی صفحه").fill("درباره رادمان");
  await expect(page.getByLabel("شناسه URL")).toHaveValue(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

  const popupPromise = page.waitForEvent("popup");
  await page.getByRole("button", { name: "پیش‌نمایش در تب جدید" }).click();
  const preview = await popupPromise;
  await expect.poll(() => api.writes.some(write => write.method === "POST" && typeof write.body.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(write.body.slug))).toBeTruthy();
  await expect(preview).toHaveURL(/\/preview\/[a-z0-9-]+\?preview=/);
  await expect(preview.getByRole("heading", { name: "درباره رادمان" })).toBeVisible();
});


test("hero image uploaded in the editor is rendered in canvas and saved preview", async ({ page }) => {
  await mockAdminApi(page);
  await page.goto("/admin/pages/about-us");
  await expect(page.getByRole("heading", { name: "ویرایشگر بصری صفحه" })).toBeVisible();
  await page.locator('[data-cms-block="hero-1"]').click();
  await page.getByRole("button", { name: "محتوا", exact: true }).click();
  await page.locator(".cms-studio-properties input[type=file]").first().setInputFiles({
    name: "hero-test.png",
    mimeType: "image/png",
    buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/lS8AAAAASUVORK5CYII=", "base64"),
  });
  const canvasImage = page.locator(".cms-live-canvas img[data-cms-hero-image]");
  await expect(canvasImage).toHaveAttribute("src", new RegExp("api/v1/media/pages/image/hero-test\\.png"));
  await expect(canvasImage).toBeVisible();
  await expect(canvasImage).toHaveJSProperty("complete", true);
  await page.getByRole("button", { name: "ذخیره تغییرات" }).click();
  await expect(page.getByRole("status")).toContainText("تغییرات با موفقیت در سرور ذخیره شد");
  const popupPromise = page.waitForEvent("popup");
  await page.getByRole("button", { name: "پیش‌نمایش در تب جدید" }).click();
  const preview = await popupPromise;
  const previewImage = preview.locator("img[data-cms-hero-image]");
  await expect(previewImage).toBeVisible();
  await expect(previewImage).toHaveAttribute("src", new RegExp("api/v1/media/pages/image/hero-test\\.png"));
});
