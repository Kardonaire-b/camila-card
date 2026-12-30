import { memo } from 'react';
import { stars } from './landscape';

const fine = stars(12, 920);
const bright = stars(235, 240);
const galaxy = stars(45, 1550, true);
const gems = [[103, 145], [307, 88], [405, 205], [528, 127], [604, 46], [710, 240],
    [777, 93], [992, 158], [1060, 65], [1197, 200], [1320, 95], [1450, 164], [595, 303]];

export default memo(function Sky({ height, moonX = 818 }: { height: number; moonX?: number }) {
    const moonY = 488 - height * .325;
    return (
        <>
            <defs>
                <linearGradient id="dusk" gradientUnits="userSpaceOnUse" x1="0" y1={488 - height * .56} x2="0" y2="512">
                    <stop stopColor="#050d29" />
                    <stop offset=".32" stopColor="#132654" />
                    <stop offset=".68" stopColor="#254c85" />
                    <stop offset=".88" stopColor="#649abd" />
                    <stop offset="1" stopColor="#ffe1c2" />
                </linearGradient>
                <radialGradient id="atmosphere">
                    <stop stopColor="#a2f5ff" stopOpacity=".62" />
                    <stop offset="1" stopColor="#56ceff" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="stardust">
                    <stop stopColor="#b397ff" stopOpacity=".42" />
                    <stop offset="1" stopColor="#8494fa" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="moonlight">
                    <stop stopColor="#fffde8" />
                    <stop offset=".21" stopColor="#ccf7ff" stopOpacity=".56" />
                    <stop offset=".43" stopColor="#82ebff" stopOpacity=".18" />
                    <stop offset="1" stopColor="#75cfff" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="moonDisc" x2=".3" y2="1">
                    <stop stopColor="#fffde7" /><stop offset="1" stopColor="#ceeff9" />
                </linearGradient>
                <linearGradient id="vapour" x2=".06" y2="1">
                    <stop stopColor="#94c6f6" stopOpacity="0" />
                    <stop offset=".78" stopColor="#bbd4ff" stopOpacity=".25" />
                    <stop offset="1" stopColor="#fce8ee" stopOpacity=".08" />
                </linearGradient>
                <path id="gleam" d="M0-9Q.6-.7 6 0 .6.5 0 9-.6.6-6 0-.6-.5 0-9Z" />
                <g id="cloudStrand">
                    <path d="M-85 66Q-20 41 40 43Q89 27 147 36Q219 9 254 19Q320 0 375 17Q458 47 696 84Q554 77 469 65Q587 91 736 98Q519 96 315 69Q156 55-85 66" />
                    <path d="M94 79Q178 59 346 80T647 110Q482 104 271 87T94 79M370 38Q517 49 619 72L565 68Z" />
                </g>
                <linearGradient id="meteorTail">
                    <stop stopColor="#bceaff" stopOpacity="0" />
                    <stop offset="1" stopColor="#ffffec" />
                </linearGradient>
            </defs>
            <rect x="-600" y="-2000" width="2800" height="2570" fill="url(#dusk)" />
            <ellipse cx="803" cy="392" rx="650" ry={height * .58} fill="url(#atmosphere)" />
            <g transform={`translate(0 ${moonY - 195})`}>
                <ellipse cx="613" cy="217" rx="640" ry="127" fill="url(#stardust)" transform="rotate(-26 613 217)" />
                <g strokeLinecap="round">
                    <path d={galaxy} stroke="#e2eaff" opacity=".49" strokeWidth="1.35" />
                    <path d={fine} stroke="#e7f9ff" opacity=".67" strokeWidth="1.4" />
                    <path d={bright} stroke="#fffedf" opacity=".85" strokeWidth="2.4" />
                </g>
                <g fill="#fffce4">
                    {gems.map(([x, y], i) => (
                        <g key={x} transform={`translate(${x} ${y}) scale(${.65 + i % 3 * .22})`}>
                            <g className="forest-twinkle" style={{ animationDelay: `-${i * 1.32}s` }}>
                                <circle r="24" fill="url(#moonlight)" opacity=".4" />
                                <use href="#gleam" />
                            </g>
                        </g>
                    ))}
                </g>
                <g transform="translate(405 22) rotate(21)">
                    <g className="forest-meteor">
                        <path fill="url(#meteorTail)" d="M-176 0L0-1.5V1.5Z" />
                        <circle r="11" fill="url(#moonlight)" />
                        <circle r="2" fill="#fff" />
                    </g>
                </g>
                <g transform={`translate(${moonX} 195)`}>
                    <circle r="330" fill="url(#moonlight)" opacity=".5" />
                    <circle r="194" fill="url(#moonlight)" />
                    <circle r="49" fill="url(#moonDisc)" stroke="#fffdec" strokeWidth="2" />
                    <path fill="#83b3ce" opacity=".16" d="M-45-10q6-20 19-23l9 5 8 14-3 10-12 4-7 13-11-5zm33 37 8-14 11-2 9 6-1 8 9 7-11 11-7-8-12 1zm32-54 11 5 7 16-9-4-4-9z" />
                    <circle cx="-18" cy="-18" r="7" fill="#fffde5" opacity=".6" />
                    <circle r="55" fill="none" stroke="#f5fcff" opacity=".16" />
                    <circle r="82" stroke="#c2efff" strokeWidth="1.4" fill="none" opacity=".09" />
                </g>
            </g>
            <g fill="url(#vapour)" className="forest-cloud">
                <use href="#cloudStrand" transform={`translate(-67 ${moonY - 55}) scale(1.14 .81)`} />
                <use href="#cloudStrand" transform={`translate(1690 ${moonY - 94}) scale(-1.32 1.28)`} />
                <use href="#cloudStrand" transform={`translate(1282 ${moonY + 6}) scale(-.8 .51)`} />
            </g>
        </>
    );
});
