"use client";

import type { ReactNode } from "react";

type IconName = "arrow-right" | "arrow-left" | "save" | "check" | "file" | "layers" | "search" | "settings" | "globe" | "sparkles" | "x";

const paths: Record<IconName, ReactNode> = {
  "arrow-right": <><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></>,
  "arrow-left": <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
  save: <><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8M7 3v5h8"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h8"/></>,
  layers: <><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z"/></>,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>,
  sparkles: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14ZM5 3l.7 1.3L7 5l-1.3.7L5 7l-.7-1.3L3 5l1.3-.7L5 3Z"/></>,
  x: <><path d="m18 6-12 12M6 6l12 12"/></>,
};

export function AdminIcon({ name, className = "h-4 w-4" }: { name: IconName; className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">{paths[name]}</svg>;
}

export function EditorAction({ children, variant = "secondary", disabled, type = "button", onClick }: {
  children: ReactNode; variant?: "primary" | "secondary" | "success" | "ghost"; disabled?: boolean;
  type?: "button" | "submit"; onClick?: () => void;
}) {
  const styles = {
    primary: "border border-[#E8CD79]/30 bg-gradient-to-l from-[#E8CD79] to-[#C9A84C] text-[#111B27] shadow-[0_8px_24px_rgba(212,175,55,.16)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(212,175,55,.22)]",
    secondary: "border border-white/10 bg-white/[.04] text-slate-300 hover:border-white/20 hover:bg-white/[.08] hover:text-white",
    success: "border border-emerald-300/20 bg-emerald-400/10 text-emerald-200 hover:bg-emerald-400/15",
    ghost: "border border-transparent text-slate-400 hover:bg-white/[.06] hover:text-white",
  };
  return <button type={type} onClick={onClick} disabled={disabled} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]}`}>{children}</button>;
}

export function EditorField({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return <label className="block space-y-2.5"><span className="flex items-center justify-between gap-3 text-xs font-bold text-slate-300">{label}{hint && <span className="text-[10px] font-normal text-slate-500">{hint}</span>}</span>{children}</label>;
}
