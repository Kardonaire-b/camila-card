import { memo } from 'react';

export const Stationery = memo(function Stationery() {
    return (
        <>
            <defs>
                <path id="letter-star" d="M0-13Q2-2 10 0Q1 1 0 13Q-2 2-10 0Q-1 1 0-13" />
                <radialGradient id="letter-ivory" cx=".3" cy=".4" r=".82">
                    <stop stopColor="#fffde3" /><stop offset=".51" stopColor="#ffedc2" />
                    <stop offset=".83" stopColor="#f2d098" /><stop offset="1" stopColor="#daa66e" />
                </radialGradient>
                <linearGradient id="letter-gilt">
                    <stop stopColor="#a65b2c" /><stop offset=".35" stopColor="#e19d44" />
                    <stop offset=".72" stopColor="#a4502b" /><stop offset="1" stopColor="#ca843c" />
                </linearGradient>
                <g id="letter-corner" fill="url(#letter-gilt)">
                    <path d="M23 25C64 37 9 6 59 20Q38 19 53 38Q32 27 25 65C34 29 8 56 23 25" />
                    <path d="M46 46Q69 27 94 31Q76 41 46 46Q40 72 30 83Q28 61 46 46M41 49Q30 50 28 68Q37 61 41 49" />
                    <path d="M45 44Q58 23 73 23Q62 38 45 44M27 78L31 91 26 99 23 91Z" />
                    <use href="#letter-star" transform="translate(60 57) scale(.69)" />
                </g>
                <path id="letter-pine" d="M0 0L-1-5H-14L-6-15H-11L-4-26H-8L0-45 8-26H4L11-15H6L14-5H1L2 0Z" />
                <g id="letter-vignette" fill="#846549">
                    <path d="M-110 0Q-74-9-39-5T31-6Q63-10 110 0Q30-3 0 1Q-41-4-110 0" />
                    <use href="#letter-pine" transform="translate(-79 -2) scale(.63)" />
                    <use href="#letter-pine" transform="translate(-60 -4) scale(.93)" />
                    <use href="#letter-pine" transform="translate(-39 -3) scale(.53)" />
                    <path d="M-20-4V-26L0-42 20-26V-3Z" />
                    <path d="M-27-25L0-50 14-37V-46H19V-33L27-25H19L0-41-19-25Z" />
                    <rect x="-6" y="-28" width="12" height="14" fill="#ffdc74" />
                    <path d="M0-28V-14M-6-21H6" stroke="#805037" strokeWidth="2" />
                    <use href="#letter-pine" transform="translate(40 -2) scale(1.1)" />
                    <use href="#letter-pine" transform="translate(61 -3) scale(.8)" />
                    <use href="#letter-pine" transform="translate(76 -2) scale(.49)" />
                </g>
            </defs>
            <path d="M5 7L590 2 596 451 358 454 354 451 351 455 10 458Z" fill="#9b5e3f" />
            <path d="M3 3L106 4 110 7 116 4 591 2 594 192 589 198 595 199 598 448 443 450 435 447 431 451 8 454 5 309 10 301 5 298Z" fill="url(#letter-ivory)" />
            <g stroke="url(#letter-gilt)" fill="none" strokeWidth="1.5">
                <path d="M24 105V355M576 105V355M82 24H227M373 24H518M84 433H185M415 433H516" />
                <path d="M31 115V344M569 115V344M101 31H213M387 31H499M90 426H177M423 426H510" opacity=".56" />
                <path d="M234 24Q261 29 288 26M312 26Q339 29 366 24" />
            </g>
            <use href="#letter-corner" />
            <use href="#letter-corner" transform="translate(600 0) scale(-1 1)" />
            <use href="#letter-corner" transform="translate(0 456) scale(1 -1)" />
            <use href="#letter-corner" transform="translate(600 456) scale(-1)" />
            <g fill="#b06733">
                <use href="#letter-star" transform="translate(300 28) scale(1.42)" />
                <use href="#letter-star" transform="translate(277 30) scale(.57)" />
                <use href="#letter-star" transform="translate(323 30) scale(.57)" />
            </g>
            <g fill="#a76232" opacity=".14" transform="translate(0 138) scale(1 .67)">
                <path d="M62 379Q103 367 125 375L181 350 214 365 242 346 304 372 338 367 409 346 451 371 467 364 543 387Q419 364 326 397L266 396Q175 362 62 379" />
                <path d="M88 394Q159 371 234 393Q294 417 353 396T515 392Q410 393 378 411Q324 426 241 409T88 394" />
            </g>
            <use href="#letter-vignette" transform="translate(300 432) scale(.88 .7)" />
            <g fill="#c27b2a">
                <use href="#letter-star" transform="translate(269 407) scale(.62)" />
                <use href="#letter-star" transform="translate(316 400) scale(.48)" />
                <use href="#letter-star" transform="translate(368 408) scale(.56)" />
            </g>
        </>
    );
});

export const Quill = memo(function Quill() {
    return (
        <g className="letter-quill">
            <defs>
                <linearGradient id="plume-silk" x1="0" y1=".05" x2=".88" y2=".74">
                    <stop stopColor="#66a3c6" /><stop offset=".18" stopColor="#a5dfeb" />
                    <stop offset=".46" stopColor="#fff5cf" /><stop offset=".72" stopColor="#eab67d" />
                    <stop offset="1" stopColor="#955367" />
                </linearGradient>
                <path id="plume" d="M83-6Q114-72 173-87L150-62 190-91Q242-114 288-109L269-94 299-110Q363-112 418-96Q372-82 345-53L310-48 332-42Q264 10 192 5L214-7 180 6Q135 8 83-6" />
            </defs>
            <g transform="rotate(-27)">
                <use href="#plume" transform="translate(12 22)" fill="#180d21" opacity=".26" />
                <use href="#plume" fill="url(#plume-silk)" stroke="#f8e9b4" strokeWidth="1.4" />
                <path fill="#5993b0" opacity=".31" d="M89-6Q230-83 410-95Q372-82 345-53L310-48 332-42Q264 10 192 5L214-7 180 6Q135 8 89-6" />
                {Array.from({ length: 16 }, (_, i) => {
                    const x = 110 + i * 13;
                    const y = -10 - i * 6.1 + i * i * .116;
                    return <path key={x} d={`M${x + 20} ${y - 30}l-20 30 49 ${9 + (i % 3) * 4}`}
                        stroke="#795568" strokeWidth="1.4" opacity=".38" fill="none" />;
                })}
                <path d="M13-2C144-3 172-68 398-94Q210-73 121-10Q89 5 12 4Z" fill="#663c3a" />
                <path d="M9-3Q74-4 95-12Q275-92 400-94Q266-85 97-5Q64 4 11 4Z" fill="#fff3bb" />
                <path d="M0 0L29-12 48-5V5L29 11Z" fill="url(#desk-gold)" stroke="#663726" strokeWidth="1.4" />
                <path d="M0 0H24M23-2L26 0 23 2Z" stroke="#221b2f" strokeWidth="2" />
                <path d="M53-6L54 5M60-7L61 4" stroke="#af6026" strokeWidth="4" />
            </g>
            <path className="quill-bead" fill="#192543" d="M1-1Q10 10 3 13Q-6 14 1-1" />
        </g>
    );
});

export function Blot() {
    return (
        <g transform="translate(320 217)" fill="#162342">
            <ellipse className="letter-drop" ry="11" rx="8" />
            <g className="letter-blot">
                <path d="M-47-12Q-43-23-30-22C-22-38-1-30 5-41Q13-53 17-35C37-43 33-16 50-21Q71-23 60-7C46 7 75 25 43 20Q34 17 27 30C18 49-1 31-16 40Q-31 48-33 31C-34 21-60 32-54 9Q-47 5-61-1Q-67-12-47-12Z" />
                <path d="M-27-14Q-19-25-7-22M2-24L7-26" fill="none" stroke="#7184a7" strokeLinecap="round" strokeWidth="3" />
                <circle cx="67" cy="-30" r="4" /><circle cx="79" cy="-28" r="2" /><circle cx="99" cy="-42" r="3" />
                <ellipse cx="77" cy="-10" rx="8" ry="5" /><circle cx="64" cy="24" r="2.6" />
            </g>
        </g>
    );
}

export function Drafts() {
    return (
        <>
            <defs>
                <g id="letter-scrap">
                    <ellipse cy="31" rx="101" ry="52" fill="url(#desk-shade)" />
                    <path d="M-62-5L-48-44-22-47-9-64 18-49 39-52 57-26 53-11 66 7 55 20 56 39 23 51-4 45-29 57-58 28-49 9Z" fill="#d49e68" />
                    <path d="M-62-5L-48-44-22-47-35-1ZM-22-47L-9-64 18-49 3-21ZM3-21L39-52 57-26 31-30 23 7ZM-35-1L3-21 9 19-15 4-45 12ZM-58 28L-15 4-29 57Z" fill="#fff0ba" />
                    <path d="M-49 9L-35-1-22-47 3-21-23-28-27-12ZM-15 4L9 19 22 50-4 45 0 22ZM23 7L53-11 66 7 43-2 15 27Z" fill="#a66a4c" />
                    <path d="M18-49L39-52 3-21ZM31-30L57-26 53-11 23 7ZM-29 57L-15 4 0 22-4 45ZM-48-44L-35-1-62-5Z" fill="#f2c884" />
                    <path d="M-43-28L-39-17M-40-32L-36-22M-13-49L-3-36 6-39M29-23L42-20M-18-1L-1-9M-19 3L-10 0" stroke="#5c3d39" strokeWidth="2" fill="none" />
                </g>
            </defs>
            <g transform="translate(489 501) rotate(-16)"><use href="#letter-scrap" className="letter-scrap" /></g>
            <g transform="translate(1210 512) rotate(16)">
                <g className="letter-scrap letter-second">
                    <ellipse cy="30" rx="103" ry="39" fill="url(#desk-shade)" />
                    <path fill="#c2865a" d="M-73 9L-52-30-26-21 0-42 25-32 29-35 42-20 68-9 61 4 76 21 30 33 14 28-12 41-36 24-57 27Z" />
                    <path fill="#ffe8ac" d="M-73 9L-52-30-26-21-40-3ZM-40-3L0-42 25-32-9 11ZM22 4L42-20 68-9 61 4 35-2ZM-36 24L-9 11 14 28-12 41Z" />
                    <path fill="#95513f" d="M-52-30L-37-11-40-3ZM-9 11L25-32 8 6 22 4ZM22 4L35-2 30 33ZM-57 27L-40-3-36 24Z" />
                    <path fill="#f2bb78" d="M30 33L61 4 76 21ZM-73 9L-40-3-57 27Z" />
                    <path stroke="#725054" strokeWidth="2" d="M-20-8L1-26M-17-4L-5-14M42-8L57-5M-23 24L-11 19" />
                </g>
            </g>
        </>
    );
}
