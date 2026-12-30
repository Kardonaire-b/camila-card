import { memo } from 'react';
import { TeaCup, TeaPaint } from './TeaCup';
import type { Lang } from '../translations/translations';
import { Constellation } from './Constellation';
import { randomSource } from './landscape';

function woodgrain() {
    const random = randomSource(981);
    let lines = '';
    for (let i = 0; i < 206; i++) {
        const x = Math.round(random() * 2150 - 246);
        const y = 463 + Math.round(random() * 358);
        const w = 20 + Math.round(random() * 220);
        lines += `M${x} ${y}q${w / 2} ${Math.round(random() * 9 - 4)} ${w} 0q-${Math.round(w * .7)} 3 -${w} 0Z`;
    }
    return lines;
}

const grain = woodgrain();
const notebook = {
    ru: ['Луна опять зацепилась', 'за верхушку сосны.', 'Интересно, видно ли её', 'с другого края леса?'],
    es: ['La luna se enredó otra vez', 'en la punta del pino.', '¿Se verá desde el otro', 'extremo del bosque?'],
};

function Journal({ lang }: { lang: Lang }) {
    return (
        <g>
            <ellipse cx="800" cy="614" rx="305" ry="29" fill="#1e111d" opacity=".77" />
            <path d="M509 618L566 490 795 493 1001 486 1061 617Q934 601 817 627L779 630Q650 605 509 628Z" stroke="#481c22" strokeWidth="12" fill="#a64329" strokeLinejoin="round" />
            <path fill="#c08042" stroke="#633622" strokeWidth="2" d="M514 616L562 493Q656 477 792 500Q870 469 995 482L1057 615Q925 599 806 620H780Q643 601 514 623Z" />
            <path d="M518 616Q662 591 780 615M520 609Q639 588 777 609M808 615Q938 591 1053 610M814 608Q926 585 1050 603" stroke="#f8ce83" strokeWidth="2" fill="none" />
            <path d="M519 605L575 487Q714 467 792 499L791 613Q694 576 519 605Z" fill="url(#left-leaf)" />
            <path d="M792 499Q856 461 991 480L1047 600Q891 574 791 613Z" fill="url(#right-leaf)" />
            <path fill="none" stroke="#fff0a8" strokeWidth="2.5" d="M519 605L575 487Q714 467 792 499Q856 461 991 480" />
            <g fill="#64361f" fontFamily="'Segoe Print', 'Bradley Hand', Georgia, serif" fontSize="14" fontStyle="italic">
                {notebook[lang].map((line, i) => (
                    <g key={line} transform={`translate(${593 - i * 7} ${511 + i * 19})`}>
                        <path id={`note-${i}`} d="M0 0Q85-16 196 1" fill="none" />
                        <text><textPath href={`#note-${i}`}>{line}</textPath></text>
                    </g>
                ))}
            </g>
            <path d="M595 574Q670 562 748 577M836 580Q919 564 997 578" fill="none" stroke="#ab6439" opacity=".55" />
            <path d="M680 570l3-6 3 6-3 6zM915 573l3-6 3 6-3 6z" fill="#84422b" />
            <g className="journal-map" transform="translate(844 491) skewX(13) scale(.82 .62)" color="#74402a">
                <Constellation />
                <path d="M-9 8q-11 23 12 16Q-17 42-22 18Z" fill="#9e5422" />
            </g>
            <path d="M793 502Q804 570 817 625L844 673 826 668 818 682 800 628Z" fill="#7c2027" />
            <path d="M793 502L806 620 823 663" stroke="#e86932" strokeWidth="2" fill="none" />
        </g>
    );
}

function Candle() {
    return (
        <g transform="translate(490 530)">
            <ellipse cx="-25" cy="17" rx="105" ry="14" fill="#2f1520" opacity=".7" />
            <path fill="none" stroke="url(#study-brass)" strokeWidth="10" d="M-45-3C-112-4-79-76-51-44Q-42-34-59-24" />
            <path fill="url(#study-brass)" stroke="#613123" strokeWidth="2" d="M-65-9Q-55 17-32 14L-30 20H30L33 14Q58 15 66-9Z" />
            <ellipse cy="-9" rx="65" ry="14" fill="#67341d" stroke="#f5b553" strokeWidth="3" />
            <path fill="url(#study-brass)" d="M-36-9L-14-20V-44Q-37-48-37-64H37Q36-48 14-44V-20L36-9Q0-2-36-9Z" />
            <ellipse cy="-64" rx="39" ry="7" fill="#aa5c25" stroke="#ffdb7d" strokeWidth="2" />
            <path fill="url(#wax)" d="M-26-158H26V-63Q-3-56-26-65Z" />
            <path fill="#ffdc8a" d="M-26-158Q-6-169 13-158L26-157V-110Q22-103 19-112L18-140Q11-150 6-139L4-122Q1-116-3-123L-4-137Q-9-146-12-136L-13-91Q-17-83-20-91V-137Q-21-141-26-140Z" />
            <ellipse cy="-157" rx="24" ry="6" fill="#ffedab" />
            <g className="study-glow">
                <circle cy="-183" r="298" fill="url(#study-amber)" opacity=".35" />
                <circle cy="-183" r="101" fill="url(#study-amber)" opacity=".82" />
            </g>
            <path stroke="#62361a" strokeWidth="3" fill="none" d="M0-156q2-10-4-20" />
            <g transform="translate(0 -163)">
                <g className="study-flame">
                    <path fill="#ffac29" d="M-6 0C-22-15 1-44-3-60C4-36 28-11 7 0Z" />
                    <path fill="#fffdd9" d="M-5-2C-16-20 2-29-2-51C2-34 21-14 5-2Z" />
                    <path fill="#ffed72" d="M-3-1Q-8-8 1-21Q-1-12 5-4Z" />
                </g>
            </g>
        </g>
    );
}

function Quill() {
    return (
        <g transform="translate(1076 516)">
            <ellipse cy="8" rx="70" ry="12" fill="#1e1321" />
            <path fill="url(#ink)" stroke="#110f23" strokeWidth="3" d="M-43 0V-37L-20-54V-71H20V-54L43-37V0Q0 12-43 0Z" />
            <path fill="#151328" d="M-34-30H36L39-4Q0 3-38-4Z" />
            <path fill="#d8ae72" d="M-17-31H17V-6H-17Z" />
            <path stroke="#55282b" fill="none" d="M-13-28H13V-9H-13ZM0-24l4 6-4 5-4-5Z" />
            <path stroke="#ffd083" strokeWidth="3" strokeLinecap="round" d="M-37-25v12m4-28 12-9" />
            <rect x="-26" y="-72" width="52" height="16" rx="3" fill="url(#study-brass)" />
            <ellipse cy="-72" rx="23" ry="4" fill="#140e1e" stroke="#ffdb87" strokeWidth="2" />
            <g transform="translate(2 -71) rotate(32)">
                <path fill="url(#feather)" d="M0-45Q-26-87-30-126L-19-116-32-140Q-28-218 7-256Q36-219 35-163L19-139 33-149Q28-115 14-99L25-108Q21-76 0-45Z" />
                <path fill="#ac6160" opacity=".34" d="M0-45Q-26-87-30-126L-19-116-32-140Q-28-218 7-256Q-5-171 0-45Z" />
                <path fill="none" stroke="#774044" opacity=".43" strokeWidth="1.4" d="M0-96l-28-36m29 25 24-36M0-87l21-30M0-131l-29-35m29 18 30-36M2-160l-22-29m24 15 22-30M3-181l-15-27" />
                <path d="M-3 0Q-8-152 7-241Q-2-125 3 0Z" fill="#ffdd94" />
            </g>
        </g>
    );
}

function Stack() {
    return (
        <g transform="translate(220 549)">
            <ellipse cy="4" rx="190" ry="22" fill="#29151e" opacity=".69" />
            {['#2a4352', '#7d342e', '#394638'].map((color, i) => (
                <g key={color} transform={`translate(${i === 1 ? 19 : 0} ${-i * 49}) rotate(${i === 2 ? -4 : 1})`}>
                    <path fill={color} stroke="#24172a" strokeWidth="3" strokeLinejoin="round" d="M-157-37L-61-55 153-51 61-34Z" />
                    <path fill="url(#cover-light)" d="M-157-37L-61-55 153-51 61-34Z" />
                    <path fill="none" stroke="#d49854" opacity=".68" d="M-123-39L-55-52 117-49 51-37Z" />
                    <path fill={color} stroke="#24172a" strokeWidth="3" d="M-157-37L61-34 153-51V-5L59 8-158 5Q-174-14-157-37Z" />
                    <path fill="#b57440" stroke="#642f20" strokeWidth="2" d="M63-29L152-45V-11L63 2Z" />
                    <path stroke="#ffcc78" opacity=".7" strokeWidth="2" d="M70-22l80-15M69-9l75-12M72-6l65-9" />
                    <path d="M-143-35V3M-135-35V3M35-32V5M43-32V5M-89-27H-8V-5H-89Z" stroke="#c68a4e" strokeWidth="3" fill="none" />
                    <use href="#brass-star" transform="translate(-48 -16) scale(.45)" />
                </g>
            ))}
        </g>
    );
}

export default memo(function WritingDesk({ lang }: { lang: Lang }) {
    return (
        <>
            <defs>
                <linearGradient id="cover-light">
                    <stop stopColor="#18132a" stopOpacity=".38" />
                    <stop offset="1" stopColor="#ffc474" stopOpacity=".38" />
                </linearGradient>
                <linearGradient id="left-leaf">
                    <stop stopColor="#ffc673" /><stop offset=".26" stopColor="#fff1b6" />
                    <stop offset=".84" stopColor="#e9b769" /><stop offset="1" stopColor="#985227" />
                </linearGradient>
                <linearGradient id="right-leaf">
                    <stop stopColor="#71351d" /><stop offset=".13" stopColor="#e6a954" />
                    <stop offset=".6" stopColor="#fdd18a" /><stop offset="1" stopColor="#bc7846" />
                </linearGradient>
                <linearGradient id="wax">
                    <stop stopColor="#ad522e" /><stop offset=".39" stopColor="#feb15a" />
                    <stop offset=".8" stopColor="#ffd678" /><stop offset="1" stopColor="#b34b27" />
                </linearGradient>
                <linearGradient id="ink">
                    <stop stopColor="#6c3b35" /><stop offset=".23" stopColor="#a1684f" />
                    <stop offset=".45" stopColor="#351f34" /><stop offset="1" stopColor="#0b1324" />
                </linearGradient>
                <linearGradient id="feather" x2=".3" y2="1">
                    <stop stopColor="#fff2c6" /><stop offset=".74" stopColor="#ce925f" /><stop offset="1" stopColor="#744139" />
                </linearGradient>
                <TeaPaint />
                <radialGradient id="walnut" gradientUnits="userSpaceOnUse" cx="577" cy="481" r="850" gradientTransform="translate(0 250) scale(1 .48)">
                    <stop stopColor="#ffb355" /><stop offset=".42" stopColor="#a34f2b" />
                    <stop offset=".8" stopColor="#502532" /><stop offset="1" stopColor="#211427" />
                </radialGradient>
            </defs>
            <path fill="url(#walnut)" d="M-700 463H2300V1890H-700Z" />
            <path fill="#3c141e" opacity=".36" d={grain} />
            <path stroke="#1e0d1c" strokeWidth="4" opacity=".62" d="M-400 503H2100M-400 564H2100M-400 656H2100M-400 798H2100" />
            <path stroke="#eeb875" strokeWidth="2" opacity=".4" d="M31 506H1433M99 567H1152M177 660H1059" />
            <path fill="#150c21" opacity=".38" d="M943 480L1278 522 1490 551 1384 587 1101 524Z" />
            <path fill="#2a1221" opacity=".54" d="M566 486L1254 599 1030 637 838 620Z" />
            <Stack />
            <g transform="translate(1245 557)"><TeaCup /></g>
            <Quill />
            <Candle />
            <Journal lang={lang} />
        </>
    );
});
