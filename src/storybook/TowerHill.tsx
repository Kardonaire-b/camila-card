import { memo } from 'react';
import { pine, randomSource, ridge, stars } from './landscape';
import OldBeacon from './OldBeacon';

const sprig = pine(742, 16);
const far = ridge(193, 27, x => 132 + 61 * Math.cos(x / 154) + 21 * Math.sin(x / 78), -1400, 1400);
const near = ridge(269, 52, x => 238 + 74 * Math.cos(x / 170) - 37 * Math.sin(x / 54), -1400, 1400);
const sky = stars(623, 1490);
const rand = randomSource(451);
const pines = Array.from({ length: 53 }, (_, i) => {
    const x = (i - 26) * 48 + rand() * 32;
    const y = 526 - Math.min(283, Math.abs(x * .26)) + 62 * Math.sin(x / 98);
    return `translate(${Math.round(x)} ${Math.round(y)}) scale(${(.22 + rand() * .59).toFixed(2)})`;
});
const rocks = Array.from({ length: 52 }, (_, i) => {
    const x = (i % 2 ? -1 : 1) * (146 + rand() * 550);
    const y = 461 + (Math.abs(x) - 96) * .33 + rand() * 39;
    const s = .38 + rand() * 1.13;
    return `translate(${Math.round(x)} ${Math.round(y)}) scale(${i % 2 ? -s : s} ${s})`;
});
const grass = Array.from({ length: 135 }, (_, i) => {
    const x = Math.round((i % 2 ? -1 : 1) * (108 + rand() * 527));
    const y = Math.round(455 + (Math.abs(x) - 96) * .33 + rand() * 54);
    const h = Math.round(rand() * 18 + 5);
    return `M${x} ${y}l-6 -${h} 7 8 4 -12 -2 ${h + 4}Z`;
}).join('');

export const ValleySky = memo(function ValleySky({ moon }: { moon: number }) {
    return (
        <>
            <defs>
                <linearGradient id="hill-night" gradientUnits="userSpaceOnUse" x2="0" y1="-510" y2="253">
                    <stop stopColor="#02081e" /><stop offset=".32" stopColor="#162551" /><stop offset=".57" stopColor="#38669a" />
                    <stop offset=".79" stopColor="#78c4d2" /><stop offset="1" stopColor="#d6dbc4" />
                </linearGradient>
                <radialGradient id="hill-halo">
                    <stop stopColor="#fffbd4" /><stop offset=".2" stopColor="#d1ffff" stopOpacity=".78" />
                    <stop offset=".49" stopColor="#91e9ff" stopOpacity=".23" /><stop offset="1" stopColor="#7fc1ff" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="hill-mist">
                    <stop stopColor="#c5e8f1" stopOpacity=".89" /><stop offset=".6" stopColor="#85cce3" stopOpacity=".55" />
                    <stop offset="1" stopColor="#76b9da" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="hill-cloud" x2=".1" y2="1">
                    <stop stopColor="#aecfee" /><stop offset=".21" stopColor="#6488b6" /><stop offset="1" stopColor="#728bc5" stopOpacity="0" />
                </linearGradient>
                <path id="hill-bank" d="M-367 20Q-302 12-226 3Q-194-20-146-21Q-92-69-15-51Q50-49 106-21Q147-24 201-4Q240 2 326 9Q196 21 55 19Q-69 36-367 20" />
                <path id="reply-star" d="M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10Z" />
                <g id="hill-fir"><path d="M-5 0L0-300 5 0Z" /><path d={sprig} /></g>
            </defs>
            <rect x="-1600" y="-2500" width="3200" height="5200" fill="url(#hill-night)" />
            <g stroke="#dbf3ff" strokeWidth="1.8" strokeLinecap="round" opacity=".77">
                <path d={sky} transform="translate(-800 -286)" /><path d={sky} transform="translate(-800 -1056)" />
            </g>
            <g transform={`translate(${moon} -142)`}>
                <circle r="336" fill="url(#hill-halo)" />
                <circle r="65" fill="#fffee3" />
                <path fill="#cee0da" opacity=".63" d="M-59-4Q-47-52-15-55L-12-44-28-33-31-19-45-23ZM-30 16L-19 11-7 20-14 37-24 32ZM27-31L39-25 44-4 26-9ZM19 51L34 31 49 32 37 44Z" />
                <g fill="#fff" opacity=".58">
                    <path className="forest-cloud" d="M-212 26Q-32 8 124 17Q43 26-212 26M-152 36Q-22 22 10 36Z" />
                </g>
            </g>
            <g className="forest-cloud" fill="url(#hill-cloud)" opacity=".71">
                <use href="#hill-bank" transform="translate(-642 -83) scale(1.55 .92)" />
                <use href="#hill-bank" transform="translate(544 -161) scale(1.64 1.25)" />
                <use href="#hill-bank" transform="translate(267 -37) scale(1.32 .35)" />
                <use href="#hill-bank" transform="translate(-54 28) scale(-1.19 .4)" />
            </g>
            {[[121,-258],[157,-135],[277,-225],[-151,-236],[-492,-38],[429,-92],[-86,-83]].map(([x, y], i) => (
                <use key={x} href="#reply-star" x={x} y={y} fill="#fffee1" className="forest-twinkle" style={{ animationDelay: i * -.7 + 's' }} />
            ))}
            <path fill="#527fa2" d="M-1400 95L-1013-64-896 11-643-13-595 14-408 106-344 77-188 145 55 66 129 109 421-25 540 36 631-3 765 13 1011-62 1400 93V452H-1400Z" />
            <path fill="#b3dae0" d="M-700-7L-643-13-595 14-640 2-655 15-659 1ZM303 29L421-25 533 32 446 3 427 7 419-13 381 17 388 4Z" />
            <path d={far} fill="#386285" />
            <ellipse cx="-74" cy="173" rx="1141" ry="99" fill="url(#hill-mist)" />
            <path d={near} fill="#274c6a" />
            <ellipse cx="198" cy="278" rx="1130" ry="110" fill="url(#hill-mist)" />
            <g fill="#153654">{pines.map(p => <use key={p} href="#hill-fir" transform={p} />)}</g>
            <path fill="#132e49" d="M-1400 140Q-692 384 0 428Q900 395 1400 140V2700H-1400Z" />
            <g className="forest-fog">
                <ellipse cx="-426" cy="300" rx="664" ry="84" fill="url(#hill-mist)" opacity=".59" />
                <ellipse cx="518" cy="342" rx="719" ry="70" fill="url(#hill-mist)" opacity=".54" />
            </g>
        </>
    );
});

function Vegetation() {
    return (
        <defs>
            <linearGradient id="hill-earth" gradientUnits="userSpaceOnUse" x2="0" y1="428" y2="1014">
                <stop stopColor="#618e72" /><stop offset=".13" stopColor="#235359" /><stop offset=".42" stopColor="#122b43" /><stop offset="1" stopColor="#081324" />
            </linearGradient>
            <linearGradient id="hill-path" x2=".2" y2="1">
                <stop stopColor="#b1b6a3" /><stop offset=".21" stopColor="#607f8a" /><stop offset=".58" stopColor="#31415b" /><stop offset="1" stopColor="#091526" />
            </linearGradient>
            <linearGradient id="hill-rock" x2=".35" y2="1">
                <stop stopColor="#67a4a1" /><stop offset=".45" stopColor="#245261" /><stop offset="1" stopColor="#13243b" />
            </linearGradient>
            <g id="hill-fern">
                <path d="M0 0Q8-23 24-33" fill="none" stroke="#538a78" />
                {[0, 1, 2, 3, 4].map(i => (
                    <path key={i} fill="#4e8671" d="M0 0Q-6-7-4-13Q1-10 0 0Q7-6 15-3Q9 2 0 0" transform={`translate(${i * 4 + 2} ${-i * 6 - 4}) scale(${1 - i * .09})`} />
                ))}
            </g>
            <g id="hill-boulder">
                <path d="M-40 7L-27-16-7-25 19-22 40 0 44 10Q3 15-40 7Z" fill="url(#hill-rock)" />
                <path d="M-40 7L-24-11-9-12 5-17 19-22-7-25-27-16Z" fill="#629785" />
                <path d="M-6-21L13-13 25 4 40 0 19-22Z" fill="#193348" />
                <path d="M-37-1Q-34-20-19-21Q-5-32 11-23L22-23Q20-14 5-16Q0-8-13-11Q-20-1-27-7Z" fill="#367262" />
                <path d="M-31-14Q-29-20-19-21Q-5-32 11-23Q-9-26-11-21Z" fill="#84b58a" />
            </g>
            <g id="hill-bells">
                <path fill="none" stroke="#468072" strokeWidth="1.4" d="M0 0Q-2-32 8-30M3 0Q12-23 18-18M-1 0Q-10-25-14-16" />
                <path fill="#9ca5f9" d="M5-28Q6-34 12-27L14-22 6-20ZM14-17Q18-23 22-18L24-10 15-12ZM-18-16Q-14-22-10-16L-12-10-21-11Z" />
                <path fill="#deecff" d="M6-22L14-23 15-20 6-19ZM15-14L24-12 25-10 14-11ZM-20-13L-12-12-12-9-21-11Z" />
            </g>
            <g id="hill-rushes">
                <path d="M-9 2Q-15-16-24-22Q-10-21-4-9L-10-32Q-2-29 0-7Q5-26 15-29Q7-19 6-7L21-16 12 1Z" />
                <path d="M-12 0Q-22-15-31-9Q-20-8-15 3M10 4Q17-3 28-1Q17-7 6 4" />
            </g>
            <g id="hill-post">
                <path d="M-6 0L-9-73-3-82 5-78 7 0Z" fill="#16263b" />
                <path d="M-6 0L-9-73-3-82-3-6Z" fill="#4d7276" />
                <path d="M-8-57L6-60M-8-52L6-54" stroke="#7f7770" strokeWidth="3" />
            </g>
        </defs>
    );
}

function Summit() {
    return (
        <>
            <Vegetation />
            <g fill="#0f293f">
                <use href="#hill-fir" transform="translate(-480 569) scale(1.23)" />
                <use href="#hill-fir" transform="translate(-309 551) scale(.9)" />
                <use href="#hill-fir" transform="translate(-236 509) scale(1.12)" />
                <use href="#hill-fir" transform="translate(387 560) scale(1.57)" />
                <use href="#hill-fir" transform="translate(282 523) scale(1.06)" />
            </g>
            <path fill="url(#hill-earth)" d="M-2600 873Q-870 761-390 544Q-266 511-145 462Q0 417 154 466Q381 535 649 590L2520 840V2550H-2600Z" />
            <path fill="url(#hill-path)" d="M-32 456C-27 540 139 475 98 549C64 589-283 562-289 695C-294 821-52 829-356 1072H544C401 918-201 719-25 659C126 608 242 577 164 520Q143 493 29 456Z" />
            <path fill="#1e3449" opacity=".7" d="M-44 468H43L29 479H-37ZM-22 485L53 480 51 492-5 496ZM3 501L71 493 72 499 29 511ZM56 517L90 502 100 506 77 520ZM108 536L162 526 178 531 107 542ZM83 570L111 589 87 595 68 574ZM12 584L42 607 30 612-19 586ZM-142 626L-57 640-84 656-169 643Z" />
            <path d="M-44 466H43M-24 483L52 479M2 499L70 492M55 515L90 501" stroke="#b9ccba" strokeWidth="3" />
            <path fill="#abd7d5" opacity=".44" d="M81 510L102 505 129 508 93 514ZM109 535L159 523 174 526 145 529ZM84 561L156 557 125 563ZM-5 582L92 573 56 582ZM-132 611L-89 604-75 607ZM-192 635L-132 621-114 626ZM-224 658L-149 645-128 651Z" />
            <g fill="none" stroke="#142235" strokeWidth="5">
                <path d="M-569 562Q-453 575-374 514Q-299 526-224 472Q-176 486-117 431M175 434Q200 482 270 472Q365 536 479 524" />
                <path d="M-571 582Q-449 613-374 535Q-286 540-222 492Q-171 501-117 450M173 452Q209 497 270 497Q366 556 479 551" />
            </g>
            {[[-569,648,-7],[-374,586,9],[-224,530,-9],[-117,486,4],[175,495,-4],[270,538,6],[479,603,10]].map(([x, y, a]) => (
                <use key={x} href="#hill-post" transform={`translate(${x} ${y}) rotate(${a}) scale(1 ${.69 + Math.abs(x) / 1230})`} />
            ))}
            {rocks.map(p => <use key={p} href="#hill-boulder" transform={p} />)}
            <path d={grass} fill="#173d47" />
            <g fill="#25535a">
                {[[-82,498],[-47,508],[-63,530],[-16,529],[9,551],[39,549],[71,545],[167,497],[182,526],[214,540],[-201,570],[-183,581],[-273,607],[-235,599]].map(([x, y], i) => (
                    <use key={x} href="#hill-rushes" transform={`translate(${x} ${y}) scale(${.36 + i % 4 * .14})`} />
                ))}
            </g>
            <g className="tower-building"><OldBeacon /></g>
            {[-233, -168, -114, -89, -70, 119, 153, 201, 243, 302].map((x, i) => (
                <g key={x} transform={`translate(${x} ${462 + Math.abs(x) * .18}) scale(${.56 + (i % 3) * .24})`}>
                    <use href="#hill-boulder" />
                    <use href="#hill-fern" transform="translate(-22 -5) rotate(-51)" />
                    <use href="#hill-fern" transform="translate(14 0) rotate(-12)" />
                    <use href="#hill-rushes" transform="translate(-12 12) scale(.65)" fill="#132935" />
                    {i % 3 !== 0 && <use href="#hill-bells" transform="translate(-9 -10) scale(.78)" />}
                </g>
            ))}
        </>
    );
}

export const Hill = memo(Summit);
