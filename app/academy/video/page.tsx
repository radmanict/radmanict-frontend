import AcademyPublicCourseList from "@/components/academy-public-course-list";
import { getPublicLocale } from "@/lib/server-locale";

export const instant = false;
export default async function AcademyVideoPage(){const en=(await getPublicLocale())==="en";return <AcademyPublicCourseList type="video" title={en?"Radman Academy video courses":"دوره‌های ویدیویی آکادمی رادمان"} description={en?"Follow structured video courses at your own pace, anytime and from anywhere.":"دوره‌های فصل‌بندی‌شده را با سرعت دلخواه، در هر زمان و از هر مکان دنبال کنید."}/>;}