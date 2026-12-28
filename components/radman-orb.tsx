"use client";

const signalPoints = [[82,360],[142,414],[210,458],[590,430],[668,354],[618,205],[534,142],[268,116],[174,206],[730,280]];

export default function RadmanOrb() {
  return (
    <div className="radman-visual-hero" role="img" aria-label="چشم‌انداز سه‌بعدی زیرساخت هوشمند، مراکز داده و شبکه‌های متصل">
      <div className="rhv-atmosphere" aria-hidden="true" />
      <svg className="rhv-artwork" viewBox="0 0 800 640" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="rhv-glass-front" x1="280" y1="220" x2="510" y2="520" gradientUnits="userSpaceOnUse"><stop stopColor="#A6FFF0" stopOpacity=".78"/><stop offset=".38" stopColor="#39BFC1" stopOpacity=".36"/><stop offset="1" stopColor="#173B69" stopOpacity=".88"/></linearGradient>
          <linearGradient id="rhv-glass-side" x1="490" y1="230" x2="640" y2="490" gradientUnits="userSpaceOnUse"><stop stopColor="#8EB8FF" stopOpacity=".62"/><stop offset=".5" stopColor="#244E83" stopOpacity=".76"/><stop offset="1" stopColor="#101D3A"/></linearGradient>
          <linearGradient id="rhv-roof" x1="270" y1="170" x2="560" y2="340" gradientUnits="userSpaceOnUse"><stop stopColor="#D8FFF8" stopOpacity=".82"/><stop offset=".45" stopColor="#5E9EBD" stopOpacity=".62"/><stop offset="1" stopColor="#263D69"/></linearGradient>
          <linearGradient id="rhv-metal" x1="190" y1="390" x2="610" y2="570" gradientUnits="userSpaceOnUse"><stop stopColor="#4A6C92"/><stop offset=".48" stopColor="#182E4D"/><stop offset="1" stopColor="#0C1830"/></linearGradient>
          <linearGradient id="rhv-gold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFF0B7"/><stop offset=".5" stopColor="#D8AC55"/><stop offset="1" stopColor="#8B6638"/></linearGradient>
          <radialGradient id="rhv-halo" cx="0" cy="0" r="1" gradientTransform="matrix(0 240 -320 0 410 310)" gradientUnits="userSpaceOnUse"><stop stopColor="#1C9FAD" stopOpacity=".27"/><stop offset=".55" stopColor="#3559B5" stopOpacity=".12"/><stop offset="1" stopColor="#0B1428" stopOpacity="0"/></radialGradient>
          <filter id="rhv-shadow" x="80" y="90" width="650" height="540" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="22"/></filter>
          <filter id="rhv-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="8"/></filter>
          <pattern id="rhv-grid" width="34" height="20" patternUnits="userSpaceOnUse"><path d="M34 0H0V20" stroke="#8AC6D7" strokeOpacity=".22" strokeWidth=".7"/></pattern>
        </defs>

        <path d="M70 400 390 176 752 382 420 590 70 400Z" fill="url(#rhv-halo)"/>
        <path d="M95 470 390 300 700 478 402 632 95 470Z" fill="#0B1930" fillOpacity=".42" filter="url(#rhv-shadow)"/>

        <g className="rhv-plane rhv-plane-back">
          <path d="m166 300 190-111 168 96-190 112-168-97Z" fill="#173B59" fillOpacity=".3" stroke="#70C9D0" strokeOpacity=".32"/>
          <path d="m166 300 0 25 168 98 0-26-168-97Z" fill="#102640" fillOpacity=".72"/>
          <path d="m334 397 190-112v-25L334 371v26Z" fill="#1C4162" fillOpacity=".65"/>
          <path d="m195 299 161-94 139 80-161 95-139-81Z" stroke="#9BE9E0" strokeOpacity=".28" strokeDasharray="3 8"/>
        </g>

        <g className="rhv-building">
          <path d="m254 265 230-135 194 112-231 137-193-114Z" fill="#050F22" fillOpacity=".65" filter="url(#rhv-shadow)"/>
          <path d="m282 242 205-121 177 102-207 123-175-104Z" fill="url(#rhv-roof)" stroke="#D3FFF5" strokeOpacity=".7" strokeWidth="1.5"/>
          <path d="m282 242 0 198 175 103V346L282 242Z" fill="url(#rhv-glass-front)" stroke="#A8F5E9" strokeOpacity=".55" strokeWidth="1.2"/>
          <path d="m457 346 207-123v197L457 543V346Z" fill="url(#rhv-glass-side)" stroke="#A8C9FF" strokeOpacity=".48" strokeWidth="1.2"/>
          <path d="m306 244 181-106 151 87-182 108-150-89Z" fill="#D9FFF8" fillOpacity=".12" stroke="#D6FFF7" strokeOpacity=".34"/>
          <path d="m326 240 162-95 110 64-164 96-108-65Z" fill="#0E263D" fillOpacity=".62" stroke="#B5F8EC" strokeOpacity=".25"/>
          <path d="m457 346 207-123v197L457 543V346Z" fill="url(#rhv-grid)" opacity=".55"/>
          <path d="M312 260v169M344 279v169M376 298v169M408 317v169M440 336v169" stroke="#C9FFF4" strokeOpacity=".38" strokeWidth="1.2"/>
          <path d="m480 333 0 190M513 314v190M546 294v190M579 275v190M612 255v190" stroke="#C3D7FF" strokeOpacity=".32" strokeWidth="1.1"/>
          <path d="m282 286 175 103 207-123M282 331l175 103 207-123M282 377l175 103 207-123" stroke="#B7FFF2" strokeOpacity=".18"/>
          <path d="m294 441 163 96 207-123" stroke="#7BF2DD" strokeOpacity=".8" strokeWidth="2"/>
          <path d="m282 242 175 104 207-123" stroke="#F0FFF8" strokeOpacity=".75" strokeWidth="2"/>
          <path d="m282 242 0 198 175 103 207-123V223" stroke="#A8E8E7" strokeOpacity=".42" strokeWidth="1.4"/>
          <g className="rhv-server-lights">
            {Array.from({length:5},(_,i)=><g key={i} transform={"translate("+(310+i*31)+" "+(294+i*18)+")"}><path d="M0 0 19 11v91L0 91V0Z" fill="#07182C" fillOpacity=".58" stroke="#9CEDE2" strokeOpacity=".38"/><path d="M4 13 14 19M4 24 14 30M4 35 14 41M4 46 14 52M4 57 14 63M4 68 14 74" stroke="#9DEBDD" strokeOpacity=".48" strokeWidth="1.4"/><circle cx="6" cy="82" r="1.8" fill="#E9C879"/><circle cx="12" cy="85" r="1.8" fill="#52E4D0"/></g>)}
          </g>
          <path d="m302 230 181-107 165 95" stroke="white" strokeOpacity=".45" strokeWidth="1.4"/>
        </g>

        <g className="rhv-foundation">
          <path d="m188 449 270 157 244-145-273-157-241 145Z" fill="url(#rhv-metal)" stroke="#8BD8D8" strokeOpacity=".55" strokeWidth="1.4"/>
          <path d="m188 449 0 28 270 157v-28L188 449Z" fill="#0B1B32"/>
          <path d="m458 606 244-145v-28L458 578v28Z" fill="#102743"/>
          <path d="m211 450 218-128 248 143-219 129-247-144Z" stroke="#B8F4EA" strokeOpacity=".25" strokeDasharray="2 7"/>
          <path d="m220 466 238 139 222-132" stroke="#45DCCB" strokeOpacity=".76" strokeWidth="2"/>
          <path d="m188 449 270 157 244-145" stroke="#D9FFF7" strokeOpacity=".4" strokeWidth="1.5"/>
          <path d="m241 463 0 18M262 475l0 18M283 487v18M304 499v18M325 511v18" stroke="#B1D7E9" strokeOpacity=".22"/>
        </g>

        <g className="rhv-routes" strokeLinecap="round" strokeLinejoin="round">
          <path d="M54 386 163 323 239 367 282 342" stroke="#46D8C8" strokeOpacity=".7" strokeWidth="2.2" strokeDasharray="3 8"/>
          <path d="m457 346 92-54 76 44 112-66" stroke="#8BA9FF" strokeOpacity=".75" strokeWidth="2" strokeDasharray="3 8"/>
          <path d="m457 543 91-53 93 54 100-59" stroke="#DDBB70" strokeOpacity=".72" strokeWidth="2" strokeDasharray="3 8"/>
          <path d="M82 504 190 441l65 38" stroke="#4DE1D0" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="2 9"/>
          <path d="m535 139 72 42 48-28" stroke="#9CB8FF" strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="2 8"/>
          <path d="m118 245 75 44 35-20" stroke="#D7B76B" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="2 8"/>
        </g>

        <g className="rhv-modules">
          <g transform="translate(95 286)"><path d="m0 22 42-25 43 25-42 25L0 22Z" fill="#234F68" stroke="#8CE9DD" strokeOpacity=".7"/><path d="M0 22v47l43 25V47L0 22Z" fill="#12314A" stroke="#6DD6CF" strokeOpacity=".4"/><path d="m43 47 42-25v47L43 94V47Z" fill="#1B4560" stroke="#8ABDE1" strokeOpacity=".4"/><path d="m16 24 26-15 25 15-26 15-25-15Z" fill="#5ADACD" fillOpacity=".28"/></g>
          <g transform="translate(615 388)"><path d="m0 15 31-18 33 19-32 19L0 15Z" fill="#6A624C" stroke="#E7C77E" strokeOpacity=".72"/><path d="M0 15v35l32 19V35L0 15Z" fill="#28364B"/><path d="m32 35 32-19v35L32 69V35Z" fill="#36435A"/><path d="m11 16 20-12 21 12-20 12-21-12Z" fill="url(#rhv-gold)" fillOpacity=".45"/></g>
          <g transform="translate(150 150)" className="rhv-satellite"><path d="m0 18 27-16 29 17-28 17L0 18Z" fill="#183B59" stroke="#B1DFFF" strokeOpacity=".6"/><path d="M0 18v26l28 17V36L0 18Z" fill="#102A46"/><path d="m28 36 28-17v26L28 61V36Z" fill="#214C6B"/><path d="m10 18 17-10 18 10-17 10-18-10Z" fill="#B5FFF2" fillOpacity=".4"/></g>
        </g>

        <g className="rhv-beams" strokeLinecap="round">
          <path d="m235 176 42-25 35 20" stroke="#8BF3E3" strokeOpacity=".5" strokeWidth="1.4"/>
          <path d="m522 98 53 31 27-16" stroke="#A6B8FF" strokeOpacity=".45" strokeWidth="1.4"/>
          <path d="m674 320 45-27" stroke="#E7C477" strokeOpacity=".65" strokeWidth="1.5"/>
          <path d="m90 432 35 20" stroke="#79E8DA" strokeOpacity=".6" strokeWidth="1.5"/>
        </g>
        {signalPoints.map(([x,y],i)=><g key={i} className="rhv-signal" style={{animationDelay:(i*-.55)+"s"}}><path d={"M"+(x-4)+" "+y+"h8M"+x+" "+(y-4)+"v8"} stroke={i%3===0?"#E8C77A":"#8CF1E3"} strokeOpacity=".8" strokeWidth="1.2"/><circle cx={x} cy={y} r="2" fill={i%3===0?"#E8C77A":"#8CF1E3"}/></g>)}
        <path d="m280 242 205-121 177 102" stroke="#E9FFF9" strokeOpacity=".22" strokeWidth="5" filter="url(#rhv-shadow)"/>
        <path d="m220 466 238 139 222-132" stroke="#4CE0CF" strokeOpacity=".35" strokeWidth="8" filter="url(#rhv-glow)"/>
      </svg>
      <span className="rhv-glint rhv-glint-a" aria-hidden="true"/>
      <span className="rhv-glint rhv-glint-b" aria-hidden="true"/>
      <span className="rhv-glint rhv-glint-c" aria-hidden="true"/>
    </div>
  );
}
