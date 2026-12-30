import { memo } from 'react';
import TravelLamp from './TravelLamp';

function Paint() {
    return (
        <defs>
            <linearGradient id="lens-frame" x1=".18" y1=".08" x2=".81" y2=".9">
                <stop stopColor="#592c30" /><stop offset=".12" stopColor="#e19d52" />
                <stop offset=".24" stopColor="#fee5a0" /><stop offset=".42" stopColor="#9f4e2c" />
                <stop offset=".56" stopColor="#361c2b" /><stop offset=".78" stopColor="#ce7334" />
                <stop offset=".92" stopColor="#ffce78" /><stop offset="1" stopColor="#733637" />
            </linearGradient>
            <linearGradient id="lens-brass">
                <stop stopColor="#30172a" /><stop offset=".15" stopColor="#8e462c" />
                <stop offset=".32" stopColor="#ffc06a" /><stop offset=".49" stopColor="#984429" />
                <stop offset=".75" stopColor="#41202c" /><stop offset=".92" stopColor="#974327" />
                <stop offset="1" stopColor="#f9b861" />
            </linearGradient>
            <linearGradient id="lens-platform" x2="0" y2="1">
                <stop stopColor="#694044" /><stop offset=".43" stopColor="#341f34" /><stop offset="1" stopColor="#160f21" />
            </linearGradient>
            <linearGradient id="lens-rings" x1=".18" y1="0" x2=".7" y2="1">
                <stop stopColor="#fff6dc" /><stop offset=".13" stopColor="#71bad4" /><stop offset=".38" stopColor="#1b304d" />
                <stop offset=".77" stopColor="#407fa5" /><stop offset="1" stopColor="#ffd393" />
            </linearGradient>
            <radialGradient id="lens-blue">
                <stop stopColor="#97e3ec" /><stop offset=".28" stopColor="#4689af" />
                <stop offset=".63" stopColor="#24557b" /><stop offset=".93" stopColor="#142743" /><stop offset="1" stopColor="#0a162e" />
            </radialGradient>
            <g id="lens-gear">
                <g fill="none" stroke="url(#lens-frame)">
                    <circle r="44" strokeWidth="12" />
                    <circle r="52" strokeWidth="11" strokeDasharray="9 7.34" />
                    <path d="M0-43V43M-37-22L37 22M-37 22L37-22" strokeWidth="8" />
                    <circle r="13" strokeWidth="7" />
                </g>
                <circle r="6" fill="#d09654" />
            </g>
            <g id="lens-post">
                <rect x="-19" y="-2050" width="38" height="2470" fill="#171328" stroke="#0a0f24" strokeWidth="7" />
                <path d="M-17-1900V420M12-1900V420" stroke="#8c553c" strokeWidth="6" />
                <path d="M-19-1800V320" stroke="#efa967" strokeWidth="2" />
                {[-217, 94, 225].map(y => (
                    <g key={y} transform={`translate(0 ${y})`}>
                        <path d="M-23-22H23V20H-23Z" fill="url(#lens-brass)" stroke="#251527" strokeWidth="3" />
                        <path d="M-24-16H24M-24 13H24" stroke="#db9253" strokeWidth="2" />
                        <circle r="6" fill="url(#lens-frame)" stroke="#452537" />
                    </g>
                ))}
            </g>
        </defs>
    );
}

function Gallery() {
    return (
        <>
            <path d="M-1800-2300H1800V-338Q0-216-1800-338Z" fill="#090f25" />
            <path d="M-1800-324Q0-205 1800-324M-1800 4Q0 185 1800 4" stroke="#141328" fill="none" strokeWidth="21" />
            <path d="M-1800-324Q0-205 1800-324M-1800 0Q0 181 1800 0" stroke="#d89564" fill="none" strokeWidth="3" />
            {[-1, 1].map(side => (
                <g key={side} transform={`scale(${side} 1)`}>
                    <path d="M261-262L158 109 188 109 304-262ZM339-266L262 73 390-266ZM761-279L573 101 586 99 795-279Z" fill="#d9f6ff" opacity=".12" />
                    <path d="M238-267Q447-265 484-51M532-271Q764-279 860 7" stroke="#171128" strokeWidth="14" fill="none" />
                    <path d="M238-258Q446-255 475-52M532-262Q763-270 853 8" stroke="#c88652" strokeWidth="2.4" fill="none" />
                    {[256, 501, 884, 1254].map(x => <use key={x} x={x} href="#lens-post" />)}
                </g>
            ))}
            <path d="M-1760 244Q0 117 1760 244V2400H-1760Z" fill="#1a1124" stroke="#221125" strokeWidth="14" />
            <path d="M-1760 228Q0 110 1760 228V620H-1760Z" fill="url(#lens-platform)" />
            <path d="M-1760 228Q0 110 1760 228M-1760 276Q0 160 1760 276" fill="none" stroke="#e58748" strokeWidth="4" />
            <path d="M-1740 352Q0 203 1740 352M-1740 454Q0 296 1740 454" stroke="#291329" fill="none" strokeWidth="7" />
            <ellipse cy="253" rx="272" ry="40" fill="#120b1e" opacity=".73" />
            <path d="M-690 565L-216 190M690 565L216 190M-83 309L-108 556M77 286L103 558" stroke="#171127" strokeWidth="4" opacity=".55" />
            <g className="beam-handlamp" transform="translate(325 238) scale(.51) translate(-525 -508)"><TravelLamp /></g>
            <g transform="translate(-348 235) rotate(-12) scale(.79 .57)">
                <path fill="url(#lens-frame)" stroke="#271525" strokeWidth="4" d="M-44-27Q-7-42 5-12H125Q143-10 142 7Q140 22 124 20L5 12Q-3 37-44 23L-20 8V-12ZM120 3a7 7 0 1 0 14 0a7 7 0 1 0-14 0" fillRule="evenodd" />
                <path d="M24 1L102 4" stroke="#572937" strokeWidth="5" />
            </g>
            <g transform="translate(229 275) rotate(8)">
                <path fill="#130f20" opacity=".56" d="M-82 6L35-22 102 5 68 31-49 30Z" />
                <path fill="#ad775f" d="M-78 1L-5-37 43-35 92-7 66 25-49 21Z" />
                <path fill="#efca8d" d="M-78 1L-12-39 8-28 18-38 64-32 92-7 46-15 17 1-2-10-49 21Z" />
                <path d="M-52-8L-18-26 11-10-4-9-33 7M33-26L67-22 78-14 48-19 28-13Z" fill="#512e35" opacity=".86" />
                <path stroke="#864337" strokeWidth="2" fill="none" d="M-68 1L-48 13-4-18M78-4L62 17 0 14" />
            </g>
        </>
    );
}

function Lens() {
    return (
        <>
            <path d="M-105 141H105L126 234 163 247V261H-163V247L-126 234Z" fill="url(#lens-brass)" stroke="#1d1024" strokeWidth="6" />
            <path d="M-128 237H128M-159 249H159" stroke="#ffcc71" strokeWidth="3" />
            {[-1, 1].map(side => (
                <g key={side} transform={`scale(${side} 1)`}>
                    <path d="M106 152L153 143 184 228 201 248H108Z" fill="#2b192a" stroke="#71342a" strokeWidth="4" />
                    <path d="M178-26H225V21H178Z" fill="url(#lens-brass)" stroke="#1f1326" strokeWidth="4" />
                    <path d="M215-29V195L163 249H222L236 194V-29Z" fill="url(#lens-brass)" stroke="#241428" strokeWidth="4" />
                    <circle cx="225" r="14" stroke="#271627" strokeWidth="4" fill="url(#lens-frame)" />
                    <path d="M184 11H232M183-14H237" stroke="#edb56b" strokeWidth="2" />
                </g>
            ))}
            <g transform="translate(-159 185) scale(.88)"><use className="beam-cog" href="#lens-gear" /></g>
            <g className="beam-repair" transform="translate(-83 213) scale(.66)"><use className="beam-cog-small" href="#lens-gear" /></g>
            <circle r="210" fill="url(#lens-frame)" stroke="#25162b" strokeWidth="7" />
            <circle r="200" fill="#271b2b" stroke="#ffbd68" strokeWidth="2" />
            <circle r="181" fill="url(#lens-blue)" stroke="url(#lens-frame)" strokeWidth="8" />
            {Array.from({ length: 24 }, (_, i) => (
                <g key={i} transform={`rotate(${i * 15}) translate(0 -192)`}>
                    {i % 3 === 0
                        ? <use href="#reply-star" fill="#f8b85f" transform="scale(.78)" />
                        : <circle r="3.7" fill="url(#lens-frame)" />}
                </g>
            ))}
            <circle className="beam-lit" r="177" fill="url(#beam-lens)" />
            {[54, 77, 98, 117, 134, 149, 162, 174].map((r, i) => (
                <g key={r} fill="none">
                    <circle r={r} stroke="#11142a" opacity=".63" strokeWidth="5" />
                    <circle r={r - 4} stroke="url(#lens-rings)" strokeWidth={7 - i * .47} opacity=".91" />
                    <circle r={r - 8} stroke="#fff6cf" opacity=".46" strokeWidth="1.5" />
                </g>
            ))}
            <path d="M-161-55A170 170 0 0 1-23-168L-48-126Q-110-95-161-55M102 118Q151 71 158-1L145 23Q128 85 102 118" fill="#fff8d3" opacity=".45" />
            <circle r="40" fill="#14182f" stroke="url(#lens-frame)" strokeWidth="5" />
            <use href="#reply-star" transform="scale(3.4)" fill="#ffcc80" className="forest-fire" />
            <g className="beam-soot">
                <defs>
                    <mask id="dirty-glass" maskUnits="userSpaceOnUse" x="-181" y="-181" width="362" height="362">
                        <circle r="179" fill="white" />
                        <path className="beam-wipe" fill="none" pathLength="1" strokeWidth="113" strokeLinecap="round" stroke="black"
                            d="M-181 58Q-191-144 18-152C211-159 242 169 7 153C-129 145-161 1-80-52C27-124 133-55 78 37Q21 101-23 22L3-5" />
                    </mask>
                </defs>
                <g mask="url(#dirty-glass)">
                    <circle fill="#554139" opacity=".84" r="179" />
                    <path stroke="#cb9a65" strokeWidth="9" opacity=".38" fill="none" d="M-140 14Q-132-116-25-144M36 95Q102 58 93-27M-73 89Q-119 56-101-28" />
                    <path fill="#291d2b" opacity=".61" d="M-101-94L-70-132-39-102-63-85ZM9-51L93-108 75-82 97-61 36-45ZM37 118L91 83 131 65 96 117Z" />
                </g>
            </g>
            <g className="beam-lit">
                <circle r="315" fill="url(#beam-glow)" opacity=".85" />
                <ellipse rx="516" ry="40" fill="url(#beam-glow)" />
                <circle r="26" fill="#fffed6" />
                <use href="#reply-star" className="beam-core" transform="scale(8 7)" fill="#fffde4" />
            </g>
        </>
    );
}

export default memo(function LanternRoom() {
    return (
        <>
            <Paint />
            <Gallery />
            <g className="beam-lit">
                <ellipse rx="1030" ry="604" fill="url(#beam-glow)" opacity=".68" />
                <path fill="url(#beam-light)" opacity=".39" d="M0 0L880-297 954-109ZM0 0L-945 148-1056 455ZM0 0L1081 249 955 304Z" />
            </g>
            <Lens />
        </>
    );
});
