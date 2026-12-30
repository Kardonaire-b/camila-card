import { memo } from 'react';
import Cottage, { CottagePaint } from './Cottage';
import { pine, randomSource, ridge } from './landscape';

const spruce = [pine(612, 17), pine(191, 21)];
const far = ridge(173, 26, x => 368 + 23 * Math.sin(x / 105) + 31 * Math.cos(x / 173), -500, 4460);
const middle = ridge(413, 47, x => 416 + 31 * Math.cos((x - 135) / 124) + 18 * Math.sin(x / 76), -500, 4460);
const valley = ridge(936, 38, x => 419 + 17 * Math.cos((x - 181) / 110), -500, 5560);
const slope = ridge(186, 69, x => 695 + 57 * Math.sin((x - 505) / 210), -500, 5560);
const sapling = pine(563, 12);
const random = randomSource(721);
const glints = Array.from({ length: 260 }, () => {
    const y = Math.round(random() * 340);
    return `M${Math.round(random() * 821 - 416)} ${y}h${Math.round(4 + random() * (y / 6))}`;
}).join('');
const trees = Array.from({ length: 29 }, (_, i) => (
    <use key={i} href="#air-young" transform={`translate(${i * 27} ${Math.round(random() * 54 - 20)}) scale(${(.37 + random() * .58).toFixed(2)})`} />
));

function Paint() {
    return (
        <defs>
            <radialGradient id="air-rose">
                <stop stopColor="#f7976d" stopOpacity=".72" /><stop offset=".65" stopColor="#ff8a73" stopOpacity=".38" />
                <stop offset="1" stopColor="#e5748b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="air-floor" gradientUnits="userSpaceOnUse" x2="0" y1="412" y2="662">
                <stop stopColor="#315c7a" /><stop offset=".48" stopColor="#20435f" /><stop offset="1" stopColor="#0b2341" />
            </linearGradient>
            <linearGradient id="air-water" x2="0" y2="1">
                <stop stopColor="#c2f7ff" stopOpacity="0" /><stop offset=".062" stopColor="#b8eaff" stopOpacity=".05" />
                <stop offset=".14" stopColor="#c2f7ff" /><stop offset=".25" stopColor="#6bc2da" />
                <stop offset=".59" stopColor="#286e97" /><stop offset="1" stopColor="#163e6e" />
            </linearGradient>
            <linearGradient id="air-cliff" x2="0" y2="1">
                <stop stopColor="#31556a" /><stop offset=".21" stopColor="#173755" /><stop offset="1" stopColor="#08142d" />
            </linearGradient>
            <linearGradient id="air-snow" x2=".44" y2="1">
                <stop stopColor="#ddf8ff" /><stop offset=".38" stopColor="#7ba9c8" /><stop offset="1" stopColor="#295889" />
            </linearGradient>
            <linearGradient id="air-sunbeam" x2="0" y2=".76">
                <stop stopColor="#fffac7" stopOpacity=".22" /><stop offset="1" stopColor="#ff9963" stopOpacity="0" />
            </linearGradient>
            <g id="air-young" transform="scale(.51 1)">
                <path d="M-6 0L0-300 6 0Z" /><path d={sapling} />
            </g>
            <g id="air-trees">
                <ellipse cx="381" cy="-16" rx="431" ry="47" opacity=".39" />
                {trees}
            </g>
            {spruce.map((d, i) => (
                <g key={i} id={`air-pine-${i}`}>
                    <path d="M-5 1L0-301 5 1Z" /><path d={d} />
                </g>
            ))}
            <path id="air-river" d="M-50-29Q74-29-21-15Q-83-6 0 0Q153 8 64 24C10 36-125 22-137 48S198 70 135 100C83 125-218 125-260 170S47 226 109 256Q160 279-167 339H312C505 210-243 232-150 174S273 152 231 93C201 62-134 72-104 49Q-89 39 40 34Q199 15 0-2Q-70-8-17-13Q79-29-50-29Z" />
            <clipPath id="air-channel"><use href="#air-river" /></clipPath>
            <g id="air-meander">
                <use href="#air-river" fill="url(#air-water)" stroke="url(#air-water)" strokeWidth="1.3" />
                <g clipPath="url(#air-channel)">
                    <ellipse rx="147" cy="129" ry="126" fill="url(#flight-halo)" opacity=".77" />
                    <path d={glints} fill="none" stroke="#cefdff" strokeWidth="1.9" className="forest-water" />
                </g>
                <g fill="#163553">
                    <use href="#air-trees" transform="translate(-279 80) scale(.23 .098)" />
                    <use href="#air-trees" transform="translate(-117 110) rotate(-1) scale(.26 .124)" />
                    <use href="#air-trees" transform="translate(116 49) rotate(-4) scale(.36 .121)" />
                    <use href="#air-trees" transform="translate(-444 125) rotate(-4) scale(.49 .166)" />
                    <use href="#air-trees" transform="translate(227 121) rotate(-4) scale(.34 .164)" />
                    <use href="#air-trees" transform="translate(-27 186) rotate(-3) scale(.38 .129)" />
                    <use href="#air-trees" transform="translate(102 186) rotate(-6) scale(.41 .176)" />
                    <use href="#air-trees" transform="translate(-524 209) rotate(-9) scale(.35 .245)" />
                </g>
            </g>
        </defs>
    );
}

function Woods({ positions }: { positions: number[][] }) {
    return positions.map(([x, y, scale], i) => (
        <use key={x} href={`#air-pine-${i % 2}`} transform={`translate(${x} ${y}) scale(${scale})`} />
    ));
}

function Homes() {
    return (
        <>
            <g fill="#10233e">
                <use href="#air-trees" transform="translate(-354 510) rotate(-3) scale(.9 .74)" />
                <Woods positions={[[212, 534, 1.19], [279, 545, .66], [514, 545, .66], [544, 548, .42], [594, 577, .57]]} />
                <use href="#air-trees" transform="translate(4686 522) rotate(-5) scale(1.1 .71)" />
                <Woods positions={[[4353, 592, .47], [4384, 586, .67], [4426, 541, .38], [4682, 540, .76], [4756, 524, 1.29]]} />
            </g>
            <path fill="url(#air-cliff)" d="M-540 308Q-119 309 96 469Q204 530 336 511Q464 497 627 577T1075 794L-540 946Z" />
            <path fill="#487792" d="M207 512Q343 487 485 517Q421 510 320 528Z" />
            <path fill="url(#air-cliff)" d="M3870 794Q4180 693 4354 564Q4431 502 4544 507C4808 527 4790 412 5059 405T5671 175V1050H3870Z" />
            <path fill="#64919c" d="M4354 564Q4454 481 4626 513L4756 495Q4702 519 4599 526Q4478 507 4354 564" />
            <path fill="#e6a24e" opacity=".67" d="M395 511Q344 530 432 546T413 578Q398 585 487 613Q334 587 412 567T430 549Q317 534 376 511ZM4532 516Q4598 537 4511 546Q4425 560 4512 586T4492 641Q4556 617 4482 590Q4382 556 4505 541T4516 516Z" />
            <g transform="translate(384 508) scale(1.13)"><Cottage second={false} singleLight watching /></g>
            <g transform="translate(4542 516) scale(-1.34 1.34)"><Cottage second /></g>
            <g transform="translate(4536 518)">
                <path fill="#432237" d="M-20-6H20L26 5V9H-26V5Z" />
                <path fill="#cb8758" stroke="#edb374" d="M-20-6H20L26 5H-26Z" />
                <path stroke="#965531" d="M-23 0H23M-24 3H24" />
                <path stroke="#ffdf92" d="M-25 5H25" />
                <ellipse className="journey-contact" rx="11" ry="3.5" cy="1.6" fill="#281128" transform="rotate(-5)" />
            </g>
            <g fill="#0b2039">
                <use href="#air-trees" transform="translate(-114 647) rotate(-5) scale(.47 .45)" />
                <Woods positions={[[293, 636, .52], [531, 659, .44], [579, 702, .46], [625, 702, .52],
                    [4331, 717, .51], [4409, 722, .56], [4670, 639, .57], [4804, 661, .84]]} />
            </g>
        </>
    );
}

function Pass() {
    return (
        <g transform="translate(2020 0)">
            <path d="M-830 748L-467 496-393 470-345 504-168 584-79 555 43 481 78 470 172 398 205 405 316 307 335 315 372 280 402 315 429 323 531 416 611 427 751 585 894 750Z" fill="url(#air-cliff)" />
            <path d="M-616 599L-467 496-393 470-345 504-213 569-386 496-432 523-421 501ZM-74 565L43 481 78 470 172 398 205 405 316 307 335 315 372 280 402 315 429 323 531 416 611 427 753 585 598 466 571 468 525 430 494 428 414 351 474 443 389 383 392 402 355 340 313 375 324 350 272 422 296 367 217 434 141 448Z" fill="url(#air-snow)" />
            <path d="M372 280L361 314 337 334 313 323 275 360 284 336 316 307 335 315ZM307 403L328 375 259 493 276 447 185 522Z" fill="#bee7f5" />
            <path d="M372 280L380 338 413 370 402 333 428 349 479 391 429 323 402 315ZM335 390L367 354 396 435 373 418 417 519 361 460 354 419 333 443Z" fill="#235182" />
            <g fill="#102d4c">
                <use href="#air-trees" transform="translate(-646 643) rotate(6) scale(.94 .42)" />
                <use href="#air-trees" transform="translate(49 679) rotate(-9) scale(.9 .54)" />
            </g>
        </g>
    );
}

export default memo(function JourneyValley() {
    return (
        <>
            <Paint />
            <CottagePaint />
            <g className="journey-layer journey-hills">
                <path d={far} fill="#34648b" />
                <ellipse cx="743" cy="422" rx="966" ry="64" fill="url(#flight-haze)" />
                <ellipse cx="3126" cy="417" rx="1316" ry="128" fill="url(#flight-haze)" />
                <path d={middle} fill="#225077" />
            </g>
            <ellipse cx="715" cy="489" rx="1195" ry="112" fill="url(#flight-haze)" />
            <g className="journey-layer journey-banks">
                <path d={valley} fill="url(#air-floor)" />
                <use href="#air-meander" transform="translate(942 441) scale(1.1 .91)" />
                <g transform="translate(3120 421)">
                    <path fill="url(#air-water)" d="M170-15Q124 0 75 9L-54 52C-161 86-181 63-203 90Q-211 102-117 110C-25 120 146 117 158 166Q171 207 47 245L-83 358H-412Q-251 276-82 242C281 151 24 139-124 128Q-315 116-224 80Q-184 67-83 55L64 7Z" />
                    <path fill="#1d4057" d="M-35 249Q54 222 115 184Q102 219-35 249M-188 94L-170 83-127 96Z" />
                    <path stroke="#b2dde9" opacity=".63" strokeWidth="2" d="M-158 114h50m-27 4h24m121 11h42m-8 6h22m42 27h34m-27 10h17m-89 38h31m-60 12h29" />
                    <g className="forest-fog" fill="url(#flight-haze)">
                        <ellipse cx="-132" cy="100" rx="309" ry="43" />
                        <ellipse cx="147" cy="192" rx="196" ry="37" />
                    </g>
                </g>
                <path fill="url(#air-water)" d="M3676 521Q3880 468 4178 488L4094 508 4297 520 4132 552 4175 578 3896 711 3740 671 3821 613Z" />
                <path stroke="#ffe6ad" opacity=".64" strokeWidth="3" d="M3952 500h88m-67 9h79m-35 11h67m-96 17h52m-41 18h28" />
                <ellipse cx="3200" cy="442" rx="673" ry="64" fill="url(#flight-haze)" opacity=".52" />
                <ellipse cx="897" cy="425" rx="536" ry="55" fill="url(#flight-haze)" opacity=".66" />
                <ellipse cx="2058" cy="502" rx="656" ry="97" fill="url(#flight-haze)" opacity=".76" />
                <Pass />
                <g className="journey-dawn">
                    <ellipse cx="4225" cy="404" rx="1244" ry="292" fill="url(#air-rose)" />
                    <ellipse cx="4024" cy="351" rx="931" ry="406" fill="url(#flight-amber)" opacity=".5" />
                    <path d="M4012 260L3552 798H3706L4022 260ZM4024 259L3826 809H3896L4030 263ZM4035 252L4220 741H4430L4045 248Z" fill="url(#air-sunbeam)" />
                </g>
                <Homes />
                <path d={slope} fill="#0c203d" />
            </g>
            <g fill="url(#flight-haze)" className="forest-fog" opacity=".49">
                <ellipse cx="463" cy="599" rx="451" ry="32" opacity=".34" />
                <ellipse cx="1232" cy="579" rx="586" ry="39" opacity=".35" />
            </g>
            <g className="journey-layer journey-front" fill="#07142e">
                <path d="M-565 610Q-62 479 251 658T815 772Q1192 766 1474 511T2159 764Q2541 738 2862 584T3348 785Q3850 831 4143 528Q4425 435 4615 623Q5045 844 5525 718T6233 478L6941 541V3020H-565Z" />
                <Woods positions={[[-166, 594, 1.53], [-34, 624, 2.61], [83, 655, 1.72], [172, 706, 1.36],
                    [315, 759, .77], [396, 776, .53], [736, 821, .58], [1176, 746, .98], [1283, 711, 1.33],
                    [1371, 633, 1.53], [1494, 652, 2.22], [1581, 603, 2.59], [1660, 580, 1.29], [1749, 576, .87], [1804, 594, .56], [1874, 616, .58], [1946, 712, .65],
                    [1907, 714, .82], [2138, 805, .59], [2352, 790, .7], [2637, 751, 1.25], [2775, 712, 1.16],
                    [2885, 682, 2.3], [3038, 701, 1.51], [3191, 788, .84], [3670, 834, .66],
                    [3980, 722, .82], [4057, 709, 1.12], [4163, 579, 1.34], [4270, 578, 2.12],
                    [4317, 602, 1.43], [4518, 691, 1.84], [4631, 739, 1.26], [4774, 745, .87],
                    [4984, 810, .71], [5426, 823, .69], [5744, 769, .99], [5893, 701, 1.55],
                    [6011, 649, 2.31], [6120, 633, 2.61], [6371, 577, 1.86]]} />
            </g>
        </>
    );
});
