import { pine, randomSource, ridge, stars } from './landscape';

const fir = pine(847, 22);
const sky = stars(56, 1830);
const far = ridge(712, 73, x => 441 - Math.abs(x - 510) * .16 + Math.sin(x / 54) * 16);
const near = ridge(211, 108, x => 517 - Math.abs(x - 477) * .14 + Math.cos(x / 69) * 22);
const random = randomSource(820);
const grove = Array.from({ length: 15 }, (_, i) =>
    `translate(${i * 42} ${Math.round(random() * 28)}) scale(${.4 + random() * .5})`);

export default function MoonlitGlade() {
    return (
        <>
            <defs>
                <radialGradient id="oak-sky" gradientUnits="userSpaceOnUse" cx="485" cy="330" r="1095">
                    <stop stopColor="#a0edf2" /><stop offset=".16" stopColor="#488fbd" /><stop offset=".38" stopColor="#244876" />
                    <stop offset=".63" stopColor="#182954" /><stop offset="1" stopColor="#07132d" />
                </radialGradient>
                <linearGradient id="oak-sunrise" gradientUnits="userSpaceOnUse" x2="0" y1="-196" y2="462">
                    <stop stopColor="#385787" /><stop offset=".48" stopColor="#95bce0" />
                    <stop offset=".78" stopColor="#ffc5a1" /><stop offset="1" stopColor="#ffedb4" />
                </linearGradient>
                <radialGradient id="oak-halo">
                    <stop stopColor="#fffef3" /><stop offset=".21" stopColor="#d8ffff" stopOpacity=".72" />
                    <stop offset=".56" stopColor="#89f3ff" stopOpacity=".22" /><stop offset="1" stopColor="#82d5ff" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="oak-haze">
                    <stop stopColor="#bcf8fb" stopOpacity=".82" /><stop offset=".58" stopColor="#79d6f3" stopOpacity=".32" />
                    <stop offset="1" stopColor="#5dc2ee" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="oak-shaft" x2="0" y2="1">
                    <stop stopColor="#eaffff" stopOpacity=".53" /><stop offset="1" stopColor="#98f4f9" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="oak-earth" x2="0" gradientUnits="userSpaceOnUse" y1="488" y2="819">
                    <stop stopColor="#32687b" /><stop offset=".32" stopColor="#174254" />
                    <stop offset=".64" stopColor="#0f283f" /><stop offset="1" stopColor="#061226" />
                </linearGradient>
                <linearGradient id="oak-trail" x2=".12" y2="1">
                    <stop stopColor="#bdf6ff" /><stop offset=".24" stopColor="#518ba5" />
                    <stop offset=".54" stopColor="#30465e" /><stop offset="1" stopColor="#11162f" />
                </linearGradient>
                <g id="oak-fir"><path d="M-5 0L0-300 5 0Z" /><path d={fir} /></g>
                <g id="oak-grove">
                    {grove.map(pose => <use key={pose} href="#oak-fir" transform={pose} />)}
                </g>
                <path id="oak-star" d="M0-10Q1-1 7 0Q1 1 0 10Q-1 1-7 0Q-1-1 0-10Z" />
            </defs>
            <rect x="-560" y="-1700" width="2720" height="2460" fill="url(#oak-sky)" />
            <path d={sky} stroke="#e6faff" strokeLinecap="round" strokeWidth="1.8" opacity=".8" />
            <g transform="translate(456 236)">
                <circle r="320" fill="url(#oak-halo)" opacity=".52" />
                <circle r="170" fill="url(#oak-halo)" />
                <circle r="54" fill="#fffde5" stroke="#edffff" strokeWidth="3" />
                <circle r="61" fill="none" stroke="#fffcef" opacity=".22" />
                <path fill="#bdd9e1" opacity=".48" d="M-49-8Q-47-30-21-43L-7-36-10-22-28-18-24-7-39 6ZM14 39L3 23 12 10 26 13 39 23 29 35Z" />
            </g>
            {[[340, 211], [537, 141], [579, 288], [384, 317], [1230, 264], [1351, 199], [1421, 291]].map(([x, y], i) => (
                <g key={x} transform={`translate(${x} ${y})`}>
                    <use href="#oak-star" fill="#fffbd1" className="forest-twinkle" style={{ animationDelay: -i * .94 + 's' }} />
                </g>
            ))}
            <path fill="#daf9ff" opacity=".19" className="forest-cloud" d="M-60 149Q113 153 239 205T523 276Q292 252 97 187ZM314 318Q511 276 727 259L572 291Z" />
            <g className="oak-morning">
                <rect x="-560" y="-1700" width="2720" height="2460" fill="url(#oak-sunrise)" />
                <circle cx="459" cy="411" r="224" fill="url(#oak-gold)" />
                <circle cx="459" cy="411" r="36" fill="#fffbd1" />
            </g>
            <path d={far} fill="#295583" />
            <ellipse fill="url(#oak-haze)" cx="529" cy="428" rx="481" ry="129" />
            <path d={near} fill="#163c61" />
            <ellipse fill="url(#oak-haze)" cx="1260" cy="392" rx="446" ry="214" opacity=".59" />
            <g fill="#102e50">
                <use href="#oak-grove" transform="translate(-320 533) scale(1.1 1.35)" />
                <use href="#oak-grove" transform="translate(1127 534) scale(1.57 1.38)" />
                <use href="#oak-fir" transform="translate(347 544) scale(.8 .84)" />
                <use href="#oak-fir" transform="translate(590 543) scale(.7 .8)" />
                <use href="#oak-fir" transform="translate(650 542) scale(1.13)" />
            </g>
            <ellipse cx="520" cy="493" rx="802" ry="106" fill="url(#oak-haze)" />
            <g fill="#0b213f">
                <use href="#oak-fir" transform="translate(77 567) scale(1.9 2.3)" />
                <use href="#oak-fir" transform="translate(209 581) scale(1.49 1.72)" />
                <use href="#oak-fir" transform="translate(300 566) scale(.94)" />
                <use href="#oak-fir" transform="translate(1430 595) scale(1.4 1.58)" />
                <use href="#oak-fir" transform="translate(1550 561) scale(2.4 2.7)" />
            </g>
            <path fill="url(#oak-earth)" d="M-530 344Q-123 374 117 455T469 509Q768 472 1055 525Q1260 533 1470 469T2160 367V2260H-530Z" />
            <path d="M482 507C327 534 405 560 319 585S302 638 431 670S775 744 546 884H1150C1023 727 742 673 551 636S342 602 423 567S389 532 501 506Z" fill="url(#oak-trail)" opacity=".78" />
            <path fill="#7fb6c3" opacity=".34" d="M309 619l72 17-46-6ZM393 550l-27 28 34-26ZM442 654l117 12-54 8ZM488 631l43 5-64-12Z" />
            <path className="moon-rays" fill="url(#oak-shaft)" opacity=".49" d="M423 240L43 743H298L464 236ZM477 221L357 716H489ZM489 235L566 684H884Z" />
            <g className="forest-fog">
                <ellipse cx="449" cy="516" rx="630" ry="64" fill="url(#oak-haze)" opacity=".8" />
                <ellipse cx="1266" cy="499" rx="476" ry="77" fill="url(#oak-haze)" opacity=".54" />
            </g>
        </>
    );
}
