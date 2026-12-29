"use client";

import Link from "next/link";

export default function RadmanOrb({ locale = "fa" }: { locale?: "fa" | "en" }) {
  return (
    <div className="radman-visual-hero radman-signature-scene">
      <div className="rhv-atmosphere" aria-hidden="true" />
      <svg className="rhv-artwork rhv-signature-artwork" viewBox="0 0 820 680" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="rs-ground" x1="140" y1="410" x2="700" y2="610" gradientUnits="userSpaceOnUse"><stop stopColor="#747F8C"/><stop offset=".48" stopColor="#747F8C"/><stop offset="1" stopColor="#747F8C"/></linearGradient>
          <linearGradient id="rs-glass" x1="330" y1="130" x2="535" y2="475" gradientUnits="userSpaceOnUse"><stop stopColor="#E8EDF2" stopOpacity=".78"/><stop offset=".22" stopColor="#83AEB7" stopOpacity=".32"/><stop offset=".68" stopColor="#515B68" stopOpacity=".64"/><stop offset="1" stopColor="#343B45" stopOpacity=".96"/></linearGradient>
          <linearGradient id="rs-glass-side" x1="520" y1="170" x2="650" y2="480" gradientUnits="userSpaceOnUse"><stop stopColor="#515B68" stopOpacity=".72"/><stop offset=".55" stopColor="#515B68" stopOpacity=".8"/><stop offset="1" stopColor="#343B45"/></linearGradient>
          <linearGradient id="rs-roof" x1="300" y1="100" x2="590" y2="240" gradientUnits="userSpaceOnUse"><stop stopColor="#D9DDE2" stopOpacity=".9"/><stop offset=".4" stopColor="#83AEB7" stopOpacity=".55"/><stop offset="1" stopColor="#515B68" stopOpacity=".82"/></linearGradient>
          <linearGradient id="rs-metal" x1="80" y1="420" x2="740" y2="610" gradientUnits="userSpaceOnUse"><stop stopColor="#747F8C"/><stop offset=".4" stopColor="#343B45"/><stop offset="1" stopColor="#747F8C"/></linearGradient>
          <linearGradient id="rs-screen" x1="95" y1="260" x2="255" y2="390" gradientUnits="userSpaceOnUse"><stop stopColor="#747F8C"/><stop offset=".55" stopColor="#343B45"/><stop offset="1" stopColor="#20262E"/></linearGradient>
          <linearGradient id="rs-gold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#D9DDE2"/><stop offset=".5" stopColor="#C5A477"/><stop offset="1" stopColor="#C5A477"/></linearGradient>
          <linearGradient id="rs-sweep" x1="0" y1="0" x2="820" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#E8EDF2" stopOpacity="0"/><stop offset=".42" stopColor="#E8EDF2" stopOpacity=".08"/><stop offset=".5" stopColor="#F4F7FA" stopOpacity=".95"/><stop offset=".58" stopColor="#83AEB7" stopOpacity=".18"/><stop offset="1" stopColor="#83AEB7" stopOpacity="0"/></linearGradient>
          <radialGradient id="rs-aura" cx="0" cy="0" r="1" gradientTransform="matrix(0 280 -370 0 430 310)" gradientUnits="userSpaceOnUse"><stop stopColor="#83AEB7" stopOpacity=".2"/><stop offset=".56" stopColor="#515B68" stopOpacity=".09"/><stop offset="1" stopColor="#E8EDF2" stopOpacity="0"/></radialGradient>
          <filter id="rs-shadow" x="-30%" y="-30%" width="160%" height="180%"><feGaussianBlur stdDeviation="18"/></filter>
          <filter id="rs-softglow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5"/></filter>
          <filter id="rs-objectshadow" x="-50%" y="-50%" width="200%" height="220%"><feGaussianBlur in="SourceAlpha" stdDeviation="8"/><feOffset dy="9"/><feComponentTransfer><feFuncA type="linear" slope=".35"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <pattern id="rs-facade-grid" width="27" height="23" patternUnits="userSpaceOnUse"><path d="M27 0H0V23" stroke="#E8EDF2" strokeOpacity=".22" strokeWidth=".8"/></pattern>
          <pattern id="rs-circuit-grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" stroke="#BFC8D1" strokeOpacity=".12" strokeWidth=".6"/></pattern>
        </defs>

        <path d="M35 360 408 125 785 354 410 590 35 360Z" fill="url(#rs-aura)"/>
        <ellipse cx="419" cy="514" rx="322" ry="66" fill="#343B45" opacity=".38" filter="url(#rs-shadow)"/>

        {/* One continuous architectural plinth anchors every technology discipline. */}
        <g className="rs-plinth">
          <path d="m75 432 332-194 340 197-333 197L75 432Z" fill="url(#rs-ground)" stroke="#BFC8D1" strokeOpacity=".42" strokeWidth="1.5"/>
          <path d="m75 432 0 27 339 200v-27L75 432Z" fill="#343B45"/>
          <path d="m414 659 333-197v-27L414 632v27Z" fill="#747F8C"/>
          <path d="m108 433 299-174 306 177-300 178-305-181Z" stroke="#E8EDF2" strokeOpacity=".22" strokeDasharray="2 8"/>
          <path d="m125 447 289 169 288-171" stroke="#83AEB7" strokeOpacity=".55" strokeWidth="2"/>
          <path d="m159 466 255 149 254-151" stroke="#C5A477" strokeOpacity=".24" strokeWidth="1"/>
          <path d="m75 432 339 200 333-197" stroke="#E8EDF2" strokeOpacity=".25" strokeWidth="1.2"/>
        </g>

        {/* Main data-centre tower: the visual anchor, not a floating icon. */}
        <g className="rs-tower" filter="url(#rs-objectshadow)">
          <path d="m290 214 224-132 189 109-225 134-188-111Z" fill="url(#rs-roof)" stroke="#E8EDF2" strokeOpacity=".82" strokeWidth="1.5"/>
          <path d="m290 214 0 231 188 111V325L290 214Z" fill="url(#rs-glass)" stroke="#E8EDF2" strokeOpacity=".62" strokeWidth="1.4"/>
          <path d="m478 325 225-134v230L478 556V325Z" fill="url(#rs-glass-side)" stroke="#E8EDF2" strokeOpacity=".58" strokeWidth="1.4"/>
          <path d="m306 220 208-122 166 96-209 124-165-98Z" fill="#E8EDF2" fillOpacity=".10" stroke="#E8EDF2" strokeOpacity=".36"/>
          <path d="m331 218 181-106 129 75-182 108-128-77Z" fill="#343B45" fillOpacity=".68" stroke="#E8EDF2" strokeOpacity=".3"/>
          <path d="m478 325 225-134v230L478 556V325Z" fill="url(#rs-facade-grid)" opacity=".72"/>
          <path d="M316 229v204M350 249v204M384 269v204M418 289v204M452 309v204" stroke="#E8EDF2" strokeOpacity=".35" strokeWidth="1.1"/>
          <path d="m502 311 0 211M539 289v211M576 267v211M613 245v211M650 223v211" stroke="#E8EDF2" strokeOpacity=".3" strokeWidth="1.1"/>
          <path d="m290 270 188 111 225-134M290 325l188 111 225-134M290 382l188 110 225-134" stroke="#E8EDF2" strokeOpacity=".16"/>
          <path d="m303 444 175 103 225-134" stroke="#83AEB7" strokeOpacity=".78" strokeWidth="2.2"/>
          <path d="m290 214 188 111 225-134" stroke="#E8EDF2" strokeOpacity=".74" strokeWidth="2"/>
          <path d="m478 325 0 231" stroke="#E8EDF2" strokeOpacity=".5" strokeWidth="1.5"/>
          <g className="rs-server-bays">
            {Array.from({length:5},(_,i)=><g key={i} transform={"translate("+(319+i*31)+" "+(267+i*18)+")"}><path d="M0 0 20 12v112L0 112V0Z" fill="#343B45" fillOpacity=".78" stroke="#E8EDF2" strokeOpacity=".38"/><path d="M4 16 15 22M4 31 15 37M4 46 15 52M4 61 15 67M4 76 15 82M4 91 15 97" stroke="#E8EDF2" strokeOpacity=".62" strokeWidth="1.4"/><circle cx="6" cy="103" r="1.8" fill="#C5A477"/><circle cx="13" cy="107" r="1.8" fill="#83AEB7"/></g>)}
          </g>
          <path d="m303 204 211-124 174 101" stroke="#E8EDF2" strokeOpacity=".52" strokeWidth="1.5"/>
        </g>

        {/* Software studio: a physical workstation built into the left foreground. */}
        <g className="rs-workstation" filter="url(#rs-objectshadow)">
          <path d="m73 280 128-75 145 84-129 77L73 280Z" fill="#E8EDF2" fillOpacity=".24" stroke="#E8EDF2" strokeOpacity=".75"/>
          <path d="m73 280 0 118 144 84V366L73 280Z" fill="#83AEB7" stroke="#BFC8D1" strokeOpacity=".7"/>
          <path d="m217 366 129-77v118l-129 75V366Z" fill="#747F8C" stroke="#BFC8D1" strokeOpacity=".56"/>
          <path d="m88 282 112-66 128 74-113 67-127-75Z" fill="url(#rs-screen)" stroke="#E8EDF2" strokeOpacity=".78" strokeWidth="1.4"/>
          <path d="m101 282 98-57 105 61-99 58-104-62Z" fill="#343B45" stroke="#BFC8D1" strokeOpacity=".42"/>
          <path d="m112 280 0 4 9 5v-4l-9-5M132 268l0 4 9 5v-4l-9-5M152 256l0 4 9 5v-4l-9-5" fill="#C5A477"/>
          <path d="m116 300 43-25 43 25-43 25-43-25Z" fill="#83AEB7" fillOpacity=".7"/>
          <path d="m125 300 33-19 31 18-33 20-31-19Z" fill="#E8EDF2" fillOpacity=".46"/>
          <path d="m211 276 39-23 23 14-39 23-23-14ZM211 296l39-23 23 14-39 23-23-14ZM211 316l27-16 15 9-27 16-15-9Z" fill="#E8EDF2" fillOpacity=".7"/>
          <path d="m117 341 42 25M117 353l29 17M117 365l20 12" stroke="#BFC8D1" strokeWidth="2" strokeLinecap="round"/>
          <path d="m73 398 144 84 129-75" stroke="#E8EDF2" strokeOpacity=".72" strokeWidth="1.7"/>
          <path d="m173 443 0 27 44 26v-27" fill="#343B45" stroke="#BFC8D1" strokeOpacity=".65"/>
          <path d="m143 501 89 0 25 15-90 1-24-16Z" fill="#747F8C" stroke="#E8EDF2" strokeOpacity=".65"/>
        </g>

        {/* Network operations: compact switch and cable spine on the left edge. */}
        <g className="rs-switch" filter="url(#rs-objectshadow)">
          <path d="m68 430 73-43 82 48-74 44-81-49Z" fill="#BFC8D1" fillOpacity=".3" stroke="#E8EDF2" strokeOpacity=".72"/>
          <path d="m68 430 0 31 81 48v-30l-81-49Z" fill="#343B45" stroke="#BFC8D1" strokeOpacity=".6"/>
          <path d="m149 479 74-44v31l-74 43v-30Z" fill="#343B45" stroke="#BFC8D1" strokeOpacity=".55"/>
          {Array.from({length:8},(_,i)=><g key={i} transform={"translate("+(82+i*8)+" "+(428-i*4.8)+")"}><path d="m0 0 5-3 7 4-5 3-7-4Z" fill="#343B45" stroke="#E8EDF2" strokeOpacity=".6" strokeWidth=".6"/><circle cx="5" cy="9" r="1.5" fill="#83AEB7"/></g>)}
          <path d="m68 461 81 48 74-43" stroke="#E8EDF2" strokeOpacity=".55"/>
        </g>

        {/* Security camera mounted to the architecture, not suspended in space. */}
        <g className="rs-camera">
          <path d="m163 165 44-25 27 16-45 26-26-17Z" fill="#343B45" stroke="#E8EDF2" strokeOpacity=".65"/>
          <path d="m183 181 7 26 17 10 4-28" stroke="#E8EDF2" strokeWidth="5" strokeLinecap="round"/>
          <path d="m192 211 27 15" stroke="#E8EDF2" strokeWidth="5" strokeLinecap="round"/>
          <path d="m145 145 82 5 23 21-8 39-84-5-21-20 8-40Z" fill="#747F8C" fillOpacity=".22" stroke="#E8EDF2" strokeOpacity=".82" strokeWidth="1.5"/>
          <path d="m145 145 82 5-12 14-82-4 12-15Z" fill="#E8EDF2" fillOpacity=".38"/>
          <path d="m133 160 85 5-6 39-84-5 5-39Z" fill="#343B45" stroke="#E8EDF2" strokeOpacity=".66"/>
          <path d="m218 165 23 9-6 28-23 2 6-39Z" fill="#747F8C" stroke="#E8EDF2" strokeOpacity=".72"/>
          <ellipse cx="229" cy="188" rx="9" ry="13" transform="rotate(10 229 188)" fill="#343B45" stroke="#E8EDF2" strokeWidth="1.4"/>
          <ellipse cx="231" cy="188" rx="5.5" ry="8" fill="#83AEB7"/>
          <circle cx="232" cy="187" r="2.4" fill="#E8EDF2"/>
        </g>

        {/* AI compute module, integrated into the right-side platform. */}
        <g className="rs-ai" filter="url(#rs-objectshadow)">
          <path d="m608 395 63-37 76 44-64 38-75-45Z" fill="#E8EDF2" fillOpacity=".25" stroke="#E8EDF2" strokeOpacity=".76"/>
          <path d="m608 395 0 75 75 44v-74l-75-45Z" fill="#83AEB7" stroke="#BFC8D1" strokeOpacity=".65"/>
          <path d="m683 440 64-38v75l-64 37v-74Z" fill="#343B45" stroke="#E8EDF2" strokeOpacity=".6"/>
          <path d="m620 396 50-29 59 34-51 30-58-35Z" fill="#747F8C" stroke="#E8EDF2" strokeOpacity=".68"/>
          <path d="m638 398 8-12 13-2 8 8 12-3 10 8-2 12-10 6-1 10-13 5-10-7-12 1-8-10 4-10Z" fill="#83AEB7" fillOpacity=".72" stroke="#BFC8D1" strokeWidth="1.5"/>
          <path d="m648 388 7 10-7 11 8 12M668 392l-5 10 9 9-5 12M638 398l12 2 13-7 14 8 11-2M642 415l12-6 10 2 13-7" stroke="#E8EDF2" strokeWidth="1.3" strokeLinecap="round"/>
          <g className="rs-ai-nodes" fill="#C5A477"><circle cx="648" cy="388" r="2.5"/><circle cx="668" cy="392" r="2.5"/><circle cx="688" cy="400" r="2.5"/><circle cx="642" cy="415" r="2.5"/><circle cx="676" cy="420" r="2.5"/></g>
          <path d="m601 390-12-7m12 25-13-7m13 25-13-7m13 25-13-7m156-62 13-8m-13 26 13-8m-13 26 13-8m-13 26 13-8" stroke="#BFC8D1" strokeWidth="2.8" strokeLinecap="round"/>
        </g>

        {/* Server rack: grounded beside the tower as part of the same installation. */}
        <g className="rs-rack" filter="url(#rs-objectshadow)">
          <path d="m692 236 55-32 48 28-55 33-48-29Z" fill="#747F8C" fillOpacity=".24" stroke="#E8EDF2" strokeOpacity=".72"/>
          <path d="M692 236v174l48 28V264l-48-28Z" fill="#83AEB7" stroke="#BFC8D1" strokeOpacity=".7" strokeWidth="1.3"/>
          <path d="m740 264 55-32v174l-55 32V264Z" fill="#343B45" stroke="#E8EDF2" strokeOpacity=".68" strokeWidth="1.3"/>
          {Array.from({length:4},(_,i)=><g key={i} transform={"translate(0 "+(i*38)+")"}><path d={"m699 "+(247+i*38)+" 34 20v29l-34-20v-29Z"} fill="#414B57" stroke="#E8EDF2" strokeOpacity=".46"/><path d={"m749 "+(274+i*38)+" 38-22v29l-38 22v-29Z"} fill="#343B45" stroke="#E8EDF2" strokeOpacity=".42"/><circle cx="710" cy={269+i*38} r="2" fill="#83AEB7"/><circle cx="720" cy={275+i*38} r="2" fill="#C5A477"/></g>)}
        </g>

        {/* Routed optical paths connect all disciplines through one physical backbone. */}
        <g className="rs-data-paths" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M48 382 112 420 150 398 217 437 290 394 365 438 478 372 580 430 675 372 780 428" stroke="#83AEB7" strokeOpacity=".25" strokeWidth="10" filter="url(#rs-softglow)"/>
          <path className="rs-flow rs-flow-teal" d="M48 382 112 420 150 398 217 437 290 394 365 438 478 372 580 430 675 372 780 428" stroke="#BFC8D1" strokeWidth="2.1" strokeDasharray="2 13"/>
          <path className="rs-flow rs-flow-blue" d="M112 235 190 280 252 245 290 267 478 378 590 312 708 382" stroke="#BFC8D1" strokeWidth="1.6" strokeDasharray="2 12" opacity=".8"/>
          <path className="rs-flow rs-flow-gold" d="M225 520 306 472 414 535 525 470 608 518 748 435" stroke="#C5A477" strokeWidth="1.5" strokeDasharray="2 15" opacity=".75"/>
        </g>

        {/* Controlled light shafts and sparse particles provide scale, not visual noise. */}
        <g className="rs-light-architecture" fill="none" strokeLinecap="round">
          <path d="m265 158 54-32 45 26M545 105l63 37 34-20M92 330l39 23M710 190l39-23" stroke="#E8EDF2" strokeOpacity=".48" strokeWidth="1.4"/>
          <path d="m282 242 196 115 225-134" stroke="#E8EDF2" strokeOpacity=".32" strokeWidth="4" filter="url(#rs-softglow)"/>
          <path d="m130 470 284 166 280-166" stroke="#BFC8D1" strokeOpacity=".34" strokeWidth="5" filter="url(#rs-softglow)"/>
        </g>
        <g className="rs-specular-sweep" fill="none" strokeLinecap="round" pointerEvents="none">
          <path d="m290 214 188 111 225-134 0 230-225 135-188-111Z" stroke="url(#rs-sweep)" strokeWidth="3.2" strokeDasharray="58 520"/>
          <path d="m73 280 144 86 129-77M608 395l75 45 64-38" stroke="url(#rs-sweep)" strokeWidth="2.4" strokeDasharray="34 260"/>
          <path d="m125 447 289 169 288-171" stroke="#E8EDF2" strokeOpacity=".36" strokeWidth="1.2" strokeDasharray="18 24"/>
        </g>
        <g className="rs-particles">
          {Array.from({length:15},(_,i)=><circle key={i} cx={70+(i*97)%680} cy={95+(i*61)%420} r={i%4===0?2:1.1} fill={i%5===0?"#C5A477":"#BFC8D1"} style={{animationDelay:(i*-.7)+"s"}}/>)}
        </g>
      </svg>
      <div className="radman-domain-glass-layer">
        <Link href={`${locale === "en" ? "/en" : ""}/services/software-web-development`} aria-label={locale === "en" ? "توسعه نرم‌افزار و وب" : "توسعه نرم‌افزار و وب"} className="radman-domain-glass radman-domain-software" dir={locale === "en" ? "ltr" : "rtl"}>
          <span className="radman-domain-icon radman-domain-icon-software"><svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="14" rx="2.2"/><path d="M8 21h8M12 18v3M7 8h4M7 11h2M13 11h4M13 14h4"/></svg></span>
          <span className="radman-domain-copy"><strong>{locale === "en" ? "Software & web development" : "توسعه نرم‌افزار و وب"}</strong><small>{locale === "en" ? "SOFTWARE • WEB • DIGITAL" : "SOFTWARE • WEB • DIGITAL"}</small></span><i className="radman-domain-status" />
        </Link>
        <Link href={`${locale === "en" ? "/en" : ""}/services/artificial-intelligence-data`} aria-label={locale === "en" ? "هوش مصنوعی و داده" : "هوش مصنوعی و داده"} className="radman-domain-glass radman-domain-ai" dir={locale === "en" ? "ltr" : "rtl"}>
          <span className="radman-domain-icon radman-domain-icon-ai"><svg viewBox="0 0 24 24" fill="none"><rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 9h6v6H9zM12 2v3M12 19v3M2 12h3M19 12h3M7 7 5.5 5.5M17 7l1.5-1.5M7 17l-1.5 1.5M17 17l1.5 1.5"/></svg></span>
          <span className="radman-domain-copy"><strong>{locale === "en" ? "AI & data" : "هوش مصنوعی و داده"}</strong><small>{locale === "en" ? "INTELLIGENCE • ANALYTICS" : "INTELLIGENCE • ANALYTICS"}</small></span><i className="radman-domain-status" />
        </Link>
        <Link href={`${locale === "en" ? "/en" : ""}/services/network-infrastructure`} aria-label={locale === "en" ? "شبکه و زیرساخت" : "شبکه و زیرساخت"} className="radman-domain-glass radman-domain-network" dir={locale === "en" ? "ltr" : "rtl"}>
          <span className="radman-domain-icon radman-domain-icon-network"><svg viewBox="0 0 24 24" fill="none"><rect x="8" y="3" width="8" height="6" rx="1.5"/><rect x="2.5" y="16" width="8" height="5" rx="1.3"/><rect x="13.5" y="16" width="8" height="5" rx="1.3"/><path d="M12 9v3.5M6.5 16v-3.5h11V16"/></svg></span>
          <span className="radman-domain-copy"><strong>{locale === "en" ? "Network & infrastructure" : "شبکه و زیرساخت"}</strong><small>{locale === "en" ? "NETWORK • SERVER • CLOUD" : "NETWORK • SERVER • CLOUD"}</small></span><i className="radman-domain-status" />
        </Link>
        <Link href={`${locale === "en" ? "/en" : ""}/services/security-surveillance`} aria-label={locale === "en" ? "امنیت و نظارت هوشمند" : "امنیت و نظارت هوشمند"} className="radman-domain-glass radman-domain-security" dir={locale === "en" ? "ltr" : "rtl"}>
          <span className="radman-domain-icon radman-domain-icon-security"><svg viewBox="0 0 24 24" fill="none"><path d="M12 3 19 6v5.2c0 4.5-2.8 7.8-7 9.8-4.2-2-7-5.3-7-9.8V6l7-3Z"/><path d="m9 12 2 2 4-4M3 8l2-1M21 8l-2-1"/></svg></span>
          <span className="radman-domain-copy"><strong>{locale === "en" ? "Security & smart surveillance" : "امنیت و نظارت هوشمند"}</strong><small>{locale === "en" ? "SECURITY • CCTV • CONTROL" : "SECURITY • CCTV • CONTROL"}</small></span><i className="radman-domain-status" />
        </Link>
      </div>   </div>
  );
}
