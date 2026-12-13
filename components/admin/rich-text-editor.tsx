"use client";

import dynamic from "next/dynamic";

const RichTextEditorClient = dynamic(() => import("./rich-text-editor-client"), {
  ssr: false,
  loading: () => <div className="radman-editor-loading">در حال آماده‌سازی ویرایشگر حرفه‌ای…</div>,
});

export default function RichTextEditor(props: {
  value: string;
  onChange: (value: string) => void;
  minHeight?: number;
  placeholder?: string;
}) {
  return <RichTextEditorClient {...props} />;
}
