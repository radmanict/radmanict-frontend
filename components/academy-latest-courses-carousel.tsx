"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import AcademyCourseActions from "@/components/academy-course-actions";

export type AcademyHomeCourse = {
  locale?: "fa" | "en"; slug: string; title: string; category: string; categorySlug?: string; categoryIcon?: string; teacher: string; instructorSlug?: string; instructorAvatar?: string; level: string;
  lessons: string; duration: string; price: string; oldPrice: string; rating: string;
  students: string; badge: string; production: string; productionKey: string;
  access: string; accessKey: string; image: string; imageUrl?: string; initials: string; avatar: string;
};

export function AcademyHomeCourseCard({ course, index, duplicate = false }: { course: AcademyHomeCourse; index: number; duplicate?: boolean }) {
  const en = course.locale === "en";
  return (
    <article className="academy-latest-card group" aria-hidden={duplicate || undefined}>
      <Link href={`/academy/course/${course.slug}`} aria-label={en ? `View course ${course.title}` : `مشاهده دوره ${course.title}`} className={`academy-latest-cover cover-${course.image}`} tabIndex={duplicate ? -1 : undefined}>
        {course.imageUrl && <img src={course.imageUrl} alt={course.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover"/>}<span className="academy-latest-cover-shade"/><span className="academy-latest-index">0{index+1} <i/> RADMAN ACADEMY</span>
        <span className="academy-latest-badge">{course.badge}</span><span className="academy-latest-word">{course.initials}</span>
        <span className={`academy-latest-production production-${course.productionKey}`}><i/> {course.production}</span>
        {(course.accessKey === "free" || course.accessKey === "premium") && <span className={`academy-latest-access access-${course.accessKey}`}>{course.access}</span>}<span className="academy-latest-open">↗</span>
      </Link>
      <div className="academy-latest-body">
        <div className="academy-latest-meta"><Link href={course.categorySlug ? `/academy/categories/${course.categorySlug}` : "/academy/categories"} className="academy-latest-category"><i aria-hidden="true">{course.categoryIcon || "◈"}</i>{course.category}</Link><span className="academy-latest-rating">★ <b>{course.rating}</b><small>({course.students})</small></span></div>
        <Link href={`/academy/course/${course.slug}`} className="academy-latest-title-link" tabIndex={duplicate ? -1 : undefined}><h3>{course.title}</h3></Link>
        <div className="academy-latest-teacher"><Link href={course.instructorSlug ? `/academy/instructors/${course.instructorSlug}` : "/academy/instructors"} className="academy-latest-teacher-link"><span className="academy-latest-avatar">{course.instructorAvatar ? <img src={course.instructorAvatar} alt="" loading="lazy"/> : course.avatar}</span><span>{course.teacher}</span></Link><span className="academy-latest-level">{course.level}</span></div>
        <div className="academy-latest-facts"><span><i>▤</i>{course.lessons}</span><span><i>◷</i>{course.duration}</span><AcademyCourseActions courseId={course.slug} initialLikes={Number(course.students.replace(/\D/g, "")) % 100 + 38} compact locale={course.locale || "fa"} /></div>
        <div className="academy-latest-footer"><div className="academy-latest-price">{course.oldPrice && <del>{course.oldPrice} {en ? "Toman" : "تومان"}</del>}<strong>{course.accessKey === "free" ? (en ? "Free" : "رایگان") : <>{course.price}<small>{en ? "Toman" : "تومان"}</small></>}</strong></div><Link href={`/academy/course/${course.slug}`} className="academy-latest-cta" tabIndex={duplicate ? -1 : undefined}>{en ? "View course" : "مشاهده دوره"} <span>←</span></Link></div>
      </div>
    </article>
  );
}

export default function AcademyLatestCoursesCarousel({ courses }: { courses: AcademyHomeCourse[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, moved: false, pointerId: -1, x: 0, scrollLeft: 0 });
  const [dragging, setDragging] = useState(false);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    /* Buttons and links inside a course card must keep their own pointer/click lifecycle. */
    if ((event.target as HTMLElement).closest("a,button,input,textarea,select,[role='button']")) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    dragRef.current = { active: true, moved: false, pointerId: event.pointerId, x: event.clientX, scrollLeft: viewport.scrollLeft };
    setDragging(true);
    viewport.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const viewport = viewportRef.current;
    if (!drag.active || !viewport || drag.pointerId !== event.pointerId) return;
    if (Math.abs(event.clientX - drag.x) > 5) drag.moved = true;
    viewport.scrollLeft = drag.scrollLeft - (event.clientX - drag.x);
  };
  const stopDragging = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current.pointerId !== event.pointerId) return;
    dragRef.current.active = false;
    setDragging(false);
    if (viewportRef.current?.hasPointerCapture(event.pointerId)) viewportRef.current.releasePointerCapture(event.pointerId);
  };

  return (
    <div ref={viewportRef} className={`academy-latest-viewport mt-10${dragging ? " is-dragging" : ""}`}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={stopDragging}
      onPointerCancel={stopDragging}
      onClickCapture={event => { if (dragRef.current.moved) { event.preventDefault(); event.stopPropagation(); dragRef.current.moved = false; } }}
      onLostPointerCapture={() => { dragRef.current.active = false; setDragging(false); }}
      role="region" aria-label={courses[0]?.locale === "en" ? "Latest courses carousel" : "اسلایدر آخرین دوره‌های آموزشی"} tabIndex={0}>
      <div className="academy-latest-track">
        {courses.map((course, index) => <AcademyHomeCourseCard key={course.slug} course={course} index={index}/>)}
        {courses.map((course, index) => <AcademyHomeCourseCard key={`duplicate-${course.slug}`} course={course} index={index} duplicate/>)}
      </div>
    </div>
  );
}
