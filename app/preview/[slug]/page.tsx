import SiteHeader from "@/components/site-header";
import PublicFooter from "@/components/public-footer";
import AdminCmsPreview from "@/components/admin-cms-preview";
export default async function MainPagePreview({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params;
 return <><SiteHeader/><AdminCmsPreview slug={slug} site="main"/><PublicFooter site="main"/></>;
}
