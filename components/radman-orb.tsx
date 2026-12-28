"use client";

const particles = [
  [92, 116, 2.2], [158, 74, 1.4], [248, 112, 1.8], [566, 104, 2],
  [624, 188, 1.5], [592, 432, 2.1], [510, 530, 1.4], [164, 490, 1.8],
  [76, 380, 1.5], [302, 42, 1.2], [438, 74, 1.3], [662, 326, 1.5],
];

export default function RadmanOrb() {
  return (
    <div className="radman-visual-hero" role="img" aria-label="تصویر انتزاعی سه‌بعدی از هفت جریان فناوری که در یک ساختار یکپارچه به هم می‌رسند">
      <div className="rvh-atmosphere" aria-hidden="true" />
      <svg className="rvh-artwork" viewBox="0 0 700 620" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="rvh-cyan" x1="120" y1="80" x2="520" y2="500" gradientUnits="userSpaceOnUse"><stop stopColor="#B6FFF3"/><stop offset=".38" stopColor="#28D7C5"/><stop offset="1" stopColor="#087F91"/></linearGradient>
          <linearGradient id="rvh-blue" x1="180" y1="40" x2="560" y2="520" gradientUnits="userSpaceOnUse"><stop stopColor="#D6E8FF"/><stop offset=".42" stopColor="#628BFF"/><stop offset="1" stopColor="#283E9D"/></linearGradient>
          <linearGradient id="rvh-gold" x1="240" y1="120" x2="550" y2="490" gradientUnits="userSpaceOnUse"><stop stopColor="#FFF1B6"/><stop offset=".45" stopColor="#E4B95F"/><stop offset="1" stopColor="#9A7137"/></linearGradient>
          <linearGradient id="rvh-glass" x1="230" y1="170" x2="470" y2="470" gradientUnits="userSpaceOnUse"><stop stopColor="#D8FFF8" stopOpacity=".82"/><stop offset=".35" stopColor="#53D8CF" stopOpacity=".34"/><stop offset="1" stopColor="#244A83" stopOpacity=".12"/></linearGradient>
          <radialGradient id="rvh-core" cx="0" cy="0" r="1" gradientTransform="matrix(110 95 -95 110 348 286)" gradientUnits="userSpaceOnUse"><stop stopColor="#DFFFF9"/><stop offset=".2" stopColor="#61E7D7"/><stop offset=".58" stopColor="#147E98"/><stop offset="1" stopColor="#101F50"/></radialGradient>
          <filter id="rvh-blur"><feGaussianBlur stdDeviation="25"/></filter>
          <filter id="rvh-shadow" x="30" y="20" width="640" height="580" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="18"/></filter>
          <filter id="rvh-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>
        </defs>

        <ellipse cx="355" cy="330" rx="226" ry="192" fill="#087F91" fillOpacity=".15" filter="url(#rvh-blur)"/>
        <ellipse cx="365" cy="332" rx="168" ry="146" fill="#4565D9" fillOpacity=".12" filter="url(#rvh-blur)"/>

        {/* Seven sculptural flows — deliberately no orbit rings, labels or cards. */}
        <g className="rvh-flow rvh-flow-a">
          <path d="M337 300C273 239 223 160 248 91C269 34 333 55 357 111C384 174 364 236 337 300Z" fill="url(#rvh-blue)" fillOpacity=".72"/>
          <path d="M337 300C273 239 223 160 248 91C269 34 333 55 357 111" stroke="#D7E8FF" strokeOpacity=".72" strokeWidth="2"/>
          <path d="M337 300C296 223 278 144 297 93" stroke="white" strokeOpacity=".25" strokeWidth="1.5"/>
        </g>
        <g className="rvh-flow rvh-flow-b">
          <path d="M357 291C381 204 423 116 486 111C543 107 554 168 511 217C468 267 406 282 357 291Z" fill="url(#rvh-cyan)" fillOpacity=".68"/>
          <path d="M357 291C381 204 423 116 486 111C543 107 554 168 511 217" stroke="#C9FFF4" strokeOpacity=".68" strokeWidth="2"/>
          <path d="M357 291C420 231 466 187 516 179" stroke="white" strokeOpacity=".22" strokeWidth="1.5"/>
        </g>
        <g className="rvh-flow rvh-flow-c">
          <path d="M371 309C460 267 555 253 603 299C641 336 608 391 548 393C482 395 418 346 371 309Z" fill="url(#rvh-blue)" fillOpacity=".66"/>
          <path d="M371 309C460 267 555 253 603 299C641 336 608 391 548 393" stroke="#D6E2FF" strokeOpacity=".65" strokeWidth="2"/>
          <path d="M371 309C459 303 536 315 592 344" stroke="white" strokeOpacity=".22" strokeWidth="1.5"/>
        </g>
        <g className="rvh-flow rvh-flow-d">
          <path d="M363 330C420 394 458 480 417 527C383 566 325 534 319 474C312 416 341 363 363 330Z" fill="url(#rvh-gold)" fillOpacity=".72"/>
          <path d="M363 330C420 394 458 480 417 527C383 566 325 534 319 474" stroke="#FFF0C0" strokeOpacity=".72" strokeWidth="2"/>
          <path d="M363 330C386 408 390 475 365 525" stroke="white" strokeOpacity=".24" strokeWidth="1.5"/>
        </g>
        <g className="rvh-flow rvh-flow-e">
          <path d="M339 335C271 407 195 460 135 424C82 392 103 330 161 307C222 282 292 315 339 335Z" fill="url(#rvh-cyan)" fillOpacity=".65"/>
          <path d="M339 335C271 407 195 460 135 424C82 392 103 330 161 307" stroke="#C5FFF5" strokeOpacity=".68" strokeWidth="2"/>
          <path d="M339 335C255 354 183 371 119 365" stroke="white" strokeOpacity=".22" strokeWidth="1.5"/>
        </g>
        <g className="rvh-flow rvh-flow-f">
          <path d="M330 311C245 296 153 261 137 196C123 139 180 109 226 148C275 189 306 257 330 311Z" fill="url(#rvh-gold)" fillOpacity=".55"/>
          <path d="M330 311C245 296 153 261 137 196C123 139 180 109 226 148" stroke="#FFF0C0" strokeOpacity=".62" strokeWidth="2"/>
          <path d="M330 311C250 266 193 215 160 164" stroke="white" strokeOpacity=".2" strokeWidth="1.5"/>
        </g>
        <g className="rvh-flow rvh-flow-g">
          <path d="M367 318C448 355 520 414 506 476C493 536 429 541 397 488C364 434 366 367 367 318Z" fill="url(#rvh-cyan)" fillOpacity=".54"/>
          <path d="M367 318C448 355 520 414 506 476C493 536 429 541 397 488" stroke="#C7FFF4" strokeOpacity=".64" strokeWidth="2"/>
          <path d="M367 318C421 395 458 452 461 514" stroke="white" strokeOpacity=".2" strokeWidth="1.5"/>
        </g>

        {/* Faceted luminous core, not a circular device or diagram. */}
        <g className="rvh-prism">
          <path d="M350 205 421 247 430 330 365 392 288 356 274 271 350 205Z" fill="#020D25" fillOpacity=".48" filter="url(#rvh-shadow)"/>
          <path d="M350 198 420 239 430 320 365 386 289 349 276 266 350 198Z" fill="url(#rvh-core)" stroke="#B7FFF1" strokeOpacity=".68" strokeWidth="1.5"/>
          <path d="M350 198 350 290 276 266 350 198Z" fill="#DFFFF9" fillOpacity=".36"/>
          <path d="M350 198 420 239 350 290V198Z" fill="#8CF6E8" fillOpacity=".34"/>
          <path d="M420 239 430 320 350 290 420 239Z" fill="#4268D5" fillOpacity=".42"/>
          <path d="M430 320 365 386 350 290 430 320Z" fill="#071C50" fillOpacity=".55"/>
          <path d="M365 386 289 349 350 290 365 386Z" fill="#0B6D82" fillOpacity=".62"/>
          <path d="M289 349 276 266 350 290 289 349Z" fill="#C5FFF4" fillOpacity=".25"/>
          <path d="M350 198 350 290 365 386M276 266 350 290 430 320M289 349 350 290 420 239" stroke="#E2FFF8" strokeOpacity=".45" strokeWidth="1"/>
          <path d="M350 219 400 249 407 310 362 356 307 331 297 272 350 219Z" stroke="white" strokeOpacity=".25" strokeWidth="1"/>
          <path d="M329 269 350 255 371 269 371 306 350 321 329 306V269Z" fill="#E4FFFA" fillOpacity=".12" stroke="#D2FFF6" strokeOpacity=".72"/>
          <path d="m337 279 13-8 13 8v17l-13 8-13-8v-17Z" fill="#BFFFF2" fillOpacity=".35"/>
        </g>

        {/* Fine light trails and floating particles. */}
        <g className="rvh-trails" strokeLinecap="round">
          <path d="M70 282C131 246 175 243 223 260" stroke="#62DCCF" strokeOpacity=".5" strokeWidth="1.2" strokeDasharray="2 8"/>
          <path d="M470 92C518 121 551 151 579 203" stroke="#7C9BFF" strokeOpacity=".52" strokeWidth="1.2" strokeDasharray="2 8"/>
          <path d="M545 454C497 474 467 484 430 479" stroke="#E6C16D" strokeOpacity=".55" strokeWidth="1.2" strokeDasharray="2 8"/>
          <path d="M173 490C211 457 239 431 265 402" stroke="#61DCCF" strokeOpacity=".45" strokeWidth="1.2" strokeDasharray="2 8"/>
        </g>
        {particles.map(([cx, cy, r], index) => <circle key={index} className="rvh-particle" cx={cx} cy={cy} r={r} fill={index % 3 === 0 ? "#E9C978" : "#8BE9DF"} style={{ animationDelay: `${index * -0.47}s` }} />)}
        <circle cx="350" cy="290" r="120" fill="#39D8C6" fillOpacity=".08" filter="url(#rvh-soft)"/>
      </svg>
      <span className="rvh-light rvh-light-one" aria-hidden="true" />
      <span className="rvh-light rvh-light-two" aria-hidden="true" />
      <span className="rvh-light rvh-light-three" aria-hidden="true" />
    </div>
  );
}
