import Cottage, { CottagePaint } from './Cottage';
import { pine, randomSource, ridge, stars } from './landscape';

const fir = pine(728, 20);
const highForest = ridge(90, 42, x => 362 - Math.abs(x - 949) * .18 + Math.sin(x / 64) * 12);
const lowForest = ridge(34, 65, x => 396 - Math.abs(x - 953) * .18 + Math.sin(x / 53) * 18);
const sky = stars(202, 1960);
const random = randomSource(230);

function reflection(cx: number, spread: number, depth: number, count: number) {
    let d = '';
    for (let i = 0; i < count; i++) {
        const z = random();
        const width = Math.round((random() + .08) * (4 + z * 26));
        const x = cx + (random() - .5) * spread * (.18 + z);
        d += `M${Math.round(x - width / 2)} ${Math.round(411 + depth * z)}h${width}`;
    }
    return d;
}

const moonPath = reflection(980, 254, 208, 155);
const housePath = reflection(1153, 77, 84, 39);
const ripples = reflection(918, 1680, 260, 404);

function Shore() {
    return (
        <>
            <path d="M-380 403V288C270 243 632 301 867 391L916 402ZM1056 403Q1143 335 1248 366L1534 257 2110 329V403Z" fill="#132040" />
            <g fill="#11213f">
                {[[660, 390, .97], [722, 398, .68], [758, 399, .51], [810, 399, .36], [834, 400, .17], [851, 399, .15], [874, 402, .087],
                    [1097, 390, .19], [1118, 379, .27], [1189, 372, .52], [1215, 379, .39], [1253, 375, .73],
                    [1297, 392, .95], [1346, 387, .59], [1389, 394, 1.16], [1460, 396, 1.29]].map(([x, y, scale]) =>
                    <use key={x} href="#reply-fir" transform={`translate(${x} ${y}) scale(${scale})`} />)}
            </g>
            <g transform="translate(1153 367) scale(-.29 .29)">
                <Cottage second />
            </g>
            <path d="M1031 403Q1126 356 1183 367T1328 360L1454 403ZM483 403L674 367Q760 370 892 403Z" fill="#0f203c" />
        </>
    );
}

export default function ReplyLake() {
    return (
        <>
            <CottagePaint />
            <defs>
                <linearGradient id="reply-sky" gradientUnits="userSpaceOnUse" x2="0" y1="-42" y2="407">
                    <stop stopColor="#080f29" /><stop offset=".42" stopColor="#1b3469" />
                    <stop offset=".78" stopColor="#536fa7" /><stop offset="1" stopColor="#e99e95" />
                </linearGradient>
                <linearGradient id="reply-water" gradientUnits="userSpaceOnUse" x2="0" y1="406" y2="641">
                    <stop stopColor="#d99ca4" /><stop offset=".16" stopColor="#627bb1" />
                    <stop offset=".54" stopColor="#29577e" /><stop offset="1" stopColor="#10283e" />
                </linearGradient>
                <radialGradient id="silver-mist">
                    <stop stopColor="#d7fcff" stopOpacity=".82" /><stop offset=".43" stopColor="#8ee1fe" stopOpacity=".43" />
                    <stop offset="1" stopColor="#64bcff" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="reply-sunrise">
                    <stop stopColor="#ffe7ac" /><stop offset=".35" stopColor="#ffaf76" stopOpacity=".8" />
                    <stop offset=".7" stopColor="#f57373" stopOpacity=".48" /><stop offset="1" stopColor="#b06ac2" stopOpacity="0" />
                </radialGradient>
                <path id="reply-star" d="M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10Z" />
                <g id="reply-fir"><path d="M-4 0L0-300 4 0Z" /><path d={fir} /></g>
                <g id="reply-bank"><Shore /></g>
                <linearGradient id="reply-fade" gradientUnits="userSpaceOnUse" x2="0" y1="401" y2="559">
                    <stop stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <mask id="reply-reflection"><rect x="0" y="403" width="1780" height="160" fill="url(#reply-fade)" /></mask>
            </defs>
            <rect x="-500" y="-1700" width="2620" height="2180" fill="url(#reply-sky)" />
            <path d={sky} stroke="#fff8e7" strokeWidth="1.7" strokeLinecap="round" opacity=".75" />
            <g fill="#ffefd2">
                {[[792, 151], [875, 193], [913, 89], [1041, 74], [1103, 143], [1151, 225], [1239, 102]].map(([x, y], i) => (
                    <use key={x} href="#reply-star" x={x} y={y} className="forest-twinkle" style={{ animationDelay: -i * .87 + 's' }} />
                ))}
            </g>
            <g className="reply-moon">
                <circle r="258" fill="url(#silver-mist)" />
                <circle r="124" fill="url(#silver-mist)" />
                <circle r="60" fill="none" stroke="#e6ffff" strokeWidth="1.4" opacity=".38" />
                <circle r="52" fill="#fffce4" stroke="#fff" strokeWidth="2" />
                <path fill="#bed0db" opacity=".43" d="M-47 0Q-48-24-22-42L-10-35-12-22-29-15-24-4-38 11ZM6 31L18 13 35 17 40 24 21 41Z" />
            </g>
            <path className="forest-cloud" d="M516 141Q618 149 793 194T1067 207Q892 241 732 195T516 177ZM964 263Q1104 202 1352 194Q1171 205 964 263Z" fill="#ebecff" opacity=".22" />
            <ellipse className="reply-dawn" cx="993" cy="375" rx="740" ry="535" fill="url(#reply-sunrise)" />
            <path d="M448 255L661 184 783 292 853 251 934 311 1058 227 1115 264 1211 198 1385 278 1578 224V424H448Z" fill="#445786" />
            <path d="M784 292L853 251 934 311 1058 227 1115 264 1211 198 1335 255 1210 215 1191 238 1184 230 1115 279 1060 241 1049 262 1036 255 985 294 998 279 934 320 857 263 843 278 838 270Z" fill="#c6d8ed" opacity=".73" />
            <path d={highForest} fill="#354975" />
            <ellipse cx="989" cy="363" rx="552" ry="82" fill="url(#silver-mist)" />
            <path d={lowForest} fill="#243961" />
            <ellipse cx="992" cy="395" rx="550" ry="98" fill="url(#silver-mist)" />
            <rect x="-500" y="402" width="2610" height="480" fill="url(#reply-water)" />
            <ellipse cx="980" cy="425" rx="201" ry="197" fill="url(#silver-mist)" />
            <ellipse cx="993" cy="424" rx="392" ry="142" fill="url(#reply-sunrise)" className="reply-dawn" />
            <use href="#reply-bank" />
            <g mask="url(#reply-reflection)" opacity=".56">
                <use href="#reply-bank" transform="translate(0 808) scale(1 -1)" />
            </g>
            <g fill="none" strokeLinecap="round" className="forest-water">
                <path d={ripples} stroke="#abdfff" strokeWidth="1.6" opacity=".48" />
                <path d={moonPath} stroke="#fffce0" strokeWidth="2" opacity=".83" />
                <path d={housePath} stroke="#ffc678" strokeWidth="1.7" opacity=".8" />
            </g>
            <ellipse className="forest-fog" cx="870" cy="403" rx="315" ry="28" fill="url(#silver-mist)" opacity=".55" />
            <g fill="#0a1b34">
                <use href="#reply-fir" transform="translate(1450 493) scale(1.62)" />
                <use href="#reply-fir" transform="translate(1334 513) scale(.89)" />
                <use href="#reply-fir" transform="translate(1586 510) scale(2.3)" />
                <path d="M1152 527Q1356 478 1518 466T2079 389V678H1339Z" />
            </g>
        </>
    );
}
