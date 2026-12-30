import { meadow, randomSource } from './landscape';

const random = randomSource(722);
const grass = meadow(441);
const needles = Array.from({ length: 136 }, (_, i) => {
    const x = Math.floor(i * .8);
    const sign = i % 2 ? -1 : 1;
    const tip = 20 + Math.floor(random() * 34);
    return `M${x} 0l${tip} ${sign * Math.round(random() * 25 * (1 - x / 150))}L${x + 6} 0Z`;
}).join('');

const trunk = 'M-450-1500H840C716-590 782-361 693-65C641 104 620 236 647 311Q679 419 767 442L874 532L-438 640Z';
const clearings = [[368, 513, .79], [736, 558, .59], [892, 591, .82], [1081, 562, .64], [1216, 626, 1.32], [452, 631, 1.3]];

function Pinecone() {
    return (
        <g>
            <path d="M-19-3Q-38 30 0 79Q37 44 23-2L5-15Z" fill="#2e1722" />
            {Array.from({ length: 7 }, (_, row) => (
                <g key={row} transform={`translate(0 ${62 - row * 10}) scale(${.56 + .42 * Math.sin(row * .46)})`}>
                    {(row % 2 ? [-16, 0, 16] : [-10, 10]).map(x =>
                        <path key={x} transform={`translate(${x} 0) rotate(${-x})`} d="M-10 1L-9-6 0-10 10-6 11 1 0 10Z"
                            fill="url(#cone-scale)" stroke="#401e28" strokeWidth="2" />)}
                </g>
            ))}
        </g>
    );
}

function Branch() {
    return (
        <g>
            <path d="M0 0Q142 78 318 94M125 47L181 137M195 72L284 21M253 85L304 140" stroke="#181729" strokeWidth="9" fill="none" />
            {[[19, 7, 48], [31, 9, -20], [93, 33, 7], [115, 37, 41], [135, 60, 68], [150, 89, 91],
                [164, 111, 26], [172, 121, 62], [202, 66, -6], [235, 49, -44], [249, 36, -5],
                [259, 86, 53], [292, 122, 31], [300, 136, 62], [304, 95, 19], [309, 91, -16]].map(([x, y, a]) =>
                <use key={x} href="#needles" transform={`translate(${x} ${y}) rotate(${a})`} />)}
        </g>
    );
}

function Blossoms() {
    return (
        <g>
            {[-31, -9, 21, 38].map((angle, i) => (
                <g key={angle} transform={`rotate(${angle}) scale(${[.85, 1.2, 1, .68][i]})`}>
                    <path d="M0 0Q-9-31 0-58M-1-11Q-25-24-25-40Q-6-34-1-11M-4-17Q4-37 16-34Z" stroke="#498072" fill="#305d5f" strokeWidth="2" />
                    <path d="M0-60Q-23-74-8-49L-6-54Q4-38 11-56Q15-66 5-65Q1-79-5-69Z" fill="#98c9f9" />
                    <circle cy="-58" r="3.8" fill="#ffe597" />
                </g>
            ))}
        </g>
    );
}

export default function PineBank() {
    return (
        <>
            <defs>
                <linearGradient id="cone-scale" x2=".5" y2="1">
                    <stop stopColor="#421e28" /><stop offset=".75" stopColor="#935136" /><stop offset="1" stopColor="#ffb66c" />
                </linearGradient>
                <linearGradient id="pine-timber" gradientUnits="userSpaceOnUse" x1="316" y1="50" x2="661" y2="183">
                    <stop stopColor="#081326" /><stop offset=".38" stopColor="#232338" /><stop offset=".8" stopColor="#523441" /><stop offset="1" stopColor="#192d47" />
                </linearGradient>
                <linearGradient id="pine-root" x2=".12" y2=".94">
                    <stop stopColor="#85462e" /><stop offset=".43" stopColor="#572e2b" /><stop offset=".8" stopColor="#24172d" /><stop offset="1" stopColor="#0d1627" />
                </linearGradient>
                <radialGradient id="pine-moss" cx=".35" cy=".46" r=".64">
                    <stop stopColor="#d49748" /><stop offset=".35" stopColor="#927438" />
                    <stop offset=".78" stopColor="#285652" /><stop offset="1" stopColor="#122e3b" />
                </radialGradient>
                <clipPath id="bark-edge"><path d={trunk} /></clipPath>
                <path id="needles" d={needles} />
                <g id="pine-branch"><Branch /></g>
                <g id="pinecone"><Pinecone /></g>
                <g id="pine-sedge">
                    {Array.from({ length: 17 }, (_, i) => (
                        <path key={i} transform={`rotate(${-68 + i * 8}) scale(${.54 + (i * 17 % 9) * .06})`}
                            d="M0 0Q-6-70 37-101Q6-68 0 0Z" />
                    ))}
                </g>
                <g id="pine-flowers"><Blossoms /></g>
                <path id="pine-grass" d={grass} />
            </defs>
            <path fill="url(#pine-timber)" d={trunk} />
            <g clipPath="url(#bark-edge)">
                <path d="M488-190C547 135 388 214 426 414Q375 461 203 481L490 495Q552 365 524 124L588-160ZM589 132L607 31 597-80 665-98L624 178 638 323 595 283 582 355 566 208Z" fill="#25192a" />
                <path d="M310 452Q506 291 459 94L414 156Q425 27 409-160L218-182L169 498ZM526 8L509 128 541 67 565-71ZM599 229Q627 423 719 439L661 374 635 329Z" fill="#09172b" opacity=".78" />
                <path d="M511 404Q589 320 563 183Q604 263 592 332ZM592 190C591 122 648 74 638-50L670-103L647 45ZM497 50L483 168 519 98 537-41ZM437 230L390 346 404 256Z" fill="#7c4a43" opacity=".72" />
                <path d="M656-70L628 93 631 126 610 202 630 298 692 406M588-66L553 18 555 39 521 176 544 224M525 242Q480 312 506 345M483-87L470 22 437 108 450 137 410 232M583 162L566 236 573 286M394 59L346 222 341 292" fill="none" stroke="#98644f" strokeWidth="4" opacity=".59" />
                <path d="M120 461C315 384 204 161 313 53Q269 139 296 190L326 116Q350 247 310 315Q275 382 344 484ZM365 462Q432 300 414 215Q502 104 457-110L513-55Q488 112 448 180Q397 317 432 340Z" fill="#392637" opacity=".79" />
                <path stroke="#864734" opacity=".54" fill="none" strokeWidth="3" d="M232 410C306 341 282 198 280 156M354 313Q367 237 388 225L382 157 412 68M330 394Q386 351 389 278M314 253Q317 311 286 392M454 8Q481 99 451 132L440 171" />
                <path d="M308 332C289 280 336 213 350 257Q363 284 326 325Q309 354 310 383Z" fill="#111328" />
                <path d="M321 310C360 247 332 239 322 265Q317 276 321 290" fill="none" stroke="#a25733" strokeWidth="3" />
                <path d={trunk} stroke="#8fc7cf" strokeWidth="12" fill="none" opacity=".6" />
            </g>
            <path fill="#101b2b" d="M-460 451Q197 463 457 410Q650 365 862 475C959 512 1137 518 1278 570L1602 448 2110 426V2340H-460Z" />
            <path fill="url(#pine-root)" d="M-445 455Q20 403 160 435Q286 441 339 317Q335 420 451 416Q631 360 743 444Q820 476 919 509Q862 518 747 516L350 552 98 585-440 499Z" />
            <path d="M3 488Q177 442 261 451Q364 466 367 404M316 468Q344 419 428 446M80 518C211 518 230 445 330 462" fill="none" stroke="#170e22" strokeWidth="7" opacity=".71" />
            <path d="M106 486Q175 460 265 455Q328 456 361 421M239 430L296 420 319 399M212 503Q294 451 330 468" stroke="#b2673c" strokeWidth="3" fill="none" opacity=".67" />
            <path d="M-141 584C134 601 237 518 417 485C580 434 818 465 1082 535Q1148 571 1377 592Q1273 652 1069 616Q782 554 691 643Q583 749 111 704L-187 721Z" fill="url(#pine-root)" />
            <path d="M169 632Q323 512 548 544T941 551Q1045 562 1210 608Q1027 552 900 604T463 640Q243 596 118 668Z" fill="#23182a" />
            <path d="M-67 631Q202 587 341 526M286 644C428 579 555 701 728 590M775 582C967 534 1104 616 1252 618M271 509Q454 437 611 446" stroke="#a46038" strokeWidth="6" opacity=".64" fill="none" />
            <path d="M304 529Q386 471 540 463C729 420 841 496 965 500Q1053 532 1152 557C997 604 929 539 788 579C654 625 427 532 304 529Z" fill="url(#pine-moss)" />
            <path fill="#ddb568" opacity=".46" d="M371 514Q453 460 661 476L622 484 670 491 492 491ZM674 536L777 549 731 560 572 539Z" />
            <path fill="#071526" d="M-485 419Q99 426 390 652Q493 714 791 728Q1046 689 1173 605Q1567 413 2121 472V1925H-485Z" />
            {clearings.map(([x, y, scale], i) =>
                <use key={x} href="#pine-grass" fill={i < 2 ? '#ab853e' : '#1f504b'} transform={`translate(${x} ${y}) scale(${scale})`} />)}
            <path d="M742 68Q749 36 726-18M788 71L780 6M1296 76L1311 15" fill="none" stroke="#151829" strokeWidth="4" />
            <g fill="#10243a">
                <use href="#pine-branch" transform="translate(469 -96) rotate(-6) scale(1.09)" />
                <use href="#pine-branch" transform="translate(1624 -72) scale(-1.07 1.25)" />
            </g>
            <g fill="#07152a">
                <use href="#pine-branch" transform="translate(1567 -8) scale(-.74 1)" />
                <use href="#pine-branch" transform="translate(85 -44) rotate(53) scale(1.06)" />
                <use href="#pine-branch" transform="translate(585 -90) rotate(4) scale(.67)" />
            </g>
            <use href="#pinecone" transform="translate(742 62) rotate(7) scale(.8)" />
            <use href="#pinecone" transform="translate(788 71) rotate(-23) scale(.66)" />
            <use href="#pinecone" transform="translate(1296 76) rotate(14) scale(.94)" />
            <ellipse cx="380" cy="580" rx="59" ry="9" fill="#151024" opacity=".63" />
            <use href="#pinecone" transform="translate(344 559) rotate(-85) scale(.96)" />
            <use href="#pinecone" transform="translate(374 534) rotate(-114) scale(.74)" />
            {[[124,550,1.29],[232,555,.92],[345,512,.77],[1041,563,.81],[1177,610,1.19],[1297,593,.88],[1449,578,1.44]].map(([x,y,size]) =>
                <use key={x} href="#pine-sedge" fill="#1a4545" transform={`translate(${x} ${y}) scale(${size})`} />)}
            <use href="#pine-flowers" transform="translate(384 505) rotate(-14)" />
            <use href="#pine-flowers" transform="translate(1090 564) scale(.78)" />
            <use href="#pine-flowers" transform="translate(1227 624) scale(1.25)" />
            <use href="#pine-flowers" transform="translate(1291 628) rotate(16) scale(.8)" />
            {[[77,591,1.9],[201,601,1.42],[258,628,1.17],[391,681,1.14],[1056,663,.71],[1140,664,.84],[1334,646,1.2],[1412,591,1.4],[1590,590,1.89]].map(([x,y,size]) =>
                <use key={x} href="#pine-sedge" fill="#061227" transform={`translate(${x} ${y}) scale(${size})`} />)}
        </>
    );
}
