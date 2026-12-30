import { memo } from 'react';
import { pine, randomSource, ridge, stars } from './landscape';

const random = randomSource(9843);
const spruce = pine(729, 15);
const pinpoints = stars(712, 1540);
const dust = stars(283, 2150, true);
const far = ridge(712, 35, x => 68 - 32 * Math.sin(x / 121) - 39 * Math.cos(x / 208), -1510, 1510);
const middle = ridge(478, 53, x => 121 - 34 * Math.cos((x - 210) / 126) - 32 * Math.sin(x / 202), -1510, 1510);
const westBank = ridge(892, 32, x => 132 - 25 * Math.cos(x / 138), -715, 269);
const eastBank = ridge(594, 34, x => 159 - (x - 467) * .06, 467, 1100);
const grove = Array.from({ length: 48 }, (_, i) => {
    const x = (i < 28 ? -1140 + i * 37 : 543 + (i - 28) * 32) + Math.round(random() * 18);
    const y = 224 - 72 * Math.cos((x + 34) / 152) + Math.round(random() * 39);
    const s = (.16 + random() * .47).toFixed(2);
    return `translate(${x} ${y}) scale(${s})`;
});
const pool = Array.from({ length: 122 }, () => {
    const y = 99 + Math.round(random() * 350);
    return `M${Math.round(random() * 825 - 254)} ${y}h${Math.round(8 + random() * 48)}`;
}).join('');
const channel = 'M214 85C622 98 223 146 89 151C-148 166-140 211 205 223C671 239 539 277 338 294C123 315-236 302-279 436Q-274 590 209 707H851C992 515 77 518 21 441C-16 364 429 385 611 288C771 211 438 206 231 204C-113 200 13 171 148 164C378 147 648 91 214 85Z';

function Sky({ moon }: { moon: number }) {
    return (
        <>
            <defs>
                <linearGradient id="beam-night" gradientUnits="userSpaceOnUse" y1="-502" x2="0" y2="140">
                    <stop stopColor="#090e2b" /><stop offset=".32" stopColor="#172859" />
                    <stop offset=".57" stopColor="#426f9d" /><stop offset=".83" stopColor="#8dc9d3" />
                    <stop offset="1" stopColor="#ffe4b7" />
                </linearGradient>
                <linearGradient id="beam-morning" gradientUnits="userSpaceOnUse" x2="0" y1="-432" y2="102">
                    <stop stopColor="#121332" /><stop offset=".31" stopColor="#423966" />
                    <stop offset=".6" stopColor="#ac627a" /><stop offset=".84" stopColor="#ffa069" />
                    <stop offset="1" stopColor="#fff9b7" />
                </linearGradient>
                <linearGradient id="beam-range" x2=".04" y2="1">
                    <stop stopColor="#696294" /><stop offset=".57" stopColor="#374672" /><stop offset="1" stopColor="#85bdd4" />
                </linearGradient>
                <linearGradient id="beam-river" gradientUnits="userSpaceOnUse" x1="85" x2="411" y1="0" y2="60">
                    <stop stopColor="#437ba1" /><stop offset=".42" stopColor="#ecac81" />
                    <stop offset=".59" stopColor="#ffe5a7" /><stop offset="1" stopColor="#72638b" />
                </linearGradient>
                <radialGradient id="beam-mist">
                    <stop stopColor="#e9d8e3" stopOpacity=".89" /><stop offset=".47" stopColor="#aec5df" stopOpacity=".56" />
                    <stop offset="1" stopColor="#79b2d5" stopOpacity="0" />
                </radialGradient>
                <path id="beam-cloud" d="M-346 7Q-244-3-186-3Q-158-20-81-16Q-24-46 60-27L108-29Q146-25 185-8Q290-4 357 0Q48 15-346 7M-159 19Q-48 9 123 13Q-8 22-159 19" />
                <path id="reply-star" d="M0-10Q1-1 8 0Q1 1 0 10Q-1 1-8 0Q-1-1 0-10Z" />
                <g id="beam-fir"><path d="M-5 0L0-300 5 0Z" /><path d={spruce} /></g>
                <clipPath id="beam-water"><path d={channel} /></clipPath>
            </defs>
            <rect x="-1660" y="-2400" width="3320" height="3800" fill="url(#beam-night)" />
            <rect x="-1660" y="-2400" width="3320" height="3800" fill="url(#beam-morning)" className="beam-dawn" />
            <g fill="none" stroke="#f2faff" strokeLinecap="round">
                <path d={pinpoints} strokeWidth="1.7" transform="translate(-800 -411)" opacity=".78" />
                <path d={pinpoints} strokeWidth="1.4" transform="translate(-800 -1172)" />
                <path d={dust} transform="translate(-700 -459)" strokeWidth="1.4" opacity=".36" />
            </g>
            {[[55,-189],[-343,-247],[256,-121],[-505,-114],[130,-328],[513,-225],[-192,-186],[17,-74]].map(([x, y], i) => (
                <use key={x} href="#reply-star" x={x} y={y} fill="#fffeda" className="forest-twinkle" style={{ animationDelay: -i * .61 + 's' }} />
            ))}
            <g transform={`translate(${moon} -237)`}>
                <circle r="169" fill="url(#beam-mist)" opacity=".58" />
                <circle r="41" fill="#fff7d5" />
                <path fill="#c7c9d4" opacity=".48" d="M-37-6Q-29-34-8-35L-7-28-24-13-24-7ZM-19 14L-7 8 0 15-9 25ZM11 32L24 14 30 18 24 26Z" />
            </g>
            <g className="forest-cloud" fill="#fed0b3">
                <use href="#beam-cloud" transform="translate(-256 -149) scale(1.2 .55)" opacity=".31" />
                <use href="#beam-cloud" transform="translate(448 -201) scale(.9 .22)" opacity=".58" />
                <use href="#beam-cloud" transform="translate(196 -99) scale(1.34 .52)" opacity=".51" />
                <use href="#beam-cloud" transform="translate(-729 -276) scale(1.08 .52)" opacity=".29" />
            </g>
            <path fill="url(#beam-range)" d="M-1520 57L-938-41-715-138-584-54-493-71-269 2-129-54-52-16 45-64 148-5 231-33 345-110 409-63 485-76 629-20 780-125 971-29 1530 39V224H-1520Z" />
            <path fill="#fbd6c3" opacity=".77" d="M-828-89L-715-138-627-81-713-122-707-110-733-119ZM-188-29L-129-54-85-32-127-45-143-27-143-41ZM-5-39L45-64 90-38 45-55 37-44 35-51ZM247-44L345-110 409-63 356-84 346-97 339-80 318-69 325-84ZM699-69L780-125 843-93 780-113 758-90 764-102Z" />
            <path d={far} fill="#354670" />
            <ellipse cy="39" rx="1493" ry="94" fill="url(#beam-mist)" opacity=".78" />
            <path d={middle} fill="#1b3857" />
            <g className="forest-fog">
                <ellipse cx="303" cy="125" rx="1050" ry="73" fill="url(#beam-mist)" />
                <ellipse cx="-570" cy="152" rx="530" ry="88" fill="url(#beam-mist)" />
            </g>
        </>
    );
}

const Water = memo(function Water({ sweep }: { sweep: number }) {
    return (
        <>
            <path d="M-1600 151C-622 252-308 159-136 123Q0 98 261 110Q523 125 846 124L1600 144V2600H-1600Z" fill="#233f5f" />
            <path d={westBank + eastBank} fill="#233f5f" />
            <g fill="#122c49">{grove.map(p => <use key={p} href="#beam-fir" transform={p} />)}</g>
            <path d="M-1600 180Q-628 262-109 170L-51 212Q301 264 535 185L1600 204V2600H-1600Z" fill="#102540" />
            <path fill="#3e688a" d={channel} />
            <path className="beam-sunwater" fill="url(#beam-river)" d={channel} />
            <g clipPath="url(#beam-water)">
                <path d={pool} stroke="#ffedba" strokeWidth="2" opacity=".77" />
                <path d={pool} transform="translate(6 8)" stroke="#fdd791" strokeWidth="2.5" className="forest-water" />
                <g key={sweep} fill="url(#beam-glow)">
                    <ellipse cx="312" cy="129" rx="151" ry="48" className="beam-reflection" />
                    <ellipse cx="209" cy="217" rx="169" ry="34" className="beam-reflection" />
                    <ellipse cx="142" cy="332" rx="207" ry="60" className="beam-reflection" />
                </g>
            </g>
            <ellipse cx="271" cy="93" rx="469" ry="48" opacity=".82" fill="url(#beam-mist)" />
            <path d="M-220 371Q-76 251 248 291Q34 210-117 229L-470 306ZM293 205Q580 190 774 145L766 354Q679 202 293 205Z" fill="#152e4c" />
            <g fill="#152e4c">
                {[[102,194,.12],[119,194,.17],[135,200,.11],[149,197,.09],[210,198,.13],[232,201,.2],[253,200,.11],[419,201,.19],[441,202,.29],[464,204,.17]].map(([x, y, s]) => (
                    <use key={x} href="#beam-fir" transform={`translate(${x} ${y}) scale(${s})`} />
                ))}
            </g>
            <g fill="#0f213b">
                {[[71,279,.38],[12,285,.57],[132,276,.23],[174,280,.33],[-26,291,.39],[493,210,.24],[539,213,.32],[580,214,.46],[632,221,.27]].map(([x, y, s]) => (
                    <use key={x} href="#beam-fir" transform={`translate(${x} ${y}) scale(${s})`} />
                ))}
            </g>
            <ellipse cx="374" cy="347" rx="642" ry="102" opacity=".5" fill="url(#beam-mist)" />
        </>
    );
});

export default memo(function BeamValley({ width, sweep }: { width: number; sweep: number }) {
    return (
        <>
            <Sky moon={Math.min(379, width * .31)} />
            <g transform={`scale(${Math.min(1.53, width / 1580)} 1)`}><Water sweep={sweep} /></g>
        </>
    );
});
