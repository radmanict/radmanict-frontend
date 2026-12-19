import AdminCmsPreview from "@/components/admin-cms-preview";
export default async function MainPagePreview({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return <AdminCmsPreview slug={slug} site="main"/>;}
