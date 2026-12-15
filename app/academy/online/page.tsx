import AcademyPublicCourseList from "@/components/academy-public-course-list";
import { getPublicLocale } from "@/lib/server-locale";

export const instant = false;
export default async function AcademyOnlinePage(){const en=(await getPublicLocale())==="en";return <AcademyPublicCourseList type="online" title={en?"Radman Academy live classes":"کلاس‌های آنلاین آکادمی رادمان"} description={en?"Join live classes, interact with instructors and follow a structured learning schedule.":"در کلاس‌های زنده شرکت کنید، با مدرس تعامل داشته باشید و مسیر یادگیری را همراه با برنامه آموزشی پیش ببرید."}/>;}