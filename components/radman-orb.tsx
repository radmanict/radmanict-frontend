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


        {/* Floating CCTV bullet camera — lens, sunshield and articulated mount. */}
        <g className="rhv-device rhv-camera" transform="translate(560 54)">
          <path d="m18 43 23-19 18 10-23 20-18-11Z" fill="#263F5E" stroke="#B8D5E9" strokeOpacity=".7"/>
          <path d="m36 54 4 22 13 7 3-25" stroke="#8CB7D2" strokeWidth="5" strokeLinecap="round"/>
          <path d="m47 78 24 13" stroke="#A8C6D9" strokeWidth="5" strokeLinecap="round"/>
          <path d="m8 16 72 3 19 18-7 33-74-4L0 49 8 16Z" fill="#A8C6D9" fillOpacity=".18" stroke="#D7F5F5" strokeOpacity=".85" strokeWidth="1.5"/>
          <path d="m8 16 72 3-10 12-73-2L8 16Z" fill="#D6F4F1" fillOpacity=".42"/>
          <path d="m0 29 75 4-5 34-73-5L0 29Z" fill="#31506D" stroke="#A7D5E4" strokeOpacity=".72"/>
          <path d="m75 33 20 8-5 23-20 3 5-34Z" fill="#152C49" stroke="#8ABBD0" strokeOpacity=".8"/>
          <ellipse cx="88" cy="52" rx="9" ry="13" transform="rotate(10 88 52)" fill="#07182E" stroke="#B4E7EA" strokeWidth="1.5"/>
          <ellipse cx="90" cy="52" rx="5.5" ry="8.5" transform="rotate(10 90 52)" fill="#1C7590"/>
          <ellipse cx="91" cy="51" rx="2.5" ry="4" fill="#8DF8E9"/>
          <path d="m82 44 12 2" stroke="#E8FFFF" strokeOpacity=".7" strokeWidth="1.4"/>
          <circle cx="18" cy="46" r="2" fill="#F0CB78"/>
          <path d="M8 16 0 29" stroke="#E5FFFF" strokeOpacity=".7" strokeWidth="1.4"/>
        </g>

        {/* Compact managed network switch with visible RJ45 port row. */}
        <g className="rhv-device rhv-switch" transform="translate(42 472)">
          <path d="m0 22 93-54 104 59-94 55L0 22Z" fill="#9AB9C8" fillOpacity=".25" stroke="#C9F1F1" strokeOpacity=".75"/>
          <path d="m0 22 0 32 103 60V82L0 22Z" fill="#18324E" stroke="#6FAFC0" strokeOpacity=".55"/>
          <path d="m103 82 94-55v32l-94 55V82Z" fill="#10243E" stroke="#8BBBD2" strokeOpacity=".55"/>
          <path d="m12 22 80-46 84 48-81 47-83-49Z" fill="#45657E" stroke="#B7E9E8" strokeOpacity=".72"/>
          {Array.from({length:8},(_,i)=><g key={i} transform={"translate("+(24+i*9.5)+" "+(18-i*5.45)+")"}><path d="m0 0 6-3.5 7 4-6 3.5L0 0Z" fill="#07172B" stroke="#B8E5E4" strokeOpacity=".65" strokeWidth=".7"/><path d="m2 0 4-2.2 4 2.2-4 2.3L2 0Z" fill="#142D48"/><circle cx="6" cy="9" r="1.5" fill="#55E5D2"/></g>)}
          <path d="m20 43 70 41" stroke="#A4D7DC" strokeOpacity=".55" strokeWidth="1"/>
          <path d="m103 82 94-55" stroke="#C6F8F0" strokeOpacity=".65" strokeWidth="1.3"/>
          <path d="m14 52 13 8" stroke="#E7C77E" strokeWidth="2" strokeLinecap="round"/>
        </g>

        {/* Independent three-unit rack, separated from the glass data-centre. */}
        <g className="rhv-device rhv-rack" transform="translate(675 252)">
          <path d="m0 15 54-31 48 28-54 32L0 15Z" fill="#A7C6D6" fillOpacity=".28" stroke="#D6F7F1" strokeOpacity=".7"/>
          <path d="M0 15v153l48 28V43L0 15Z" fill="#142D49" stroke="#82B7CA" strokeOpacity=".75" strokeWidth="1.4"/>
          <path d="m48 43 54-31v153l-54 31V43Z" fill="#0B1C34" stroke="#9BC4D9" strokeOpacity=".65" strokeWidth="1.4"/>
          <path d="m7 29 34 20v31L7 60V29ZM7 69l34 20v31L7 100V69ZM7 109l34 20v31L7 140v-31Z" fill="#213F5D" stroke="#8BCED0" strokeOpacity=".58"/>
          <path d="m54 51 39-22v31L54 82V51ZM54 91l39-22v31L54 122V91ZM54 131l39-22v31L54 162v-31Z" fill="#1A3552" stroke="#91B7D3" strokeOpacity=".52"/>
          <path d="m14 39 20 12M14 79l20 12M14 119l20 12" stroke="#B8EDE5" strokeOpacity=".6" strokeWidth="1.4"/>
          <circle cx="18" cy="59" r="2" fill="#56E4D2"/><circle cx="27" cy="64" r="2" fill="#E9C779"/>
          <circle cx="18" cy="99" r="2" fill="#56E4D2"/><circle cx="27" cy="104" r="2" fill="#E9C779"/>
          <circle cx="18" cy="139" r="2" fill="#56E4D2"/><circle cx="27" cy="144" r="2" fill="#E9C779"/>
          <path d="m0 168 48 28 54-31" stroke="#D2FFF6" strokeOpacity=".75" strokeWidth="1.5"/>
        </g>

        {/* Wireless access point with a subtle radiating signal, not a circular orbit. */}
        <g className="rhv-device rhv-access-point" transform="translate(220 76)">
          <path d="m0 21 38-22 41 24-39 23L0 21Z" fill="#D9F3F0" fillOpacity=".2" stroke="#B9F4EB" strokeOpacity=".8"/>
          <path d="m8 21 30-17 32 19-31 18L8 21Z" fill="#3E6980" fillOpacity=".65"/>
          <path d="m22 22 16-9 17 10-16 10-17-11Z" fill="#9CF7E8" fillOpacity=".62"/>
          <circle cx="39" cy="23" r="2.5" fill="#E8D18F"/>
          <path d="M39 0v-13M31-7q8-8 16 0M25-13q14-14 28 0" stroke="#8DE9E0" strokeOpacity=".68" strokeWidth="1.5" strokeLinecap="round" fill="none" className="rhv-wifi-wave"/>
        </g>

        {/* Floating web product / software engineering interface — visual language only, no readable copy. */}
        <g className="rhv-device rhv-web-studio" transform="translate(48 166)">
          <path d="m0 27 88-51 108 62-89 53L0 27Z" fill="#08182D" fillOpacity=".76" stroke="#A8E9E4" strokeOpacity=".78" strokeWidth="1.5"/>
          <path d="m0 27 0 103 107 62V91L0 27Z" fill="#102A45" stroke="#78CFCB" strokeOpacity=".62"/>
          <path d="m107 91 89-53v103l-89 51V91Z" fill="#0B2039" stroke="#91B9E6" strokeOpacity=".58"/>
          <path d="m0 27 88-51 108 62-89 53L0 27Z" fill="#183B59" fillOpacity=".92"/>
          <path d="m13 29 75-43 91 52-76 44-90-53Z" fill="#071426" stroke="#9BEDE4" strokeOpacity=".5"/>
          <path d="m25 29 0 8 77 45 0-8-77-45Z" fill="#183A56"/>
          <circle cx="33" cy="31" r="2" fill="#E8C77A"/><circle cx="41" cy="36" r="2" fill="#67E5D4"/><circle cx="49" cy="40" r="2" fill="#91AEFF"/>
          <path d="m28 53 24-14 17 10-24 14-17-10ZM76 81l25-14 0 26-25 14V81ZM28 69l36 21M28 80l25 15" stroke="#7EE9DB" strokeOpacity=".72" strokeWidth="2" strokeLinecap="round"/>
          <path d="m82 17 22-13 30 17-22 13-30-17ZM119 38l28-16 28 16-28 16-28-16Z" fill="#3D79A0" fillOpacity=".48" stroke="#9BCBEE" strokeOpacity=".45"/>
          <path d="m107 91 89-53" stroke="#D8FFF6" strokeOpacity=".62" strokeWidth="1.4"/>
          <path d="m12 128 94 55 82-47" stroke="#4CE0CF" strokeOpacity=".65" strokeWidth="2"/>
          <path d="m21 117 23 13M21 127l37 22M21 137l18 11" stroke="#E8C77A" strokeOpacity=".7" strokeWidth="1.4"/>
        </g>

        {/* AI neural intelligence sculpture: an irregular connected graph, not an orbit or badge. */}
        <g className="rhv-ai-network" transform="translate(636 104)" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path className="rhv-ai-halo" d="M17 56 34 21 70 8 101 27 121 58 105 91 70 108 36 96 17 56Z" stroke="#70EBDD" strokeWidth="15" opacity=".16"/>
          <path d="m17 56 17-35 36-13 31 19 20 31-16 33-35 17-34-12-19-40ZM34 21l36 31 31-25M17 56l53-4 35 39M36 96l34-44 35-25M70 8l0 44 0 56M17 56l19 40 69-5" stroke="#8AF4E5" strokeOpacity=".72" strokeWidth="1.6"/>
          <path d="m17 56 53-4 31 39M34 21l71 70M36 96l65-69" stroke="#9CB6FF" strokeOpacity=".55" strokeWidth="1.2" strokeDasharray="3 5"/>
          <g className="rhv-ai-nodes">
            <circle cx="17" cy="56" r="4.5" fill="#8AF4E5"/><circle cx="34" cy="21" r="3.5" fill="#AFC4FF"/>
            <circle cx="70" cy="8" r="4" fill="#E8C77A"/><circle cx="101" cy="27" r="4.5" fill="#8AF4E5"/>
            <circle cx="121" cy="58" r="3.8" fill="#AFC4FF"/><circle cx="105" cy="91" r="4.5" fill="#8AF4E5"/>
            <circle cx="70" cy="108" r="3.5" fill="#E8C77A"/><circle cx="36" cy="96" r="4" fill="#AFC4FF"/>
            <circle cx="70" cy="52" r="7" fill="#C5FFF5" stroke="#59DCCB" strokeWidth="2"/>
          </g>
          <path className="rhv-ai-scan" d="M8 75 70 52l61 10" stroke="#E8C77A" strokeWidth="1.8" strokeDasharray="2 7"/>
        </g>

        {/* Layered fiber trunks and moving optical packets add depth and a clear network story. */}
        <g className="rhv-fiber-network" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path className="rhv-fiber-shadow" d="M92 520 176 470 244 510 282 488 457 590 620 495 700 540 760 505" />
          <path className="rhv-fiber-line rhv-fiber-a" d="M92 520 176 470 244 510 282 488 457 590 620 495 700 540 760 505" />
          <path className="rhv-fiber-line rhv-fiber-b" d="M110 535 190 488 250 523 300 494 457 585 614 505 694 548" />
          <path className="rhv-fiber-line rhv-fiber-c" d="M580 100 625 126 662 104 708 130 744 109" />
          <path className="rhv-fiber-line rhv-fiber-d" d="M83 360 128 334 169 358 205 337 242 359" />
          <path className="rhv-fiber-pulse" d="M92 520 176 470 244 510 282 488 457 590 620 495 700 540 760 505" />
          <path className="rhv-fiber-pulse rhv-fiber-pulse-alt" d="M580 100 625 126 662 104 708 130 744 109" />
        </g>
        <g className="rhv-architecture-details" fill="none" strokeLinecap="round">
          <path d="m250 226 18-11 0 202-18-11M671 222l17-10v194l-17 10" stroke="#C8F6F0" strokeOpacity=".22" strokeWidth="2"/>
          <path d="m266 214 0 203M678 212v194" stroke="#E8FFF9" strokeOpacity=".18" strokeDasharray="2 7"/>
          <path d="m205 572 252 147 264-157" stroke="#6CE7D6" strokeOpacity=".16" strokeWidth="1.5"/>
          <path d="m226 583 231 135 241-143" stroke="#D6B86F" strokeOpacity=".2" strokeWidth="1"/>
        </g>

        {/* Soft volumetric light ribbons — flowing diagonally through the scene, never forming orbits. */}
        <g className="rhv-volumetric" fill="none" strokeLinecap="round">
          <path className="rhv-ribbon-glow" d="M58 300 C150 205 194 188 278 218 S420 300 500 248 630 150 760 194"/>
          <path className="rhv-ribbon rhv-ribbon-teal" d="M58 300 C150 205 194 188 278 218 S420 300 500 248 630 150 760 194"/>
          <path className="rhv-ribbon rhv-ribbon-blue" d="M90 570 C190 492 240 476 330 520 S480 602 570 545 680 465 758 480"/>
          <path className="rhv-ribbon rhv-ribbon-gold" d="M125 160 C195 116 238 124 290 160 S385 222 438 196 540 122 605 140"/>
          <path className="rhv-ribbon-glow rhv-ribbon-low" d="M90 570 C190 492 240 476 330 520 S480 602 570 545 680 465 758 480"/>
        </g>
        <g className="rhv-atmospheric-points">
          {Array.from({length:18},(_,i)=><circle key={i} cx={70+(i*83)%660} cy={95+(i*47)%470} r={i%4===0?2.2:1.15} fill={i%5===0?"#E8C77A":"#9AF4E7"} className="rhv-dust" style={{animationDelay:(i*-.63)+"s",animationDuration:(5.5+(i%5)*1.2)+"s"}}/>)}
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
