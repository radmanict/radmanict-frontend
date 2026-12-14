import AcademyPublicCourseList from "@/components/academy-public-course-list";

export const instant = false;
export default async function AcademyCoursesPage({searchParams}:{searchParams:Promise<{category?:string}>}){const {category}=await searchParams;return <AcademyPublicCourseList category={category}/>;}