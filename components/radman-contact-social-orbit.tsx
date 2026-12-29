"use client";

import { useEffect, useState } from "react";

const socialLinks = [
  { id: "instagram", label: "Instagram", href: "https://instagram.com/radmanict.ir", icon: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none"/></> },
  { id: "telegram", label: "Telegram", href: "https://t.me/radmanict_placeholder", icon: <path d="m21 4-3.2 16-6.1-4.6-3.1 3 .6-5.7L18 6.2 7.3 12.8 3 11.2 21 4Z"/> },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/radmanict-placeholder", icon: <><path d="M5 9v10M5 5v.1M10 19v-6a4 4 0 0 1 8 0v6M10 10v9"/></> },
  { id: "whatsapp", label: "WhatsApp", href: "https://wa.me/0000000000", icon: <><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z"/><path d="M9 8.5c.5 2 2 3.5 4 4.5l1.5-1 2 1c-.2 1.5-1.2 2.2-2.5 2.2-3.5-.5-6.5-3.5-7-7C7 7 8 6 9.5 6Z"/></> },
];

export default function RadmanContactSocialOrbit() {
  const [stacked, setStacked] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const section = document.getElementById("contact");
        if (!section) return;
        const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.58 - section.getBoundingClientRect().top) / 230));
        setStacked(progress >= 0.38);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return (
    <div className={"radman-social-stage" + (stacked ? " is-stacked" : "")}>
      <div className="radman-social-orbit" aria-hidden="true" />
      <nav className="radman-social-dock" aria-label="Social media">
        {socialLinks.map((item) => (
          <a key={item.id} className={"radman-social-link radman-social-" + item.id} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label} title={item.label}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{item.icon}</svg>
          </a>
        ))}
      </nav>
      <span className="radman-social-caption">FOLLOW RADMAN</span>
    </div>
  );
}
