import { Suspense } from "react";
import AdminShell from "@/components/admin-shell";
import "ckeditor5/ckeditor5.css";
import "./admin-ui.css";

function AdminShellFallback() {
  return (
    <div dir="rtl" data-admin-ui className="grid min-h-screen place-items-center bg-[#0B1220] text-slate-200">
      <div className="text-center">
        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-[#D4AF37]/25 border-t-[#D4AF37]" />
        <p className="text-sm text-slate-400">در حال بارگذاری پنل مدیریت...</p>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<AdminShellFallback />}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
