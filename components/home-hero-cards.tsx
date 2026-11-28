"use client";

import { useEffect, useState } from "react";
import { fetchPublicSiteContent } from "@/lib/public-content";

type Card = { icon: string; title: string; description: string; href: string; enabled: boolean; font_family?: "IRANSans" | "IRANYekan" | "Tahoma" | "Arial" };
const featureFallback: Card[] = [
  { icon: "⌘", title: "طراحی وب", description: "تجربه دیجیتال", href: "/services", enabled: true },
  { icon: "◉", title: "علم داده", description: "تحلیل هوشمند", href: "/services", enabled: true },
  { icon: "⌁", title: "آموزش", description: "یادگیری کاربردی", href: "/services", enabled: true },
  { icon: "↗", title: "زیرساخت IT", description: "شبکه و امنیت", href: "/services", enabled: true },
];
const calloutFallback: Card[] = [
  { icon: "⌘", title: "WEB & SOFTWARE", description: "طراحی وب و توسعه نرم‌افزار", href: "/services", enabled: true },
  { icon: "◈", title: "NETWORK & SECURITY", description: "شبکه، زیرساخت و امنیت", href: "/services", enabled: true },
  { icon: "⌁", title: "DATA SCIENCE", description: "علم داده و هوشمندسازی", href: "/services", enabled: true },
  { icon: "✧", title: "ACADEMY", description: "آموزش و توسعه مهارت", href: "/services", enabled: true },
];

export default function HomeHeroCards({ variant }: { variant: "features" | "callouts" }) {
  const [featureCards, setFeatureCards] = useState(featureFallback);
  const [calloutCards, setCalloutCards] = useState(calloutFallback);

  useEffect(() => {
    let active = true;
    fetchPublicSiteContent().then((data) => {
      if (!active || !data?.hero) return;
      if (data.hero.feature_cards?.length) setFeatureCards(data.hero.feature_cards);
      if (data.hero.callout_cards?.length) setCalloutCards(data.hero.callout_cards);
    });
    return () => { active = false; };
  }, []);

  const positions = ["radman-callout-one", "radman-callout-two", "radman-callout-three", "radman-callout-four"];

  if (variant === "features") return <div className="radman-feature-grid mt-8 grid max-w-[540px] grid-cols-2 gap-3 sm:grid-cols-4">
      {featureCards.filter((card) => card.enabled).map((card, index) => (
        <a href={card.href} key={index} className="radman-feature-card" style={{ fontFamily: card.font_family || "IRANSans" }}>
          <span className="radman-feature-icon" aria-hidden="true">{card.icon}</span>
          <strong>{card.title}</strong><small>{card.description}</small>
        </a>
      ))}
    </div>;

  return <div className="radman-hero-callouts">
    {calloutCards.map((card, index) => card.enabled ? (
      <a href={card.href} key={index} className={`radman-callout-card ${positions[index] || "radman-callout-extra"}`} style={{ fontFamily: card.font_family || "IRANSans" }}>
        <span className="radman-callout-icon" aria-hidden="true">{card.icon}</span>
        <span className="radman-callout-copy"><b>{card.title}</b><small>{card.description}</small></span>
      </a>
    ) : null)}
  </div>;
}
