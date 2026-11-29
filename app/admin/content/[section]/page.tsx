import ContentManagementPage from "../page";

export default async function ContentSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (section !== "header" && section !== "menu" && section !== "hero" && section !== "trash") return <div className="rounded-2xl border border-white/10 bg-[#101E2E] p-8 text-center text-white">بخش موردنظر پیدا نشد.</div>;
  return <ContentManagementPage section={section} />;
}
