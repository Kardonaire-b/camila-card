import type { ReactNode } from 'react';
import { Constellation } from './Constellation';
import { pine, randomSource, ridge, stars } from './landscape';

const forest = ridge(834, 27, x => 300 - Math.abs(x - 800) * .27, 520, 1080);
const spruce = pine(518, 19);
const sky = stars(156, 1950);
const random = randomSource(97);
const drops = Array.from({ length: 93 }, (_, i) => ({
    x: Math.round(557 + random() * 494), y: Math.round(random() * 434),
    size: .36 + random() * .9, delay: -(i % 17) * .77 + 's',
}));

function Landscape() {
    return (
        <>
            <rect x="510" y="-75" width="580" height="595" fill="url(#lilac-sky)" />
            <path d={sky} stroke="#ffefea" strokeWidth="1.65" strokeLinecap="round" />
            <circle cx="878" cy="152" r="153" opacity=".73" fill="url(#starlamp)" />
            <circle cx="878" cy="152" r="37" fill="#fff7db" stroke="#fff" strokeWidth="2" />
            <path fill="#cbd8df" opacity=".44" d="M845 151q1-20 24-31l8 7-3 10-13 2-4 13-9 5Zm40 26-8-8 9-9 12 2 3 9-8 5z" />
            <g color="#ffefc9" transform="translate(674 101) scale(.8)">
                <Constellation />
            </g>
            <g opacity=".35" fill="#ffe0e6">
                <path className="forest-cloud" d="M546 132Q680 172 805 180Q645 182 545 150ZM741 207Q821 189 907 181T1101 117V157Q927 190 741 207Z" />
            </g>
            <path fill="#6b639a" d="M522 145L672 235 748 212 824 246 936 192 1075 222V353H523Z" />
            <path fill="#ffccd4" opacity=".8" d="M668 237L748 212 824 246 936 192 995 205 932 201 915 217 903 213 884 227 877 225 826 251 752 221 745 235 739 226Z" />
            <path fill="#403d79" d={forest} />
            <ellipse cx="787" cy="280" rx="233" ry="52" fill="url(#mist-rose)" />
            <path d="M505 262Q675 245 810 308Q898 252 1075 233V386H500Z" fill="#192550" />
            <circle cx="737" cy="274" r="14" fill="url(#lamp-light)" opacity=".62" />
            <circle cx="737" cy="274" r="1.8" fill="#ffe293" />
            <path fill="#17234e" d="M600 283L721 279Q793 286 817 310H584Z" />
            <path fill="url(#river)" d="M526 317Q793 297 1075 303V455H526Z" />
            <g stroke="#ffd7bd" fill="none" opacity=".84" className="forest-water">
                <path d="M837 308h52m-45 4h21m-13 5h40m-43 4h23m7 4h13m-63 1h29m-55 6h58m-11 4h34m-49 4h20m-35 6h55m-44 5h13m6 8h62m-143-2h49M723 309h26m-12 4h8m-19 3h18m-25 4h28" strokeWidth="2" />
            </g>
            <g fill="#101d44">
                {[[621, 298, .67], [657, 294, .39], [704, 285, .33], [771, 292, .19], [943, 313, .37], [966, 297, .46], [999, 294, .72]].map(([x, y, s]) =>
                    <use key={x} href="#larch" transform={`translate(${x} ${y}) scale(${s})`} />)}
            </g>
            <g fill="#0d193b">
                <path d="M509 292L647 332 815 452 997 316 1080 291V460H509Z" />
                <use href="#larch" transform="translate(634 379) scale(.82)" />
                <use href="#larch" transform="translate(672 409) scale(.47)" />
                <use href="#larch" transform="translate(965 412) scale(.72)" />
                <use href="#larch" transform="translate(912 425) scale(.37)" />
            </g>
            <path fill="#ccefff" opacity=".066" d="M570 357L734-56H789L594 394ZM610 412L816-44H837L633 416ZM811 447L1031 6V93L855 451Z" />
        </>
    );
}

export default function RoundWindow({ children }: { children?: ReactNode }) {
    return (
        <>
            <defs>
                <linearGradient id="lilac-sky" x2="0" y2="1">
                    <stop stopColor="#101331" /><stop offset=".27" stopColor="#273066" /><stop offset=".45" stopColor="#6a6bb3" />
                    <stop offset=".6" stopColor="#ffb2bd" /><stop offset="1" stopColor="#e5c896" />
                </linearGradient>
                <linearGradient id="river" x2=".1" y2="1">
                    <stop stopColor="#bc8fb8" /><stop offset=".34" stopColor="#5862a3" /><stop offset="1" stopColor="#0d2249" />
                </linearGradient>
                <radialGradient id="mist-rose">
                    <stop stopColor="#ffc7c6" stopOpacity=".87" /><stop offset="1" stopColor="#d195ff" stopOpacity="0" />
                </radialGradient>
                <clipPath id="round-pane"><circle cx="800" cy="217" r="254" /></clipPath>
                <g id="larch"><path d="M-4 0L0-300 4 0Z" /><path d={spruce} /></g>
                <g id="rain-bead">
                    <path d="M0-5Q-5 3 0 4Q5 3 0-5Z" fill="#322c67" fillOpacity=".45" stroke="#dbf4ff" strokeOpacity=".32" />
                    <path d="M-1.6 1q.1 3 3 .7" stroke="#fff" fill="none" strokeWidth="1.2" />
                </g>
            </defs>
            <g fill="none">
                {([['#170e27', 89], ['#773d46', 73], ['#311834', 63], ['url(#gold)', 56], ['#56233c', 50], ['#27152c', 32], ['#ed9e78', 20], ['#21152e', 16]] as const).map(([stroke, width]) => (
                    <circle key={width} cx="800" cy="217" r="255" stroke={stroke} strokeWidth={width} />
                ))}
            </g>
            <g clipPath="url(#round-pane)">
                {children ?? (
                    <>
                        <Landscape />
                        <g opacity=".72">
                            {drops.map(({ x, y, size, delay }, i) => (
                                <g key={i} transform={`translate(${x} ${y}) scale(${size})`}>
                                    <use href="#rain-bead" className={i % 4 ? undefined : 'atelier-rain'} style={{ animationDelay: delay }} />
                                </g>
                            ))}
                        </g>
                        <g transform="translate(813 156)">
                            <g className="falling-star">
                                <path d="M0 3Q-4 14 0 29" stroke="#fffcc8" strokeWidth="1.6" opacity=".84" fill="none" />
                                <circle r="23" fill="url(#starlamp)" />
                                <use href="#glint" fill="#fffbd3" transform="scale(.48)" />
                                <use href="#rain-bead" transform="translate(0 34) scale(3.4)" />
                            </g>
                        </g>
                    </>
                )}
                <g transform="translate(800 217)">
                    <circle r="233" fill="none" stroke="#201b40" strokeWidth="43" opacity=".52" />
                    {Array.from({ length: 24 }, (_, i) => (
                        <g key={i} transform={`rotate(${i * 15})`} stroke="#251535" strokeWidth="3">
                            <path fill={i % 2 ? '#5c89a2' : '#a6537c'} fillOpacity=".64" d="M-33-251Q-5-243 0-212Q5-243 33-251Q0-259-33-251Z" />
                            <path fill="#f9ba79" strokeWidth="2" d="M0-248L6-238 0-227-6-238Z" />
                        </g>
                    ))}
                    <circle r="212" stroke="#241632" strokeWidth="10" fill="none" />
                    <circle r="206" stroke="#f9cbb2" opacity=".72" strokeWidth="2" fill="none" />
                </g>
            </g>
        </>
    );
}
