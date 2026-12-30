import OldPine from './OldPine';
import { memo } from 'react';
import Cottage, { CottagePaint } from './Cottage';
import { glints, pine, randomSource, ridge } from './landscape';

const ridges = [
    ridge(35, 22, x => 419 - Math.abs(x - 840) * .18 + 26 * Math.sin(x / 81) + 9 * Math.cos(x / 42)),
    ridge(91, 37, x => 456 - Math.abs(x - 860) * .15 + 31 * Math.cos(x / 119) + 12 * Math.cos(x / 52)),
    ridge(51, 52, x => 498 - Math.abs(x - 850) * .13 + 13 * Math.sin(x / 39) + 10 * Math.cos(x / 127)),
];
const ripples = glints(47, 380, false);
const shine = glints(54, 113, true);
const north = pine(634, 21);
const spruce = pine(107, 17);
const fir = pine(17, 26);

// One stand of trees can be instanced at different depths.
function stand(seed: number) {
    const random = randomSource(seed);
    return Array.from({ length: 17 }, (_, i) => {
        const size = .38 + random() * .72;
        return <use key={i} href={i % 2 ? '#spruce' : '#north'}
            transform={`translate(${i * 39} ${Math.round(random() * 25)}) scale(${size.toFixed(2)})`} />;
    });
}

export function ForestPaint() {
    return (
        <defs>
            {Object.entries({ north, spruce, fir }).map(([id, branches]) => (
                <g id={id} key={id}>
                    <path d="M-4 0L0-300 4 0Z" />
                    <path d={branches} />
                </g>
            ))}
            <g id="grove">{stand(91)}</g>
            <g id="copse">{stand(13)}</g>
            <linearGradient id="mountain" x2=".2" y2="1">
                <stop stopColor="#37618a" /><stop offset=".5" stopColor="#71abc4" />
                <stop offset="1" stopColor="#41679a" />
            </linearGradient>
            <linearGradient id="haze" x2="0" y2="1">
                <stop stopColor="#86d8e7" stopOpacity="0" /><stop offset=".7" stopColor="#a0e5f1" stopOpacity=".55" />
                <stop offset="1" stopColor="#b5cfea" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="mist">
                <stop stopColor="#a0e9f9" stopOpacity=".56" /><stop offset="1" stopColor="#89bfe2" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="water" x2=".03" y2="1">
                <stop stopColor="#9cdee3" /><stop offset=".22" stopColor="#4386ad" />
                <stop offset=".5" stopColor="#174a73" /><stop offset="1" stopColor="#0d213d" />
            </linearGradient>
            <linearGradient id="pathGlow" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="121">
                <stop stopColor="#ffcb73" />
                <stop offset=".28" stopColor="#ac6340" />
                <stop offset=".56" stopColor="#515475" />
                <stop offset="1" stopColor="#152640" />
            </linearGradient>
            <linearGradient id="bank" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="355">
                <stop stopColor="#315775" /><stop offset=".09" stopColor="#162e4b" />
                <stop offset=".35" stopColor="#0c2039" /><stop offset="1" stopColor="#050d21" />
            </linearGradient>
        </defs>
    );
}

export const DistantForest = memo(function DistantForest() {
    return (
        <>
            <path fill="url(#mountain)" d="M-510 120L135 232 418 298 467 271 502 287 542 285 612 328 668 308 695 314 740 287 784 320 822 332 873 311 891 317 990 241 1019 266 1048 250 1122 306 1221 243 1411 290 2100 140V620H-510Z" />
            <path fill="#b8e9fa" opacity=".22" d="M972 319l136-21 113-55 139 34-128-20-26 32-13-5-44 24 4-11-44 18z" />
            <path fill="#bce7ee" opacity=".53" d="M370 314l97-43 35 16 40-2 70 43-72-31-18 9-30-15-10 2-16-15zm233 19 65-25 27 6 45-27 44 33 38 12-38-7-42-29-8 11-10 1-31 17-22-9zm220 1 50-23 18 6 99-76 29 25 29-16 74 56-74-44-13 11-24 3-20-24-15 31-9-7-40 36-12 1-20 15-26-9z" />
            <path fill="#376490" opacity=".37" d="M990 241l29 25 30-16 18 18 81 55-109-21-22-22 6 36-14 7-12-38-18 11zM740 287l50 35 19 39-51-25z" />
            <path fill="#dbf8ff" opacity=".34" d="M433 296l32-17-14 21 17-9-16 21-37 12zm151 33 69-15-38 16 8-6zm74-15 8-2 16 27-12-9-16 10 7-15-21 17zm64-9 18-15 17 19-17-10-7 9-3-4-32 21zm218-16 46-39-19 38-8-4-25 35 10-27-41 28zm94-25 14-11 39 36-38-25-10 16z" />
            <path fill="#39779a" d={ridges[0]} />
            <ellipse cx="720" cy="420" rx="1080" ry="88" fill="url(#mist)" />
            <path fill="#22557b" d={ridges[1]} />
            <ellipse cx="961" cy="462" rx="830" ry="77" fill="url(#mist)" />
            <path fill="#133b5c" d={ridges[2]} />
            <rect x="-400" y="371" width="2400" height="192" fill="url(#haze)" />
        </>
    );
});

export const Lake = memo(function Lake() {
    return (
        <>
            <path fill="url(#water)" d="M-400 490H2200V955H-400Z" />
            <ellipse cx="823" cy="566" rx="78" ry="170" fill="url(#mist)" />
            <g className="forest-water" fill="none" strokeLinecap="round">
                <path stroke="#baebfb" opacity=".35" strokeWidth="1.3" d={ripples} />
                <path stroke="#faffeb" opacity=".74" strokeWidth="1.8" d={shine} />
            </g>
            <g fill="#1d4e71">
                <use href="#copse" transform="translate(106 459) scale(.49 .22)" />
                <use href="#grove" transform="translate(400 452) scale(.45 .2)" />
                <use href="#copse" transform="translate(538 468) scale(.28 .16)" />
                <use href="#grove" transform="translate(1085 457) scale(.5 .23)" />
            </g>
            <path fill="#266084" d="M-490 368C-86 353 171 454 386 435Q601 423 712 476T832 500L644 525H-490ZM2190 346Q1830 416 1580 400C1350 385 1233 394 1100 449Q944 511 882 514L1491 580H2190Z" />
            <g fill="#225576">
                <use href="#grove" transform="translate(654 497) scale(.23 .16)" />
                <use href="#grove" transform="translate(901 514) scale(.31 .2)" />
                <use href="#copse" transform="translate(967 492) scale(.4 .26)" />
            </g>
            <path fill="#2f6387" d="M667 500q35-7 101 0l10 2-106 4zm251 14 57-16 67 12z" />
            <path fill="#163f60" d="M653 507Q689 503 773 536T888 559L620 571ZM1071 481Q1019 501 950 554T782 607L950 628 1140 559Z" />
            <g fill="#163f60">
                <use href="#copse" transform="translate(710 548) scale(.16 .14)" />
                <use href="#grove" transform="translate(813 604) scale(.32 .19)" />
                <use href="#grove" transform="translate(919 572) scale(.43 .25)" />
            </g>
            <path fill="#bef2ff" opacity=".62" d="M658 510l171-10-41 6zm134 43 96 6-80-1 25 3-86-2zm71 40 70-14-61 16-68 12 96 10-126-9zm-97 60 96 11-112 11 53-10z" />
            <path fill="#153554" d="M-450 418L610 512 685 578Q720 628 864 664L591 687-450 650ZM2200 416L1090 493 993 605Q957 672 716 738L1214 809 2200 816Z" />
            <g fill="#123651">
                <use href="#copse" transform="translate(375 511) scale(.39 .22)" />
                <use href="#grove" transform="translate(472 543) scale(.4 .37)" />
                <use href="#grove" transform="translate(561 592) scale(.34 .29)" />
                <use href="#copse" transform="translate(592 626) scale(.27 .28)" />
                <use href="#grove" transform="translate(646 649) scale(.27 .22)" />
                <use href="#grove" transform="translate(996 530) scale(.64 .5)" />
                <use href="#copse" transform="translate(952 606) scale(.28 .4)" />
                <use href="#grove" transform="translate(906 668) scale(.47 .36)" />
            </g>
            <path fill="#173953" d="M531 535l60 61 111 26 38 17-222-3zm347 75 33-13 65-42 23 12-120 48z" />
            <path fill="url(#mist)" opacity=".3" d="M594 711Q697 626 965 697Q800 765 594 711" />
            <g className="forest-fog">
                <ellipse fill="url(#mist)" cx="446" cy="490" rx="574" ry="55" />
                <ellipse fill="url(#mist)" cx="1182" cy="548" rx="426" ry="49" />
                <ellipse fill="url(#mist)" cx="392" cy="604" rx="453" ry="32" />
                <ellipse fill="url(#mist)" cx="1096" cy="673" rx="345" ry="38" />
            </g>
        </>
    );
});

// Long, uneven branches frame the writer's roof.
function Bluff({ second, distance, depth, opening }: { opening: boolean; second: boolean; distance: number; depth: number }) {
    const sign = second ? -1 : 1;
    return (
        <g transform={`translate(${800 - sign * distance} ${second ? 541 : 575}) scale(${sign} 1)`}>
            <g className={opening ? (second ? 'far-bank' : 'pine-bank') : undefined}>
                <g fill="#0e3149">
                    <use href="#copse" transform="translate(-504 -2) scale(.82 .75)" />
                    <use href="#grove" transform="translate(-200 13) scale(.52 .47)" />
                    <use href="#north" transform="translate(138 28) scale(.36 .42)" />
                </g>
                <ellipse fill="url(#mist)" cx="-70" cy="-62" rx="290" ry="96" opacity=".56" />
                <path fill="url(#bank)" d={`M-1200-65L-398-53Q-217-18-95-5L-4-2Q110-7 170 19L221 69Q265 98 295 ${depth * 174}T700 ${depth * 610}V1870H-1200Z`} />
                <path fill="#2a4960" d="M-118 0Q-28-12 85 0T201 44L105 17 73 14 35 19-8 8-79 12Z" />
                <path fill="#457084" opacity=".55" d="M78 8l63 2 32 13 30 2 15 20-9 34-11-31-15 28-3-42-40-15-31 1zM2 2l33 2 21 16-34-7Z" />
                <path fill="url(#pathGlow)" d="M3 0H23Q86 15 12 33T-39 69Q64 98 4 145L-230 193Q-38 123-124 96Q-189 65-25 34Q58 19 3 0" />
                <path fill="#ebbc79" opacity=".52" d="M17 10l11 2-8 1zm4 9 13-1-5 3zm-42 18 15-2 4 3-18 2zm-45 21 25-8-7 6zm9 8-18-2 4 5z" />
                <path fill="#15314a" d="M112 26l14-6 14 9 11-1 13 16-32-1zm43 34 9-6 15 2 6 11-28 3zM-154 28l8-14 61 5 8 12z" />
                <path fill="#080f24" opacity=".6" d="M-96 76l15-3 19 7-14 3zm29-34 7-6 9 3 6 9zm155-2 7-5 9 6zm-42-8 5-3 6 3z" />
                <g fill="#091d32">
                    <use href="#north" transform="translate(-218 5) scale(1.18 1.28)" />
                    <use href="#fir" transform={second ? 'translate(-122 -5) scale(.72 .95)' : 'translate(-122 -5) scale(.7 .73)'} />
                    <use href="#spruce" transform="translate(113 13) scale(.4 .4)" />
                </g>
                {!second && <OldPine />}
                <Cottage second={second} />
                <g fill="#0b2035">
                    <use href="#grove" transform="translate(-212 304) scale(.82 .8)" />
                    <use href="#copse" transform="translate(102 286) scale(.36 .52)" />
                    <use href="#fir" transform="translate(228 113) scale(.39 .36)" />
                    <use href="#spruce" transform="translate(261 116) scale(.29 .23)" />
                    <use href="#grove" transform="translate(-280 196) scale(.58 .48)" />
                    <use href="#copse" transform="translate(-139 254) scale(.66 .51)" />
                    <use href="#north" transform="translate(286 179) scale(.59)" />
                    <use href="#fir" transform="translate(336 200) scale(.51 .42)" />
                    <ellipse cx="103" cy="157" rx="242" ry="49" fill="url(#mist)" opacity=".25" />
                    <use href="#grove" transform="translate(-74 320) scale(.57 .66)" />
                </g>
            </g>
            {opening && second && (
                <g className="far-grove">
                    <ellipse cx="13" cy="-42" rx="255" ry="64" fill="url(#mist)" opacity=".58" />
                    <g fill="#12354c">
                        {[-217,-183,-151,-121,-88,-63,-35,-5,29,55,76,108,138,164,187,215].map((x,i) => (
                            <use key={x} href="#fir" transform={'translate(' + x + ' 79) scale(.42 ' + (.27 + .002 * Math.abs(x) + .06 * Math.cos(i*5)) + ')'} />
                        ))}
                    </g>
                    <ellipse cy="40" rx="286" ry="41" fill="url(#mist)" opacity=".58" />
                    <path fill="#091d32" d="M-600 7Q-137 41 107 66L227 95 307 278V1700H-600Z" />
                    <g fill="#091d32">
                        <use href="#grove" transform="translate(-241 156) scale(.7 .52)" />
                        <use href="#copse" transform="translate(84 170) scale(.61 .42)" />
                    </g>
                </g>
            )}
            {depth > 1.05 && (
                <g fill="#071a30">
                    <use href="#grove" transform="translate(-164 396) scale(.76 .84)" />
                    <use href="#copse" transform="translate(-100 548) scale(.8 1.02)" />
                    <use href="#grove" transform="translate(-150 694) scale(1 1.22)" />
                </g>
            )}
        </g>
    );
}

export const Homes = memo(function Homes({ distance, height, opening = false }: { opening?: boolean; distance: number; height: number }) {
    const depth = Math.max(1, height / 900);
    return (
        <>
            <CottagePaint />
            <Bluff opening={opening} distance={distance} depth={depth} second={false} />
            <Bluff opening={opening} distance={distance} depth={depth} second />
        </>
    );
});

export const Frame = memo(function Frame({ width, height }: { width: number; height: number }) {
    const h = height / 900;
    const x = width / 2;
    return (
        <>
            {[1, -1].map(sign => (
                <g key={sign} transform={`translate(${800 - sign * x} ${488 + height * .25}) scale(${sign * Math.min(1, width / 1500)} ${h})`}>
                    <g fill="#07172b">
                        <use href="#north" transform="translate(103 14) scale(1.62 1.85)" />
                        <use href="#spruce" transform="translate(172 55) scale(.94 1.25)" />
                        <use href="#fir" transform="translate(299 180) scale(1 1.04)" />
                    </g>
                    <g fill="#040e20">
                        <use href="#fir" transform={sign === 1 ? 'translate(-5 -5) scale(3.3 3.3)' : 'translate(15 -1) scale(-2.9 2.9)'} />
                        <use href="#grove" transform="translate(-101 280) scale(1.04 .97)" />
                        <path d="M-300-20Q-40-86 186-14T715 139L1015 177V800H-300Z" />
                        <use href="#north" transform="translate(214 102) scale(.67 .75)" />
                        <use href="#spruce" transform="translate(421 160) scale(.61 .66)" />
                        <use href="#copse" transform="translate(318 166) scale(.63 .46)" />
                    </g>
                </g>
            ))}
        </>
    );
});
