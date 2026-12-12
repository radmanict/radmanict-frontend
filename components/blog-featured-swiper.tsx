"use client";
import Link from "next/link";
import { Autoplay, A11y, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
type FeaturedArticle={slug:string;title:string;categoryLabel:string;excerpt:string;image:string;imageAlt:string;author:string;date:string;reading:string};
export default function BlogFeaturedSwiper({articles}:{articles:FeaturedArticle[]}){
return <section className="radman-featured-section" aria-labelledby="radman-featured-title" dir="rtl"><div className="radman-featured-shell">
<div className="radman-featured-heading"><div className="radman-featured-heading-copy"><span className="radman-featured-eyebrow"><i/> RADMAN EDITOR&apos;S CHOICE</span><h2 id="radman-featured-title">منتخب <em>رادمان</em></h2><p>خواندنی‌هایی که ارزش مکث کردن و عمیق‌تر دیدن دارند.</p></div>
<div className="radman-featured-controls"><Link href="/blog" className="radman-featured-all">همه مقالات <span>↖</span></Link><button type="button" className="radman-featured-nav radman-featured-prev" aria-label="مقالات قبلی">→</button><button type="button" className="radman-featured-nav radman-featured-next" aria-label="مقالات بعدی">←</button></div></div>
<Swiper className="radman-featured-swiper" modules={[Autoplay,A11y,Navigation,Pagination]} navigation={{prevEl:".radman-featured-prev",nextEl:".radman-featured-next"}} pagination={{clickable:true,el:".radman-featured-pagination"}} autoplay={{delay:5200,disableOnInteraction:false,pauseOnMouseEnter:true}} loop={articles.length>3} speed={750} spaceBetween={20} slidesPerView={1.12} breakpoints={{560:{slidesPerView:2,spaceBetween:12},820:{slidesPerView:3,spaceBetween:14},1180:{slidesPerView:4,spaceBetween:14}}} grabCursor watchOverflow>
{articles.map((article,index)=><SwiperSlide key={article.slug}><article className="radman-featured-card">
<Link href={`/blog?article=${article.slug}`} className="radman-featured-image" aria-label={article.title}><img src={article.image} alt={article.imageAlt} loading="lazy"/><span className="radman-featured-image-shade"/><span className="radman-featured-image-label">RADMAN SELECTED</span><span className="radman-featured-image-arrow">↗</span></Link>
<div className="radman-featured-card-body"><div className="radman-featured-card-meta"><span className="radman-featured-category"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h6l2 2H20v11H4z"/><path d="M4 9h16"/></svg>{article.categoryLabel}</span><span className="radman-featured-reading"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>{article.reading}</span></div><h3><Link href={`/blog?article=${article.slug}`}>{article.title}</Link></h3><p>{article.excerpt}</p>
<div className="radman-featured-card-footer"><Link href="/blog/authors/arastoo-abbasi" className="radman-featured-author"><img src="/images/ali-author.jpg?v=5da4f10" alt="" loading="lazy"/><span>{article.author}</span></Link><time className="radman-featured-date"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M7.5 3v4M16.5 3v4M3.5 9.5h17"/></svg>{article.date}</time></div></div>
</article></SwiperSlide>)}</Swiper>
<div className="radman-featured-bottom"><span className="radman-featured-bottom-note">A CURATED READING EXPERIENCE <b>·</b> RADMAN JOURNAL</span><div className="radman-featured-pagination"/></div>
</div></section>;
}