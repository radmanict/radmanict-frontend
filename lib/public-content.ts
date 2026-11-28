export type PublicMenuLink = { type: "link"; label: string; href: string };
export type PublicMenuCategory = { type: "category"; label: string; href: string; children: PublicMenuLink[] };
export type PublicMenuItem = PublicMenuLink | PublicMenuCategory;

export type PublicSiteContent = {
  header: {
    brand_name: string;
    brand_subtitle: string;
    logo: string;
    menu: PublicMenuItem[];
  };
  hero: {
    eyebrow: string;
    title_line1: string;
    title_highlight: string;
    description: string;
    primary_label: string;
    primary_href: string;
    secondary_label: string;
    secondary_href: string;
    feature_cards: { icon: string; title: string; description: string; href: string; enabled: boolean; font_family?: "IRANSans" | "IRANYekan" | "Tahoma" | "Arial" }[];
    callout_cards: { icon: string; title: string; description: string; href: string; enabled: boolean; font_family?: "IRANSans" | "IRANYekan" | "Tahoma" | "Arial" }[];
  };
};

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");

export async function fetchPublicSiteContent(): Promise<PublicSiteContent | null> {
  try {
    const response = await fetch(API_URL + "/api/v1/site-content", { cache: "no-store" });
    if (!response.ok) return null;
    const payload = await response.json();
    return payload.data as PublicSiteContent;
  } catch {
    return null;
  }
}
