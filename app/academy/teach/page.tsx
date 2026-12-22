import Link from "next/link";
import AcademyInstructorApplicationForm from "@/components/academy-instructor-application-form";
import { getPublicLocale } from "@/lib/server-locale";

export const metadata = {
  title: "همکاری با آکادمی رادمان | درخواست تدریس",
  description: "برای همکاری آموزشی با آکادمی رادمان، معرفی حرفه‌ای و رزومه خود را ارسال کنید."
};

export default async function TeachWithRadmanPage() {
  const english = (await getPublicLocale()) === "en";
  return (
    <main className="academy-teach-page" lang={english ? "en" : "fa"} dir={english ? "ltr" : "rtl"}>
      <section className="academy-teach-hero">
        <div className="academy-teach-hero-grid"/>
        <div className="academy-teach-hero-inner">
          <div className="academy-teach-copy">
            <p className="academy-teach-eyebrow"><span/> RADMAN ACADEMY <i>/</i> {english ? "TEACH WITH US" : "همکاری آموزشی"}</p>
            <h1>{english ? <>Your expertise.<br/><em>A wider impact.</em></> : <>دانش و تجربه‌ات؛<br/><em>فرصتی برای اثرگذاری بیشتر.</em></>}</h1>
            <p className="academy-teach-lead">{english ? "Join a community of practitioners and educators shaping the next generation of professional skills. Bring your experience, ideas and teaching perspective to Radman Academy." : "به جمع متخصصان و مدرسانی بپیوندید که مسیر رشد مهارت‌های حرفه‌ای را شکل می‌دهند. تجربه، ایده و نگاه آموزشی شما می‌تواند آغاز یک مسیر ارزشمند برای یادگیری دیگران باشد."}</p>
            <div className="academy-teach-actions"><a href="#application" className="academy-teach-primary">{english ? "Start your application" : "شروع ثبت درخواست"} <span>↙</span></a><Link href={english ? "/en/academy/instructors" : "/fa/academy/instructors"} className="academy-teach-secondary">{english ? "Meet our instructors" : "آشنایی با مدرسین"} <span>↗</span></Link></div>
            <div className="academy-teach-metrics"><div><b>01</b><span>{english ? "Apply" : "ثبت درخواست"}</span></div><div><b>02</b><span>{english ? "Review" : "بررسی تخصص"}</span></div><div><b>03</b><span>{english ? "Collaborate" : "شروع همکاری"}</span></div></div>
          </div>
          <div className="academy-teach-visual" aria-hidden="true">
            <div className="academy-teach-orbit academy-teach-orbit-one"/><div className="academy-teach-orbit academy-teach-orbit-two"/>
            <div className="academy-teach-visual-card"><span className="academy-teach-visual-index">RADMAN / FACULTY 2026</span><div className="academy-teach-monogram">R<span>.</span></div><div className="academy-teach-visual-bottom"><b>KNOWLEDGE<br/>IN MOTION.</b><small>EXPERTISE · EXPERIENCE · IMPACT</small></div></div>
            <span className="academy-teach-float academy-teach-float-top">✳ &nbsp; SHARE WHAT YOU KNOW</span><span className="academy-teach-float academy-teach-float-bottom">ACADEMIC PARTNERSHIP <b>↗</b></span>
          </div>
        </div>
        <div className="academy-teach-scroll">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <section className="academy-teach-principles">
        <div className="academy-teach-section-head"><p>WHY RADMAN ACADEMY</p><h2>{english ? "A place for knowledge to make a difference." : "جایی برای تبدیل تخصص به تجربه‌ای ماندگار."}</h2></div>
        <div className="academy-teach-principle-grid">
          <article><b>01</b><span>↗</span><h3>{english ? "Real-world expertise" : "تخصص واقعی و کاربردی"}</h3><p>{english ? "Share practical knowledge shaped by professional work and real projects." : "دانشی را آموزش دهید که در تجربه حرفه‌ای، پروژه‌ها و چالش‌های واقعی شکل گرفته است."}</p></article>
          <article><b>02</b><span>◇</span><h3>{english ? "A thoughtful learning experience" : "تجربه یادگیری باکیفیت"}</h3><p>{english ? "Develop structured learning content with an Academy team focused on quality." : "با همراهی تیم آکادمی، محتوایی منسجم، دقیق و متناسب با نیاز فراگیران طراحی کنید."}</p></article>
          <article><b>03</b><span>◎</span><h3>{english ? "Grow your professional presence" : "توسعه جایگاه حرفه‌ای"}</h3><p>{english ? "Present your profile and expertise to a focused community of learners and organizations." : "رزومه و تخصص خود را در بستری حرفه‌ای به جامعه‌ای از علاقه‌مندان و سازمان‌ها معرفی کنید."}</p></article>
        </div>
      </section>

      <section className="academy-teach-process">
        <div><p className="academy-teach-eyebrow">THE COLLABORATION JOURNEY</p><h2>{english ? <>Clear steps.<br/>Meaningful collaboration.</> : <>از آشنایی تا همکاری؛<br/>شفاف و مرحله‌به‌مرحله.</>}</h2></div>
        <ol><li><b>01</b><div><strong>{english ? "Submit your profile" : "ارسال درخواست و رزومه"}</strong><p>{english ? "Tell us about your expertise, experience and proposed teaching subject." : "اطلاعات حرفه‌ای، سوابق و موضوع آموزشی پیشنهادی خود را ثبت کنید."}</p></div></li><li><b>02</b><div><strong>{english ? "Expertise review" : "ارزیابی تخصص و سوابق"}</strong><p>{english ? "Our team reviews your background and may contact you for more details or a teaching sample." : "تیم آکادمی سوابق شما را بررسی می‌کند و در صورت نیاز برای دریافت اطلاعات یا نمونه تدریس تماس می‌گیرد."}</p></div></li><li><b>03</b><div><strong>{english ? "Design your learning experience" : "طراحی تجربه آموزشی"}</strong><p>{english ? "Approved instructors coordinate course structure, content and delivery with the Academy." : "پس از تأیید، درباره ساختار دوره، محتوا و شیوه ارائه با تیم آکادمی هماهنگ می‌شوید."}</p></div></li><li><b>04</b><div><strong>{english ? "Publish and teach" : "انتشار دوره و آغاز تدریس"}</strong><p>{english ? "Launch your course and grow alongside the Radman learning community." : "دوره خود را منتشر کنید و در کنار جامعه یادگیری رادمان به رشد حرفه‌ای ادامه دهید."}</p></div></li></ol>
      </section>

      <section className="academy-teach-application" id="application">
        <div className="academy-teach-application-intro"><p className="academy-teach-eyebrow"><span/> YOUR NEXT CHAPTER STARTS HERE</p><h2>{english ? <><span className="academy-teach-heading-line">Let's build something</span><em>worth learning.</em></> : <><span className="academy-teach-heading-line">بیایید دانشی بسازیم</span><em>که ارزش آموختن دارد.</em></>}</h2><p>{english ? "Complete the application form. You can attach your resume and an optional sample of your teaching. Fields marked with * are required." : "فرم همکاری را تکمیل کنید. امکان بارگذاری رزومه و نمونه تدریس نیز وجود دارد. فیلدهای ستاره‌دار الزامی هستند."}</p><div className="academy-teach-contact-note"><span>✳</span><div><b>{english ? "A real person reviews every application." : "هر درخواست با نگاه تخصصی بررسی می‌شود."}</b><small>{english ? "Our team will contact you if your profile matches our upcoming learning paths." : "در صورت تناسب تخصص شما با مسیرهای آموزشی آکادمی، برای ادامه فرایند با شما تماس می‌گیریم."}</small></div></div></div>
        <div className="academy-teach-form-wrap"><AcademyInstructorApplicationForm locale={english ? "en" : "fa"}/></div>
      </section>
    </main>
  );
}
