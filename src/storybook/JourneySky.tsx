import { memo } from 'react';
import { stars } from './landscape';

const pinpoints = stars(403, 2600);
const bright = stars(662, 233);
const sparks = [[97, 118], [217, 56], [295, 153], [431, 94], [572, 198], [685, 79], [804, 127],
    [875, 32], [961, 182], [1010, 75], [1200, 58], [1279, 183], [1384, 121], [1455, 49]];

function Paint() {
    return (
        <defs>
            <linearGradient id="flight-blue" gradientUnits="userSpaceOnUse" x2="0" y1="-170" y2="471">
                <stop stopColor="#03091c" /><stop offset=".32" stopColor="#101b46" /><stop offset=".57" stopColor="#245585" />
                <stop offset=".82" stopColor="#76badb" /><stop offset="1" stopColor="#ffedcd" />
            </linearGradient>
            <linearGradient id="flight-day" gradientUnits="userSpaceOnUse" x2="0" y1="-270" y2="395">
                <stop stopColor="#141b46" /><stop offset=".47" stopColor="#76609c" /><stop offset=".69" stopColor="#ed8990" />
                <stop offset=".87" stopColor="#ffcc7d" /><stop offset="1" stopColor="#fff8bf" />
            </linearGradient>
            <linearGradient id="flight-veil" x2=".03" y2="1">
                <stop stopColor="#65a6ff" stopOpacity="0" /><stop offset=".55" stopColor="#5cc2e5" stopOpacity=".14" />
                <stop offset=".92" stopColor="#5ef9cb" stopOpacity=".58" /><stop offset="1" stopColor="#97ffd7" stopOpacity=".06" />
            </linearGradient>
            <radialGradient id="flight-halo">
                <stop stopColor="#ffffeb" /><stop offset=".24" stopColor="#baf5ff" stopOpacity=".71" />
                <stop offset=".53" stopColor="#80dbff" stopOpacity=".25" /><stop offset="1" stopColor="#99d4ff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="flight-haze">
                <stop stopColor="#ceefff" stopOpacity=".81" /><stop offset=".46" stopColor="#91cfe6" stopOpacity=".57" />
                <stop offset="1" stopColor="#85cdee" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="flight-amber">
                <stop stopColor="#fffccb" /><stop offset=".32" stopColor="#ffdf79" stopOpacity=".81" />
                <stop offset="1" stopColor="#ff9256" stopOpacity="0" />
            </radialGradient>
            <path id="flight-star" d="M0-10Q1-1 7 0Q1 1 0 10Q-1 1-7 0Q-1-1 0-10" />
            <path id="flight-cloud" d="M-320 8Q-231-7-179-4Q-140-22-100-16Q-79-42-41-36Q10-62 68-25Q104-31 151-12Q194-6 296 3Q201 3 153 8L226 15Q74 10-22 8Q-193-2-320 8M-241 18Q-139 7-31 21Q-114 15-241 18Z" />
        </defs>
    );
}

function Night() {
    return (
        <g className="journey-night">
            <g className="forest-cloud" fill="url(#flight-veil)">
                <path d="M-560-341H1980L1517-141C1040-99 978 95 577 115S187 289-560 224Z" opacity=".67" />
                <path d="M-560-239H1684C948-20 746 90 404 115S32 259-560 233Z" opacity=".44" />
                <path d="M-560-194H1398C944-96 740 46 488 67S31 164-560 179Z" opacity=".36" />
            </g>
            <g strokeLinecap="round" fill="none">
                <path d={pinpoints} stroke="#cbe8ff" strokeWidth="1.41" opacity=".8" />
                <path d={bright} stroke="#fff9de" strokeWidth="2.5" />
                <path d={pinpoints} transform="translate(0 -680)" stroke="#9ccdff" strokeWidth="1.7" />
            </g>
            {sparks.map(([x, y], i) => (
                <g key={x} transform={`translate(${x} ${y}) scale(${.48 + i % 4 * .13})`}>
                    <g className="forest-twinkle" style={{ animationDelay: -i * .58 + 's' }}>
                        <circle r="23" fill="url(#flight-halo)" opacity=".54" />
                        <use href="#flight-star" fill="#fff9d4" />
                    </g>
                </g>
            ))}
            <g className="journey-moon">
                <g transform="translate(1090 153)">
                    <circle r="261" fill="url(#flight-halo)" />
                    <circle r="67" fill="#fffce1" />
                    <path fill="#c4d8d4" opacity=".47" d="M-61-9Q-52-52-14-58L-4-47-25-35-18-26-37-22-45-4ZM-33 20L-22 10-6 20-13 36-25 32ZM12 45L32 29 48 33 31 48Z" />
                    <ellipse className="forest-cloud" cy="47" rx="152" ry="4" fill="#fffdea" opacity=".45" />
                </g>
            </g>
        </g>
    );
}

function Dawn() {
    return (
        <g className="journey-dawn">
            <rect x="-600" y="-2100" width="2800" height="2910" fill="url(#flight-day)" />
            <g className="journey-sun">
                <circle cx="574" cy="243" r="366" fill="url(#flight-amber)" />
                <circle cx="574" cy="243" r="54" fill="#ffffdf" />
            </g>
            <g fill="#fee2a1" opacity=".64">
                <use href="#flight-cloud" transform="translate(284 184) scale(.94 .32)" />
                <use href="#flight-cloud" transform="translate(811 273) scale(.96 .18)" />
                <use href="#flight-cloud" transform="translate(1202 123) scale(1.64 .72)" />
            </g>
            <g fill="#c97483" opacity=".69">
                <use href="#flight-cloud" transform="translate(1207 116) scale(1.64 .72)" />
                <use href="#flight-cloud" transform="translate(251 177) scale(.96 .34)" />
            </g>
        </g>
    );
}

// Different speeds for the peaks and their foothills give the flight a sense of depth.
const peaks = [
    [-245, 227, 1.3], [143, 160, -.85], [420, 223, .8], [785, 302, -.59],
    [1283, 242, .82], [1592, 104, -1.49], [1870, 203, .78], [2185, 239, -1.04],
    [2516, 159, 1.13], [2945, 238, -.83], [3356, 144, 1.36],
];

function Peaks() {
    return (
        <g className="journey-layer journey-peaks">
            <defs>
                <linearGradient id="summit-rock" x2="0" y2="1">
                    <stop stopColor="#356292" /><stop offset=".52" stopColor="#5889b0" /><stop offset="1" stopColor="#a2cadd" />
                </linearGradient>
                <g id="summit">
                    <path fill="url(#summit-rock)" d="M-451 277L-340 205-305 203-245 139-206 132-140 63-122 72-89 56-65 61-41 27-25 24 0 0 34 26 42 23 95 77 113 76 161 120 185 111 222 148 240 147 297 202 333 197 475 306V507H-451Z" />
                    <path fill="#233a6a" opacity=".57" d="M0 0L34 26 42 23 95 77 113 76 161 120 185 111 222 148 240 147 297 202 333 197 475 306 151 230 120 191 143 197 75 126 88 177 24 104-3 94 22 82-4 42Z" />
                    <path fill="#84b0cc" d="M-290 186L-206 132-140 63-122 72-87 62-151 89-137 92-196 131-176 130-213 143ZM0 0L-65 61-124 135-85 108-101 143-41 89-48 111-10 54-32 62Z" />
                    <path fill="#bedfeb" d="M-206 132L-140 63-122 72-89 56-65 61-41 27-25 24 0 0 34 26 42 23 95 77 58 56 37 37 44 53 10 29 25 73-3 38-24 71-18 49-73 95-48 61-116 92-136 79-169 113-158 91Z" />
                    <path fill="#edf5fa" d="M-54 47L-40 27-25 24 0 0-10 22-32 35-27 30ZM143 137L185 111 222 148 189 128 195 141 174 126Z" />
                    <path fill="#91c1d9" opacity=".68" d="M-219 207L-142 126-180 175-147 159-227 221ZM-45 155L-1 76-18 132-37 143-55 168ZM55 92L102 136 69 116ZM121 140L158 165 208 223Z" />
                </g>
            </defs>
            {peaks.map(([x, y, size]) => (
                <use key={x} href="#summit" transform={`translate(${x} ${y}) scale(${size} ${Math.abs(size)})`} />
            ))}
        </g>
    );
}

export default memo(function JourneySky() {
    return (
        <>
            <Paint />
            <rect x="-600" y="-2100" width="2800" height="2910" fill="url(#flight-blue)" />
            <Night />
            <Dawn />
            <g className="journey-storm">
                <g fill="#253c63">
                    <use href="#flight-cloud" transform="translate(283 86) scale(2.6 3.4)" />
                    <use href="#flight-cloud" transform="translate(1240 101) scale(2.7 3.7)" />
                </g>
                <use href="#flight-cloud" fill="#50678b" opacity=".74" transform="translate(686 162) scale(1.9 1.4)" />
            </g>
            <g className="forest-cloud" fill="#c0e1ff" opacity=".28">
                <use href="#flight-cloud" transform="translate(82 228) scale(1.34 .52)" />
                <use href="#flight-cloud" transform="translate(1402 231) scale(1.67 .45)" />
            </g>
            <Peaks />
            <ellipse cx="806" cy="375" rx="1418" ry="119" fill="url(#flight-haze)" />
        </>
    );
});
