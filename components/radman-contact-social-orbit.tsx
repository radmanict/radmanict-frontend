"use client";

import { useEffect, useState } from "react";

const socialLinks = [
  { id: "phone", label: "Phone", labelFa: "تماس تلفنی", detail: "+00 000 000 0000", href: "tel:0000000000", icon: <><path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M10 17h4"/></> },
  { id: "telegram", label: "Telegram", labelFa: "تلگرام", detail: "@radmanict", href: "https://t.me/radmanict_placeholder", icon: <path d="m21 4-3.2 16-6.1-4.6-3.1 3 .6-5.7L18 6.2 7.3 12.8 3 11.2 21 4Z"/> },
  { id: "instagram", label: "Instagram", labelFa: "اینستاگرام", detail: "@radmanict.ir", href: "https://instagram.com/radmanict.ir", icon: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none"/></> },
  { id: "channel", label: "Telegram channel", labelFa: "کانال تلگرام", detail: "Radman Channel", href: "https://t.me/radman_channel_placeholder", icon: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5Z"/><path d="M8 8h8M8 12h8M8 16h5"/></> },
  { id: "group", label: "Telegram group", labelFa: "گروه تلگرام", detail: "Radman Community", href: "https://t.me/radman_group_placeholder", icon: <><circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 4.8"/></> },
  { id: "whatsapp", label: "WhatsApp", labelFa: "واتساپ", detail: "+00 000 000 0000", href: "https://wa.me/0000000000", icon: <><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z"/><path d="M9 8.5c.5 2 2 3.5 4 4.5l1.5-1 2 1c-.2 1.5-1.2 2.2-2.5 2.2-3.5-.5-6.5-3.5-7-7C7 7 8 6 9.5 6Z"/></> },
];

export default function RadmanContactSocialOrbit({ english }: { english: boolean }) {
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const intro = document.querySelector<HTMLElement>(".radman-contact-intro");
        if (!intro) return;
        // Switch when the intro has travelled into the upper half of the viewport.
        const introBottom = intro.getBoundingClientRect().bottom;
        setStacked(introBottom <= window.innerHeight * 0.62);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className={"radman-social-stage" + (stacked ? " is-stacked" : "")}>
      <nav className="radman-social-dock" aria-label="Social media and contact links">
        {socialLinks.map((item) => (
          <a key={item.id} className={"radman-social-link radman-contact-card radman-social-" + item.id} href={item.href} target={item.id === "phone" ? undefined : "_blank"} rel={item.id === "phone" ? undefined : "noopener noreferrer"} aria-label={item.label} title={item.label}>
            <span className="radman-social-float-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{item.icon}</svg></span><span className="radman-contact-slot"><span className="radman-contact-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{item.icon}</svg>
            </span></span>
            <span className="radman-contact-copy"><strong>{english ? item.label : item.labelFa}</strong><bdi dir="ltr">{item.detail}</bdi></span>
            <svg className="radman-contact-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
        ))}
      </nav>
      <span className="radman-social-caption">CONNECT WITH RADMAN</span>
    </div>
  );
}
