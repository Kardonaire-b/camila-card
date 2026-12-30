import { pine, randomSource } from './landscape';

const fir = pine(716, 13);
const random = randomSource(112);
const grain = Array.from({ length: 190 }, () =>
    `M${Math.floor(random() * 2460) - 430} ${Math.floor(random() * 405) + 453}q${42 + Math.floor(random() * 92)} -3 161 1Z`,
).join('');

function Lamp({ lit = true }: { lit?: boolean }) {
    return (
        <g transform="translate(396 500)">
            <ellipse cx="-28" cy="6" rx="128" ry="17" fill="#311022" opacity=".7" />
            {lit && <ellipse cy="-124" rx="304" ry="277" fill="url(#lamp-light)" opacity=".65" />}
            <path d="M-80 0Q-77-16-35-19Q-4-31-8-64V-191H8V-64Q5-31 35-19Q77-16 80 0Q0 19-80 0Z" fill="url(#gold)" stroke="#713733" strokeWidth="3" />
            <path d="M-26-49Q-17-23 26-49L17-64Q26-78 0-116Q-26-78-17-64Z" fill="url(#pot)" stroke="#f1aa5d" strokeWidth="3" />
            <ellipse cy="-142" rx="117" ry="30" fill={lit ? '#fff9bd' : '#48263b'} stroke="#7e3734" strokeWidth="4" />
            <circle cy="-143" r="29" fill={lit ? '#fffcc8' : '#b38374'} />
            <path d="M0-234Q-96-223-124-143Q-97-121-64-135Q-36-108 0-128Q36-108 64-135Q97-121 124-143Q96-223 0-234Z"
                fill="url(#silk)" stroke="#59223a" strokeWidth="5" />
            {[-1, 1].map(sign => (
                <g key={sign} transform={`scale(${sign} 1)`} stroke="#863135" strokeWidth="3" fill="none">
                    <path d="M0-231Q76-212 64-135M0-231Q96-209 103-132M0-129Q40-157 64-135Q83-163 123-143M0-225Q20-192 0-158Q-20-192 0-225Z" />
                    <path d="M4-145Q7-186 50-189Q49-150 4-145" fill="#ed6753" />
                    <path d="M58-158Q65-183 91-174Q85-161 58-158" fill="#c96b62" />
                    {[31, 62, 96, 119].map((x, i) => (
                        <g key={x} transform={`translate(${x} ${-122 - i * 6})`}>
                            <path d="M0 0v18" stroke="#e6a45c" strokeWidth="2" strokeDasharray="3 1" />
                            <path d="M0 16q9 17 0 18Q-9 33 0 16" strokeWidth="1.5" fill="#ffa763" />
                        </g>
                    ))}
                </g>
            ))}
            <path fill="url(#gold)" stroke="#512231" strokeWidth="3" d="M-39-226Q-8-235 0-253Q8-235 39-226Q0-213-39-226" />
            {lit && <ellipse cy="-143" rx="211" ry="155" fill="url(#lamp-light)" opacity=".54" />}
        </g>
    );
}

function Watercolour() {
    return (
        <g className="watercolour" transform="translate(826 551) rotate(-4) skewX(-10)">
            <path d="M-183-72L195-71 220 87-198 96Z" fill="#371325" />
            <path d="M-187-81L188-82 213 81-208 82Z" stroke="#ad6047" strokeWidth="2" fill="#ffdfac" />
            <g clipPath="url(#painting)">
                <g className="pigment">
                    <rect x="-200" y="-83" width="400" height="163" fill="url(#wash)" />
                    <path d="M-209-52Q-30-15 35-38T204-32M-206-12Q-103-34-34-26T210-5" stroke="#fff6df" opacity=".27" fill="none" strokeWidth="7" />
                    <path d="M-210 27L-177-31-115 5-80-16-39 12-7 1 22 17 94-13 111-7 168-37 220 14V70H-210Z" fill="#855988" opacity=".85" />
                    <path d="M-202 10L-167-10-100 25-75 13-29 37 28 24 62 31 138 4 211-11V90H-202Z" fill="#3b4069" />
                    <path d="M-210 20Q-61 35 195 25L221 79H-226Z" fill="url(#wash-water)" />
                    <path d="M-63 31h45m-31 5h16m-30 6h34m-8 8h9m59-20h20m-11 6h24m-31 4h17m-25 6h26m-11 6h18" stroke="#fff4b9" strokeWidth="2" opacity=".77" />
                    {[-1, 1].map(side => (
                        <g key={side} transform={`scale(${side} 1)`} fill="#21294b">
                            <path d="M24 77Q94 42 117 48L210-3V80Z" />
                            {[.17, .29, .14, .33, .22, .39, .2].map((s, i) =>
                                <use key={i} href="#painted-fir" transform={`translate(${86 + i * 17} ${63 - i * 5}) scale(${s})`} />)}
                        </g>
                    ))}
                </g>
                <g fill="#fffad1">
                    <use className="first-star" href="#glint" transform="translate(-47 -29) scale(.84)" />
                    <g className="second-star">
                        <circle cx="43" cy="-37" r="43" fill="url(#lamp-light)" opacity=".92" />
                        <use href="#glint" transform="translate(43 -37) scale(1.03)" />
                    </g>
                    <path d="M-148-48h.1M-88-37h.1M-71-52h.1M-20-44h.1M17-24h.1M0-57h.1M65-14h.1M94-45h.1M113-25h.1M154-56h.1" stroke="#fffbd2" strokeWidth="3" strokeLinecap="round" />
                </g>
            </g>
        </g>
    );
}

function OpenBook() {
    return (
        <g transform="translate(800 546)">
            <defs>
                <linearGradient id="book-paper">
                    <stop stopColor="#ffd189" /><stop offset=".25" stopColor="#fff0bf" />
                    <stop offset=".48" stopColor="#efba7b" /><stop offset=".5" stopColor="#a66847" />
                    <stop offset=".52" stopColor="#ffd192" /><stop offset=".77" stopColor="#fff4ce" />
                    <stop offset="1" stopColor="#f2ba79" />
                </linearGradient>
            </defs>
            <ellipse cy="77" rx="269" ry="28" fill="#2c172d" opacity=".72" />
            <path d="M-202-63Q-92-81 0-55Q98-88 204-59L244 87Q123 68 0 95Q-96 70-244 89Z" fill="#76405a" stroke="#341a32" strokeWidth="7" />
            <path d="M-193-64Q-84-84 0-53Q100-91 196-61L233 78Q108 66 0 88Q-121 65-233 79Z" fill="#d29961" stroke="#ffd38c" strokeWidth="3" />
            <path d="M-191-78Q-81-96 0-62Q81-96 191-78L229 69Q109 51 0 80Q-109 51-229 69Z" fill="url(#book-paper)" stroke="#ffdb9c" strokeWidth="3" />
            <path d="M0 78L14 76L33 113L19 109L12 119Z" fill="#913456" />
            {[-1,1].map(side => (
                <g key={side} transform={'scale(' + side + ' 1) translate(105 -10) skewX(10)'}>
                    <path d="M-72-40Q-4-57 69-47M-73 45Q-8 32 78 41M-72 54Q-8 41 78 50M-71 63Q-15 53 27 57" stroke="#9c6647" strokeWidth="2.6" opacity=".68" fill="none" />
                    <path d="M-63 26Q-21 9 25 21L66 24Q2 19-63 31Z" fill="#b9815a" />
                    <g fill={side === 1 ? '#654066' : '#39435b'}>
                        <path d="M-28 15Q-9-1-8-17Q-10-38 7-31L17-38L15-28Q25-22 17-12Q13-6 8-6L20 21Q-10 23-28 15Z" />
                        <path d="M-10 12Q-50 18-36-15Q-38 5-11 2Z" />
                        <path d="M18-22L31-17L17-15Z" />
                    </g>
                    <circle cx="12" cy="-22" r="2.4" fill="#ffdd93" />
                    <path d="M-12 3Q-14-21 5-10Q9 8-14 10Z" fill="#d5996e" />
                    <path d="M-37-39v14m-6-7h12M49-9V3m-5-6h10" stroke="#ce8953" strokeWidth="2" />
                </g>
            ))}
        </g>
    );
}

function BrushJar() {
    return (
        <g transform="translate(1150 496)">
            <ellipse cy="3" rx="82" ry="11" fill="#281022" opacity=".63" />
            <ellipse cy="-125" rx="56" ry="14" fill="#2c1736" stroke="#ebaf7d" strokeWidth="4" />
            {[-29, -17, -4, 11, 24, 31].map((r, i) => (
                <use href="#brush" key={r} transform={`translate(${(i - 2) * 6} -90) rotate(${r}) scale(1 ${.76 + i * .029 + (i % 2) * .21})`} />
            ))}
            <path d="M-55-126Q0-108 55-126L43-3Q0 11-42-3Z" fill="url(#pot)" stroke="#e19e6c" strokeWidth="3" />
            <path d="M-53-114Q0-94 53-114M-45-18Q0-4 45-18" stroke="#ffa66e" fill="none" strokeWidth="2" />
            {[-29, 0, 29].map(x => <use href="#glint" key={x} transform={`translate(${x} -60) scale(${x ? .39 : 1})`} fill="#ffd997" />)}
        </g>
    );
}

function Palette() {
    return (
        <>
            <g transform="translate(1210 577) rotate(-9)">
                <path d="M-130 33C-219-25-86-92 72-60C223-24 143 50 59 53C4 55 59 15-5 20C-54 26-61 74-130 33ZM-98 19C-103 36-45 23-51 8Q-73-5-98 19Z"
                    fillRule="evenodd" fill="#d67c4a" stroke="#663038" strokeWidth="7" />
                {['#6b427f', '#e1536a', '#ff9e3f', '#ffe58d', '#fbead6', '#52b4bf', '#244575'].map((color, i) => (
                    <g key={color} transform={`translate(${-123 + i * 40} ${(i - 2.5) ** 2 * 3.8 - 44})`}>
                        <path fill="#5e2638" opacity=".69" d="M-19 1Q-8-12 13-6T6 13Q-19 15-19 1Z" />
                        <path fill={color} d="M-19 1Q-14-17 4-12T13 8Q-19 12-19 1Z" />
                        <path d="M-12-5L0-9" stroke="#fff7ba" strokeWidth="3" strokeLinecap="round" opacity=".76" />
                    </g>
                ))}
            </g>
            <use className="resting-brush" href="#brush" transform="translate(1070 630) rotate(82) scale(1.1 1.71)" />
        </>
    );
}

const outline = 'M-65 9C-67-22-18-55 19-44C48-36 74-4 57 19C39 46-62 53-65 9Z';

function Moonstone() {
    return (
        <g transform="translate(528 552)">
            <g className="opal-light">
                <path d="M-58 14L350-400 15 12ZM28-6L350-400 60 5Z" fill="url(#moonbeam)" />
                <ellipse cx="-37" cy="45" rx="137" ry="31" fill="url(#starlamp)" opacity=".5" />
            </g>
            <ellipse cy="29" rx="78" ry="19" fill="#49152d" opacity=".82" />
            <ellipse className="gem-reflection" cy="35" rx="92" ry="21" fill="url(#starlamp)" />
            <path d={outline} fill="url(#opal)" stroke="#98d8f6" strokeWidth="2" />
            <g clipPath="url(#gem-edge)">
                <path d="M-73 19Q-38-5-37-23Q-12-7-6 29Q20 9 18-48L64-4Q13 2-2 41Z" fill="#efeaff" opacity=".22" />
                <path d="M-70 10Q-6 67 55-24M-60 28Q1 62 69-8M-48-31Q5 28 44-35" stroke="#a8fff9" opacity=".36" strokeWidth="4" fill="none" />
                <path d="M-41-21Q-19-46 11-39Q-13-33-23-22T-41-21" fill="#fff" opacity=".69" />
                <path d="M-61-11Q-71 31-22 35M25-42Q74-19 57 15" fill="none" stroke="#fff4cc" strokeWidth="5" opacity=".8" />
                <circle cx="-42" cy="-14" r="3" fill="#fff" />
            </g>
            <g className="opal-light">
                <ellipse rx="142" ry="104" fill="url(#starlamp)" opacity=".58" />
                <g className="opal-stars">
                    {[-21, 16].map(x => (
                        <g key={x} transform={`translate(${x} ${x > 0 ? -10 : 0})`}>
                            <circle r="32" fill="url(#lamp-light)" />
                            <use href="#glint" fill="#fffede" transform="scale(.83)" />
                        </g>
                    ))}
                </g>
                {[-69,0,59].map((x, i) => (
                    <g key={x} transform={`translate(${x} ${[-19, -73, -37][i]}) scale(.32)`}>
                        <use href="#glint" fill="#fff7dd" className="forest-twinkle" style={{ animationDelay: -i * .74 + 's' }} />
                    </g>
                ))}
            </g>
        </g>
    );
}

export default function PaintTable({ morning = false, lit = true, book = false }: { morning?: boolean; lit?: boolean; book?: boolean }) {
    return (
        <>
            <defs>
                <radialGradient id="room-shade" gradientUnits="userSpaceOnUse" cx="775" cy="363" r="945">
                    <stop offset=".25" stopColor="#18112b" stopOpacity="0" /><stop offset=".72" stopColor="#1a0c29" stopOpacity=".15" />
                    <stop offset="1" stopColor="#0b0b23" stopOpacity=".76" />
                </radialGradient>
                <linearGradient id="silk" x2="0" y2="1">
                    <stop stopColor="#bb4162" /><stop offset=".43" stopColor="#fa9552" /><stop offset="1" stopColor="#fff59d" />
                </linearGradient>
                <linearGradient id="moonbeam" x2="0" y2="1">
                    <stop stopColor="#f5f6ff" stopOpacity="0" /><stop offset=".83" stopColor="#b3defa" stopOpacity=".13" />
                    <stop offset="1" stopColor="#f3ffff" stopOpacity=".41" />
                </linearGradient>
                <linearGradient id="opal" x2=".39" y2="1">
                    <stop stopColor="#b7fffc" /><stop offset=".25" stopColor="#5399cc" />
                    <stop offset=".52" stopColor="#413677" /><stop offset=".71" stopColor="#825cb1" />
                    <stop offset=".91" stopColor="#63eced" /><stop offset="1" stopColor="#d8fffc" />
                </linearGradient>
                <clipPath id="gem-edge"><path d={outline} /></clipPath>
                <filter id="paper-wash" colorInterpolationFilters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency=".14 .31" numOctaves="3" seed="29" result="grain" />
                    <feDisplacementMap in="SourceGraphic" in2="grain" scale="7" xChannelSelector="R" yChannelSelector="G" result="paint" />
                    <feComposite in="grain" in2="paint" operator="in" result="paper" />
                    <feComposite in="paper" in2="paint" operator="arithmetic" k2=".23" k3=".88" />
                </filter>
                <clipPath id="painting">
                    <path d="M-174-71L-84-68-77-70-55-68 175-70 179-28 181-25 191 24 189 31 195 67 82 65 76 68-187 70-185 18-183 12Z" />
                </clipPath>
                <linearGradient id="wash" x2=".04" y2="1">
                    <stop stopColor="#3c407b" /><stop offset=".26" stopColor="#866bb5" /><stop offset=".55" stopColor="#ffad93" /><stop offset="1" stopColor="#ffe195" />
                </linearGradient>
                <linearGradient id="wash-water" x2="0" y2="1">
                    <stop stopColor="#ffc382" /><stop offset=".32" stopColor="#cf7990" /><stop offset="1" stopColor="#5a5488" />
                </linearGradient>
                <radialGradient id="rosewood" cx=".4" cy=".11" r=".7">
                    <stop stopColor="#ef9763" /><stop offset=".46" stopColor="#833d3c" /><stop offset="1" stopColor="#29162d" />
                </radialGradient>
                <path id="painted-fir" d={fir} />
                <g id="brush">
                    <path d="M-2 22L-6-143H6L2 22Z" stroke="#45152d" fill="#aa4f2b" strokeWidth="2" />
                    <path fill="url(#gold)" d="M-7-134V-168H7V-134Z" />
                    <path fill="#341635" d="M-7-168Q-14-179 1-209Q0-198 7-191Q15-179 7-168Z" />
                    <path fill="#ed7184" d="M-9-182Q-8-196 1-209Q0-196 9-188L5-185 1-191Z" />
                </g>
            </defs>
            <path fill="url(#rosewood)" stroke="#271223" strokeWidth="7" d="M-500 446H2200V1420H-500Z" />
            <path d={grain} fill="#46152c" opacity=".42" />
            {[496, 583, 694].map(y => <path key={y} d={`M-500 ${y}H2250`} stroke="#371428" strokeWidth="4" opacity=".68" />)}
            {lit && <ellipse cx="407" cy="484" rx="368" ry="107" fill="url(#lamp-light)" opacity=".64" />}
            {morning ? (
                <>
                    <g transform="translate(-102 -30) scale(1.09)"><Lamp lit={lit} /></g>
                    <g transform="translate(424 163) scale(.68)"><BrushJar /></g>
                    <g transform="translate(510 136) scale(.77)"><Watercolour /></g>
                </>
            ) : (
                <>
                    <Lamp lit={lit} />
                    <BrushJar />
                    {book ? <OpenBook /> : (
                        <>
                            <Palette />
                            <Watercolour />
                            <g className="painting-brush">
                                <use href="#brush" transform="rotate(39) translate(0 209)" />
                            </g>
                        </>
                    )}
                </>
            )}
            <rect x="-500" y="-550" width="2800" height="2000" fill="url(#room-shade)" />
            {!book && <Moonstone />}
        </>
    );
}
