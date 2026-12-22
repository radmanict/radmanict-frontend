import AcademyDirectory from "@/components/academy-directory";
export const instant=false;
export default async function AcademyCoursesPage({searchParams}:{searchParams:Promise<{category?:string}>}){const {category}=await searchParams;return <AcademyDirectory mode="courses" category={category}/>;}
