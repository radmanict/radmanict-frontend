import test from "node:test";
import assert from "node:assert/strict";
import { filterAcademyCourses } from "../lib/academy-catalog.ts";
import { resolveAcademyMediaUrl } from "../lib/academy-media.ts";

const courses = [
 {id:1,title:"Laravel پایه",slug:"laravel",price:"1,200,000",access_type:"purchase",type:"video",level:"مقدماتی",production_status:"completed",category:{slug:"programming",name:"برنامه‌نویسی"},instructor:{name:"علی"},published_at:"2026-12-01T10:00:00Z"},
 {id:2,title:"کلاس شبکه",slug:"network",price:0,access_type:"free",type:"online",level:"پیشرفته",production_status:"recording",category:{slug:"network",name:"شبکه"},instructor:{name:"مینا"},published_at:"2026-12-02T10:00:00Z"},
 {id:3,title:"دوره ویژه داده",slug:"data",price:500000,access_type:"premium",type:"video",level:"متوسط",production_status:"preregistration",category:{slug:"data",name:"داده"},instructor:{name:"رضا"},published_at:"2026-12-03T10:00:00Z"}
];
const base={query:"",category:"all",price:"all",level:"all",format:"all",status:"all",sort:"newest"};

test("catalog shows all courses and sorts newest first",()=>assert.deepEqual(filterAcademyCourses(courses,base,"fa").map(x=>x.id),[3,2,1]));
test("catalog filters by category and free access",()=>assert.deepEqual(filterAcademyCourses(courses,{...base,category:"network",price:"free"},"fa").map(x=>x.id),[2]));
test("catalog filters online format and production status",()=>assert.deepEqual(filterAcademyCourses(courses,{...base,format:"online",status:"recording"},"fa").map(x=>x.id),[2]));
test("catalog parses formatted prices for ascending sort",()=>assert.deepEqual(filterAcademyCourses(courses,{...base,sort:"price-low"},"fa").map(x=>x.id),[2,3,1]));
test("catalog searches instructor and title case-insensitively",()=>assert.deepEqual(filterAcademyCourses(courses,{...base,query:"مینا"},"fa").map(x=>x.id),[2]));
test("media URL rewrites legacy storage paths to the API media endpoint",()=>assert.equal(resolveAcademyMediaUrl("/storage/academy/avatar.webp","http://localhost:8000"),"http://localhost:8000/api/v1/academy-media/academy/avatar.webp"));
test("media URL rewrites absolute legacy localhost uploads to the configured API origin",()=>assert.equal(resolveAcademyMediaUrl("http://localhost/storage/academy/avatar.webp","http://127.0.0.1:8000"),"http://127.0.0.1:8000/api/v1/academy-media/academy/avatar.webp"));
test("media URL preserves absolute CDN URLs",()=>assert.equal(resolveAcademyMediaUrl("https://cdn.example.test/avatar.webp","http://localhost:8000"),"https://cdn.example.test/avatar.webp"));
