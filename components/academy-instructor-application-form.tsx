"use client";

import { useState } from "react";

type FormState = "idle" | "sending" | "success" | "error";

export default function AcademyInstructorApplicationForm({ locale = "fa" }: { locale?: "fa" | "en" }) {
  const en = locale === "en";
  const [state,setState] = useState<FormState>("idle");
  const [message,setMessage] = useState("");
  const [resumeName,setResumeName] = useState("");
  const [sampleName,setSampleName] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setState("sending");
    setMessage("");
    try {
      const response = await fetch((process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/,"") + "/api/v1/academy/instructor-applications", {
        method:"POST", body:data, headers:{Accept:"application/json"}
      });
      const result = await response.json().catch(()=>({}));
      if (!response.ok) throw new Error(result.message || (en ? "We could not submit your application. Please try again." : "ارسال درخواست انجام نشد. لطفاً دوباره تلاش کنید."));
      form.reset(); setResumeName(""); setSampleName(""); setState("success");
      setMessage(en ? "Your application has been received. Our Academy team will review it and contact you." : "درخواست و رزومه شما با موفقیت دریافت شد. پس از بررسی، تیم آکادمی با شما تماس می‌گیرد.");
    } catch (error) {
      setState("error"); setMessage(error instanceof Error ? error.message : (en ? "Unexpected error." : "خطای پیش‌بینی‌نشده‌ای رخ داد."));
    }
  }

  const field = "academy-application-field";
  return (
    <form onSubmit={submit} encType="multipart/form-data" className="academy-application-form">
      <div className="academy-application-form-head">
        <div><span className="academy-application-step">01 / INSTRUCTOR APPLICATION</span><h2>{en ? "Tell us about yourself" : "از خودتان برای ما بگویید"}</h2><p>{en ? "Complete the form and attach your resume and, if available, a teaching sample." : "فرم را تکمیل کنید و رزومه و در صورت امکان نمونه تدریس خود را بارگذاری کنید."}</p></div>
        <span className="academy-application-form-mark">R<span>.</span></span>
      </div>

      <div className="academy-application-group">
        <div className="academy-application-group-title"><b>01</b><span>{en ? "Personal information" : "اطلاعات فردی"}</span></div>
        <div className="academy-application-grid">
          <label className={field}><span>{en ? "First name *" : "نام *"}</span><input name="first_name" required maxLength={100} autoComplete="given-name" placeholder={en ? "Your first name" : "نام خود را وارد کنید"}/></label>
          <label className={field}><span>{en ? "Last name *" : "نام خانوادگی *"}</span><input name="last_name" required maxLength={100} autoComplete="family-name" placeholder={en ? "Your last name" : "نام خانوادگی خود را وارد کنید"}/></label>
          <label className={field}><span>{en ? "Email *" : "پست الکترونیک *"}</span><input name="email" type="email" required maxLength={180} autoComplete="email" placeholder="name@example.com"/></label>
          <label className={field}><span>{en ? "Mobile *" : "شماره همراه *"}</span><input name="phone" type="tel" required maxLength={30} autoComplete="tel" placeholder={en ? "+98 ..." : "09xxxxxxxxx"}/></label>
          <label className={field}><span>{en ? "City" : "شهر محل سکونت"}</span><input name="city" maxLength={100} placeholder={en ? "Your city" : "شهر"}/></label>
          <label className={field}><span>{en ? "LinkedIn profile" : "لینک پروفایل لینکدین"}</span><input name="linkedin" type="url" maxLength={500} placeholder="https://linkedin.com/in/..."/></label>
        </div>
      </div>

      <div className="academy-application-group">
        <div className="academy-application-group-title"><b>02</b><span>{en ? "Professional profile" : "سوابق و تخصص حرفه‌ای"}</span></div>
        <div className="academy-application-grid">
          <label className={field}><span>{en ? "Main area of expertise *" : "حوزه تخصصی اصلی *"}</span><select name="expertise" required defaultValue=""><option value="" disabled>{en ? "Select your field" : "حوزه تخصصی را انتخاب کنید"}</option><option>Software & Web Development</option><option>AI & Data Science</option><option>Networking & Infrastructure</option><option>Cybersecurity</option><option>Management & Business</option><option>Other</option></select></label>
          <label className={field}><span>{en ? "Teaching experience" : "سابقه تدریس"}</span><select name="teaching_experience" defaultValue=""><option value="">{en ? "Select" : "انتخاب کنید"}</option><option value="none">{en ? "No formal experience" : "بدون سابقه رسمی"}</option><option value="under_2">{en ? "Under 2 years" : "کمتر از ۲ سال"}</option><option value="2_5">{en ? "2 to 5 years" : "۲ تا ۵ سال"}</option><option value="5_10">{en ? "5 to 10 years" : "۵ تا ۱۰ سال"}</option><option value="over_10">{en ? "Over 10 years" : "بیش از ۱۰ سال"}</option></select></label>
          <label className={field}><span>{en ? "Portfolio / Website" : "وب‌سایت یا نمونه‌کار"}</span><input name="website" type="url" maxLength={500} placeholder="https://"/></label>
          <label className={field}><span>{en ? "Proposed course title" : "عنوان پیشنهادی دوره"}</span><input name="course_title" maxLength={220} placeholder={en ? "What would you like to teach?" : "مایل به تدریس چه موضوعی هستید؟"}/></label>
        </div>
        <label className={field + " academy-application-full"}><span>{en ? "Short professional introduction *" : "معرفی کوتاه حرفه‌ای *"}</span><textarea name="bio" required minLength={30} maxLength={5000} rows={5} placeholder={en ? "Describe your experience, skills and teaching approach..." : "درباره سوابق، مهارت‌ها و رویکرد آموزشی خود توضیح دهید..."}/></label>
      </div>

      <div className="academy-application-group">
        <div className="academy-application-group-title"><b>03</b><span>{en ? "Documents & teaching sample" : "مدارک و نمونه تدریس"}</span></div>
        <div className="academy-application-upload-grid">
          <label className="academy-application-upload"><input name="resume" type="file" required accept=".pdf,.doc,.docx" onChange={e=>setResumeName(e.target.files?.[0]?.name||"")}/><span className="academy-application-upload-icon">↥</span><b>{en ? "Upload your resume *" : "بارگذاری رزومه *"}</b><small>{resumeName || (en ? "PDF, DOC or DOCX · up to 10 MB" : "فرمت PDF، DOC یا DOCX · حداکثر ۱۰ مگابایت")}</small></label>
          <label className="academy-application-upload"><input name="teaching_sample" type="file" accept=".pdf,.mp4,.mov,.ppt,.pptx" onChange={e=>setSampleName(e.target.files?.[0]?.name||"")}/><span className="academy-application-upload-icon">＋</span><b>{en ? "Teaching sample (optional)" : "نمونه تدریس (اختیاری)"}</b><small>{sampleName || (en ? "PDF, PPT, MP4 or MOV · up to 30 MB" : "فایل PDF، PPT، MP4 یا MOV · حداکثر ۳۰ مگابایت")}</small></label>
        </div>
        <label className={field + " academy-application-full"}><span>{en ? "Anything else you'd like us to know" : "توضیحات تکمیلی"}</span><textarea name="additional_notes" rows={3} maxLength={3000} placeholder={en ? "Your expectations, availability or other notes..." : "انتظارات، زمان‌های در دسترس یا نکات تکمیلی..."}/></label>
      </div>

      <label className="academy-application-consent"><input type="checkbox" name="consent" value="1" required/><span>{en ? "I confirm that the information provided is accurate and agree to be contacted about this application." : "صحت اطلاعات واردشده را تأیید می‌کنم و با تماس آکادمی درباره این درخواست موافقم."}</span></label>
      {message && <p role="status" className={"academy-application-feedback " + (state==="success"?"is-success":"is-error")}>{message}</p>}
      <div className="academy-application-submit-row"><p>{en ? "Your information is used only to review this teaching application." : "اطلاعات شما صرفاً برای بررسی درخواست همکاری آموزشی استفاده می‌شود."}</p><button type="submit" disabled={state==="sending"}>{state==="sending" ? (en ? "Sending..." : "در حال ارسال...") : (en ? "Submit application" : "ارسال درخواست همکاری")} <span>↗</span></button></div>
    </form>
  );
}
