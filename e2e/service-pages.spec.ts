import { test, expect } from "@playwright/test";

const services = [
  { slug: "network-infrastructure", title: "زیرساختی که سازمان روی آن با اطمینان حرکت می‌کند" },
  { slug: "security-surveillance", title: "نظارت هوشمند؛ از ثبت تصویر تا آگاهی عملیاتی" },
  { slug: "software-web-development", title: "نرم‌افزاری متناسب با منطق واقعی کسب‌وکار شما" },
  { slug: "artificial-intelligence-data", title: "از داده‌های پراکنده تا تصمیم‌های هوشمندانه" },
  { slug: "servers-datacenter", title: "زیرساخت پردازشی مطمئن برای سرویس‌های حیاتی" },
  { slug: "enterprise-it-consulting", title: "تصمیم‌های فناورانه، هم‌راستا با اهداف سازمان" },
  { slug: "it-support-maintenance", title: "فناوری پایدار، با پشتیبانی منظم و پیشگیرانه" },
];

test("all seven service detail pages render their dedicated content and sections", async ({ page }) => {
  for (const service of services) {
    await page.goto("/services/" + service.slug);
    await expect(page.getByRole("heading", { level: 1, name: service.title })).toBeVisible();
    await expect(page.getByRole("heading", { name: "دامنه تخصصی خدمات" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "مسیر همکاری با رادمان" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "خروجی‌های قابل تحویل" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "پرسش‌های متداول" })).toBeVisible();
    await expect(page.getByRole("link", { name: /درخواست جلسه تخصصی/ })).toBeVisible();
  }
});
