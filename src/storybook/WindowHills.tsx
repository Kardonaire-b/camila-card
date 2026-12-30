import Cottage, { CottagePaint } from './Cottage';
import { pine, ridge, randomSource } from './landscape';

const first = ridge(18, 22, x => 355 - Math.abs(x - 737) * .14 + 16 * Math.sin(x / 43));
const second = ridge(95, 35, x => 421 - Math.abs(x - 951) * .23 + 19 * Math.cos(x / 79));
const third = ridge(815, 49, x => 474 - Math.abs(x - 638) * .19 + 17 * Math.cos(x / 55));
const fourth = ridge(668, 57, x => 546 - Math.abs(x - 874) * .25 + 12 * Math.sin(x / 46));
const pines = [pine(191, 17), pine(418, 20)];
const random = randomSource(367);
const stand = Array.from({ length: 19 }, (_, i) =>
    `translate(${i * 38} ${Math.floor(random() * 40)}) scale(${(.42 + random() * .53).toFixed(2)})`);

function Trees({ positions }: { positions: number[][] }) {
    return positions.map(([x, y, size], i) => (
        <use key={x} href={`#windows-pine-${i % 2}`} transform={`translate(${x} ${y}) scale(${size})`} />
    ));
}

function FarSlope() {
    return (
        <>
            <g fill="#173650">
                <use href="#windows-stand" transform="translate(1259 391) rotate(-6) scale(.65 .43)" />
                <Trees positions={[[1074, 436, .26], [1102, 400, .28], [1121, 389, .33], [1139, 383, .17],
                    [1250, 377, .36], [1274, 376, .51], [1323, 363, .39], [1366, 352, .66]]} />
            </g>
            <path fill="url(#windows-far)" d="M698 581Q896 503 989 449T1186 367C1313 361 1392 285 1499 315L2120 193V900H698Z" />
            <path fill="#41617a" d="M1054 412Q1136 354 1222 367L1268 359Q1195 384 1156 375Z" />
            <g transform="translate(1194 368) scale(-.54 .54)">
                <Cottage second singleLight />
                <ellipse cx="37" cy="-32" rx="141" ry="117" fill="url(#hearth)" className="windows-beacon" />
            </g>
            <path fill="#dca14c" opacity=".47" d="M1191 369L1182 369Q1154 372 1157 383T1125 396Q1173 392 1166 382Q1164 372 1191 369Z" />
            <g fill="#102c46">
                <use href="#windows-stand" transform="translate(888 544) rotate(-14) scale(.51 .29)" />
                <use href="#windows-stand" transform="translate(1110 531) rotate(-11) scale(.57 .26)" />
                <use href="#windows-stand" transform="translate(1337 465) rotate(-7) scale(.83 .67)" />
                <Trees positions={[[1040, 477, .39], [1090, 475, .24], [1207, 483, .26], [1290, 449, .39], [1319, 429, .56], [1380, 464, .7]]} />
            </g>
        </>
    );
}

function NearSlope() {
    return (
        <>
            <g fill="#0a2238">
                <use href="#windows-stand" transform="translate(-260 383) rotate(13) scale(.8 .61)" />
                <Trees positions={[[178, 486, .95], [218, 525, .69], [257, 521, .93], [291, 531, .5],
                    [472, 558, .36], [513, 557, .5], [552, 585, .39], [604, 603, .44], [653, 622, .24]]} />
            </g>
            <path fill="url(#windows-near)" d="M-500 255Q103 373 188 459Q235 503 311 520Q436 517 491 541Q618 597 755 642T1147 747V1660H-500Z" />
            <path fill="#375862" d="M222 483Q289 527 353 516Q438 511 517 554Q444 536 393 535L315 523Z" />
            <path fill="#cb9251" opacity=".62" d="M385 527Q337 535 420 552Q504 565 413 578Q379 584 402 599Q339 586 409 571Q471 558 399 554Q321 537 385 527" />
            <g transform="translate(386 524) scale(.86)">
                <Cottage second={false} singleLight watching />
                <ellipse cx="45" cy="-27" rx="131" ry="108" fill="url(#hearth)" className="windows-beacon" />
            </g>
            <g fill="#081e32">
                <use href="#windows-stand" transform="translate(21 511) rotate(15) scale(.51 .39)" />
                <use href="#windows-stand" transform="translate(447 659) rotate(17) scale(.67 .45)" />
                <Trees positions={[[279, 566, .45], [311, 587, .24], [488, 649, .34], [550, 657, .44], [690, 679, .43]]} />
            </g>
        </>
    );
}

export default function WindowHills() {
    return (
        <>
            <CottagePaint />
            <defs>
                <linearGradient id="windows-opal" x2=".17" y2="1">
                    <stop stopColor="#a7f4ff" /><stop offset=".5" stopColor="#463780" /><stop offset="1" stopColor="#77d4dd" />
                </linearGradient>
                <linearGradient id="windows-far" gradientUnits="userSpaceOnUse" x2="0" y1="361" y2="468">
                    <stop stopColor="#213e56" /><stop offset="1" stopColor="#102c46" />
                </linearGradient>
                <linearGradient id="windows-near" gradientUnits="userSpaceOnUse" x2="0" y1="514" y2="622">
                    <stop stopColor="#183b48" /><stop offset=".58" stopColor="#0b2438" /><stop offset="1" stopColor="#07182e" />
                </linearGradient>
                {pines.map((boughs, i) => (
                    <g key={i} id={`windows-pine-${i}`}>
                        <path d="M-4 0L0-300 4 0Z" /><path d={boughs} />
                    </g>
                ))}
                <g id="windows-stand">
                    {stand.map((pose, i) => <use key={pose} href={`#windows-pine-${i % 2}`} transform={pose} />)}
                </g>
            </defs>
            <path d="M-400 90Q-53 108 173 173T521 252Q611 242 678 285Q737 310 840 237Q901 196 960 218T1143 194Q1425 129 2110 48V575H-400Z" className="windows-ridge" fill="#345775" />
            <ellipse fill="url(#windows-vapour)" cx="750" cy="342" rx="693" ry="139" />
            <path d={first} className="windows-pines" fill="#265175" />
            <ellipse fill="url(#windows-vapour)" cx="806" cy="361" rx="790" ry="54" />
            <path d={second} className="windows-woods" fill="#193b5a" />
            <ellipse fill="url(#windows-vapour)" cx="927" cy="404" rx="782" ry="83" />
            <path d={third} fill="#153853" />
            <ellipse fill="url(#windows-vapour)" cx="649" cy="471" rx="491" ry="72" opacity=".74" />
            <g className="windows-sunset">
                <ellipse cx="723" cy="329" rx="610" ry="163" fill="url(#windows-afterglow)" />
            </g>
            <path d={fourth} fill="#102d45" />
            <FarSlope />
            <g fill="#102d45">
                <use href="#windows-stand" transform="translate(569 549) rotate(6) scale(.53 .31)" />
                <use href="#windows-stand" transform="translate(634 595) rotate(-5) scale(.76 .38)" />
            </g>
            <g fill="url(#windows-vapour)">
                <ellipse cx="882" cy="551" rx="564" ry="69" opacity=".56" />
                <ellipse cx="1305" cy="455" rx="261" ry="59" opacity=".45" />
                <g className="forest-fog">
                    <ellipse cx="683" cy="515" rx="316" ry="27" opacity=".49" />
                    <ellipse cx="1047" cy="486" rx="354" ry="37" opacity=".59" />
                </g>
            </g>
            <g opacity=".78">
                <path fill="#40769b" d="M538 556Q764 514 970 531L828 543 945 548 742 580 649 571Z" />
                <path stroke="#fbd598" opacity=".77" strokeWidth="2" d="M721 539h85m-101 6h44m9 3h47m-70 5h51m-21 7h18" />
                <path stroke="#ace3ff" opacity=".65" strokeWidth="2" d="M600 555h81m110-22h73m-50 22h28m-174 5h26" />
            </g>
            <g fill="#0b243b">
                <path d="M391 688Q960 617 1154 546Q1430 468 2100 335V1690H391Z" />
                <use href="#windows-stand" transform="translate(761 658) rotate(-11) scale(.74 .47)" />
                <use href="#windows-stand" transform="translate(1104 606) rotate(-12) scale(1.1 .75)" />
            </g>
            <ellipse fill="url(#windows-vapour)" cx="993" cy="620" rx="727" ry="81" opacity=".36" />
            <NearSlope />
            <g fill="#07182e">
                <path d="M-490 621Q517 660 746 715Q982 684 1227 644T2095 321V2120H-490Z" />
                <use href="#windows-stand" transform="translate(652 778) rotate(-9) scale(.86 .7)" />
                <use href="#windows-stand" transform="translate(1038 739) rotate(-12) scale(1.12 1.06)" />
                <Trees positions={[[69, 660, 1.72], [142, 650, 1.12], [195, 703, 1.31], [655, 811, .88],
                    [771, 784, .65], [1057, 728, .9], [1284, 731, 1.07], [1424, 687, 1.6], [1536, 684, 2.11]]} />
            </g>
            <g fill="#041027">
                <path d="M-530 279Q18 508 194 623T818 816Q1272 696 1518 539T2140 363V2480H-530Z" />
                <Trees positions={[[-171, 584, 2.19], [15, 641, 2.61], [111, 715, 1.41], [286, 798, 1.02],
                    [1222, 843, 1.11], [1380, 761, 1.09], [1497, 746, 1.7], [1622, 669, 2.79], [1752, 609, 2.24]]} />
            </g>
        </>
    );
}
