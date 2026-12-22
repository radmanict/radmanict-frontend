"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const defaultInstructors = [
  { slug:"sara-ahmadi", name:"سارا احمدی", role:"AI & DATA", field:"مدرس هوش مصنوعی و علم داده", tags:["یادگیری ماشین","تحلیل داده"], image:"https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=720&q=88", alt:"تصویر نمونه مدرس سارا احمدی" },
  { slug:"mehrdad-karimi", name:"مهرداد کریمی", role:"SOFTWARE DEVELOPMENT", field:"مدرس برنامه‌نویسی و توسعه نرم‌افزار", tags:["Laravel","طراحی API"], image:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=720&q=88", alt:"تصویر نمونه مدرس مهرداد کریمی" },
  { slug:"nima-rahimi", name:"نیما رحیمی", role:"NETWORK & INFRASTRUCTURE", field:"مدرس شبکه و زیرساخت سازمانی", tags:["مهندسی شبکه","امنیت"], image:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=720&q=88", alt:"تصویر نمونه مدرس نیما رحیمی" },
  { slug:"ali-khakpour", name:"علی خاکپور", role:"AI · TECHNOLOGY · SOFTWARE", field:"مدرس یادگیری ماشین و توسعه نرم‌افزار", tags:["یادگیری ماشین","علم داده","توسعه وب"], image:"/images/ali-author.jpg?v=5da4f10", alt:"پرتره علی خاکپور" },
];

type Instructor = {slug:string;name:string;role:string;field:string;tags:string[];image:string;alt:string};

function InstructorCard({ teacher, duplicate = false, en = false, index = 0 }: { teacher: Instructor; duplicate?: boolean; en?: boolean; index?: number }) {
  return (
    <article className="academy-instructor-card" aria-hidden={duplicate || undefined}>
      <Link href={`/academy/instructors/${teacher.slug}`} className="academy-instructor-photo" tabIndex={duplicate ? -1 : undefined} aria-label={en ? `Profile of ${teacher.name}` : `رزومه ${teacher.name}`}>
        <img src={teacher.image} alt={teacher.alt} loading="lazy" draggable={false}/>
        <span className="academy-instructor-photo-shade"/>
        <span className="academy-instructor-photo-index">RADMAN FACULTY · 0{(index%9)+1}</span>
        <span className="academy-instructor-photo-open" aria-hidden="true">↗</span>
      </Link>
      <div className="academy-instructor-info">
        <span className="academy-instructor-role">{teacher.role}</span>
        <h3>{teacher.name}</h3>
        <p>{teacher.field}</p>
        <div className="academy-instructor-tags">{(teacher.tags||[]).slice(0,3).map(tag=><span key={tag}>{tag}</span>)}</div>
        <Link href={`/academy/instructors/${teacher.slug}`} className="academy-instructor-profile" tabIndex={duplicate ? -1 : undefined}>
          <strong className="academy-instructor-profile-label">{en ? "View instructor profile" : "مشاهده پروفایل مدرس"}</strong><span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}

export default function AcademyInstructorsCarousel({ teachers = defaultInstructors, locale = "fa" }: { teachers?: Instructor[]; locale?: "fa" | "en" }) {
  const en = locale === "en";
  const englishNames: Record<string,string> = { "sara-ahmadi": "Sara Ahmadi", "mehrdad-karimi": "Mehrdad Karimi", "nima-rahimi": "Nima Rahimi", "ali-khakpour": "Ali Khakpour" };
  const englishFields: Record<string, string> = { "sara-ahmadi": "Artificial Intelligence & Data Science", "mehrdad-karimi": "Software Development", "nima-rahimi": "Enterprise Networking & Infrastructure", "ali-khakpour": "Machine Learning & Software Development" };
  const hasPersian = (value: string) => [...value].some((char) => { const code = char.charCodeAt(0); return code >= 0x0600 && code <= 0x06ff; });
  const persianRoles: Record<string,string> = { "sara-ahmadi": "هوش مصنوعی و داده", "mehrdad-karimi": "توسعه نرم‌افزار", "nima-rahimi": "شبکه و زیرساخت", "ali-khakpour": "یادگیری ماشین و فناوری" };
  const localizedTeachers = teachers.map((teacher) => en ? ({ ...teacher, name: hasPersian(teacher.name) ? (englishNames[teacher.slug] || "Radman Instructor") : teacher.name, alt: hasPersian(teacher.alt) ? "Instructor portrait" : teacher.alt, role: hasPersian(teacher.role) ? "RADMAN ACADEMY INSTRUCTOR" : teacher.role, field: hasPersian(teacher.field) ? (englishFields[teacher.slug] || "Professional Instructor") : teacher.field, tags: teacher.tags.filter((tag) => !hasPersian(tag)) }) : ({ ...teacher, name: /[A-Za-z]{3}/.test(teacher.name) ? "مدرس رادمان" : teacher.name, alt: /[A-Za-z]{3}/.test(teacher.alt) ? "تصویر مدرس رادمان" : teacher.alt, role: /[A-Za-z]{3}/.test(teacher.role) ? (persianRoles[teacher.slug] || "مدرس آکادمی رادمان") : teacher.role, field: /[A-Za-z]{3}/.test(teacher.field) ? "مدرس آکادمی رادمان" : teacher.field, tags: teacher.tags.filter((tag) => !/[A-Za-z]{3}/.test(tag) || ["Laravel","PHP","Python"].includes(tag)) }));
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active:false, moved:false, pointerId:-1, x:0, scrollLeft:0 });
  const [dragging,setDragging] = useState(false);
  const pausedRef = useRef(false);
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || localizedTeachers.length < 2) return;
    const timer = window.setInterval(() => {
      if (pausedRef.current || dragRef.current.active) return;
      const loopWidth = viewport.scrollWidth / 2;
      if (loopWidth > 0 && Math.abs(viewport.scrollLeft) >= loopWidth - 2) viewport.scrollLeft = 0;
      else viewport.scrollLeft -= 0.55;
    }, 16);
    return () => window.clearInterval(timer);
  }, [localizedTeachers.length]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if ((event.target as HTMLElement).closest("button,input,textarea,select,[role='button']")) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    dragRef.current = { active:true, moved:false, pointerId:event.pointerId, x:event.clientX, scrollLeft:viewport.scrollLeft };
    pausedRef.current = true;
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
    window.setTimeout(() => { pausedRef.current = false; }, 900);
    if (viewportRef.current?.hasPointerCapture(event.pointerId)) viewportRef.current.releasePointerCapture(event.pointerId);
  };

  return (
    <div ref={viewportRef} className={`academy-instructors-viewport${dragging ? " is-dragging" : ""}`}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={stopDragging}
      onPointerCancel={stopDragging} onMouseEnter={()=>{pausedRef.current=true;}} onMouseLeave={()=>{if(!dragRef.current.active)pausedRef.current=false;}} onFocusCapture={()=>{pausedRef.current=true;}} onBlurCapture={()=>{pausedRef.current=false;}} onClickCapture={event=>{if(dragRef.current.moved){event.preventDefault();event.stopPropagation();dragRef.current.moved=false;}}} onLostPointerCapture={()=>{dragRef.current.active=false;setDragging(false);}}
      role="region" aria-label={en ? "Radman Academy instructors carousel" : "اسلایدر اساتید رادمان"} tabIndex={0}>
      <div className="academy-instructors-track">
        {[...localizedTeachers,...localizedTeachers].map((teacher,index)=><InstructorCard key={teacher.slug + "-" + index} teacher={teacher} duplicate={index>=localizedTeachers.length} en={en} index={index%localizedTeachers.length}/>)}
      </div>
    </div>
  );
}
