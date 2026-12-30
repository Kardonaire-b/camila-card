import { memo } from 'react';
import { randomSource } from './landscape';

const rand = randomSource(1004);
const grain = Array.from({ length: 236 }, () =>
    `M${Math.round(rand() * 2430 - 500)} ${Math.round(rand() * 550 + 283)}q${Math.round(rand() * 128)} -6 176 0Z`,
).join('');
const dust = Array.from({ length: 41 }, () => ({
    x: Math.round(147 + rand() * 1350), y: Math.round(24 + rand() * 556),
    r: 1 + rand() * 2.2, delay: -8 * rand() + 's',
}));

function Door() {
    return (
        <>
            <rect x="-600" y="-1600" width="2800" height="1880" fill="url(#entry-wall)" />
            <path fill="#281326" stroke="#915147" strokeWidth="6" d="M-600 190H2200V280H-600Z" />
            <path stroke="#53273a" strokeWidth="24" d="M-600 211H2200" />
            <rect x="378" y="-1600" width="844" height="1879" fill="url(#entry-door)" />
            {[384, 505, 626, 747, 868, 989, 1110].map(x => (
                <g key={x} transform={`translate(${x} 0)`}>
                    <path stroke="#391b2b" strokeWidth="6" d="M0-1600V263" />
                    <path fill="#ffb36c" opacity=".23" d="M5-1200L9 257H4ZM41-59Q36 111 52 243Q32 148 41-59M96-57Q84 22 97 147Q79 51 96-57" />
                </g>
            ))}
            <path d="M380 134H1220V223H380Z" stroke="#35162a" strokeWidth="7" fill="url(#entry-rail)" />
            <path stroke="#eba46c" strokeWidth="3" d="M380 139H1220" opacity=".57" />
            <path fill="url(#entry-iron)" stroke="#271427" strokeWidth="4"
                d="M381 144H453Q465 166 506 160L690 170Q727 170 741 154L792 178L741 201Q724 184 690 185L506 196Q458 191 453 212H381Z" />
            <path d="M456 151Q470 166 500 164L690 173Q723 174 741 159L782 177" stroke="#de985b" strokeWidth="2" fill="none" />
            {[430, 533, 640, 741, 1158].map(x => <circle key={x} cx={x} cy="178" r="9" fill="url(#entry-nail)" stroke="#24172b" strokeWidth="3" />)}
            {[-1, 1].map(side => (
                <g key={side} transform={`translate(800 0) scale(${side} 1)`}>
                    <path d="M412-1600H517V278H412Z" fill="url(#entry-post)" stroke="#211426" strokeWidth="9" />
                    <path d="M424-1600V250M492-1600V250" stroke="#c47648" strokeWidth="4" opacity=".64" />
                    <path d="M403 164H524V279H403Z" fill="url(#entry-post)" stroke="#291426" strokeWidth="6" />
                    <path stroke="#a3563c" strokeWidth="7" d="M403 172H524M403 257H524" />
                </g>
            ))}
            <path d="M391 259Q685 264 1157 257L1209 261V279H391Z" fill="#ffeab1" />
            <path d="M1203 264L1209-230V264Z" fill="#ffcc70" />
            <ellipse cx="805" cy="269" rx="559" ry="67" fill="url(#entry-glow)" />
            <path d="M383 281H1219L1308 308H292Z" fill="#682d27" />
            <path d="M394 275H1206L1300 299H300Z" fill="url(#entry-sill)" />
        </>
    );
}

function Plant() {
    return (
        <g transform="translate(1426 390)">
            <ellipse rx="226" ry="34" fill="#200d20" opacity=".76" />
            <path d="M-124-223Q-155-88-93-5Q0 20 93-5Q155-88 124-223Z" fill="url(#entry-pot)" stroke="#2a1528" strokeWidth="6" />
            <path stroke="#e19858" strokeWidth="4" fill="none" d="M-130-181Q0-149 130-181M-130-170Q0-139 130-170M-106-27Q0-4 106-27" />
            <use href="#answer-spark" transform="translate(0 -91) scale(2.8)" fill="#edb365" />
            <path stroke="#e2a269" strokeWidth="4" d="M-139-228Q-17-217 137-228" />
            {[-78, -55, -34, -13, 9, 33, 61, 84].map((a, i) => (
                <use key={a} href="#entry-leaf" transform={`translate(${a} -213) rotate(${a}) scale(${i % 2 ? .84 : 1.14})`} />
            ))}
        </g>
    );
}

export default memo(function Doorstep({ viewBox }: { viewBox: string }) {
    return (
        <svg viewBox={viewBox} aria-hidden="true">
            <defs>
                <linearGradient id="entry-wall"><stop stopColor="#181329" /><stop offset=".73" stopColor="#64303a" /><stop offset="1" stopColor="#241027" /></linearGradient>
                <linearGradient id="entry-door" x2=".12" y2="1"><stop offset=".76" stopColor="#251329" /><stop offset=".95" stopColor="#70353a" /><stop offset="1" stopColor="#bd6339" /></linearGradient>
                <linearGradient id="entry-rail"><stop stopColor="#442237" /><stop offset=".72" stopColor="#a95633" /><stop offset="1" stopColor="#713334" /></linearGradient>
                <linearGradient id="entry-iron" x2="0" y2="1"><stop stopColor="#94615a" /><stop offset=".52" stopColor="#422331" /><stop offset="1" stopColor="#28192b" /></linearGradient>
                <radialGradient id="entry-nail" cx=".7" cy=".3" r=".74"><stop stopColor="#ffe3a3" /><stop offset=".48" stopColor="#b66b41" /><stop offset="1" stopColor="#61293a" /></radialGradient>
                <linearGradient id="entry-post"><stop stopColor="#ac5838" /><stop offset=".25" stopColor="#723032" /><stop offset="1" stopColor="#35192c" /></linearGradient>
                <linearGradient id="entry-sill"><stop stopColor="#994533" /><stop offset=".52" stopColor="#fff3b5" /><stop offset=".9" stopColor="#dc7c34" /><stop offset="1" stopColor="#723132" /></linearGradient>
                <radialGradient id="entry-floor" cx=".5" cy=".03" r=".49"><stop stopColor="#ffb761" /><stop offset=".26" stopColor="#a54a34" /><stop offset=".56" stopColor="#56253a" /><stop offset="1" stopColor="#150e23" /></radialGradient>
                <radialGradient id="entry-pot" cx=".16" cy=".3" r=".84"><stop stopColor="#61b0a2" /><stop offset=".45" stopColor="#1b5460" /><stop offset="1" stopColor="#1a1831" /></radialGradient>
                <linearGradient id="entry-green"><stop stopColor="#acc374" /><stop offset=".51" stopColor="#308167" /><stop offset="1" stopColor="#12253a" /></linearGradient>
                <g id="entry-leaf">
                    <path fill="url(#entry-green)" d="M0 0Q-101-77 0-238Q98-95 0 0" />
                    <path fill="#f9dd82" opacity=".6" d="M0 0Q-12-123 0-218Z" />
                </g>
                <radialGradient id="entry-glow"><stop stopColor="#fffcd0" /><stop offset=".35" stopColor="#ffcc63" stopOpacity=".68" /><stop offset="1" stopColor="#ff8839" stopOpacity="0" /></radialGradient>
                <linearGradient id="entry-light" x1=".9" y1=".24" x2=".23" y2=".75"><stop stopColor="#fff2ab" /><stop offset="1" stopColor="#ffaf54" stopOpacity="0" /></linearGradient>
                <path id="answer-spark" d="M0-16Q2-2 12 0Q2 1 0 16Q-1 2-12 0Q-2-2 0-16" />
            </defs>
            <rect x="-600" y="270" width="2800" height="2400" fill="url(#entry-floor)" />
            <path d={grain} fill="#5c2330" opacity=".42" />
            <path d="M-600 351H2200M-600 428H2200M-600 534H2200M-600 691H2200M438 351L276 428M1075 428L1238 534M653 534L551 691" fill="none" stroke="#441d29" strokeWidth="5" opacity=".81" />
            <path stroke="#ee9554" strokeWidth="2" opacity=".5" d="M-600 355H2200M-600 432H2200M-600 538H2200M-600 695H2200" />
            <Door />
            <g transform="translate(755 856) scale(1 .42)" fill="none" stroke="#c28557">
                <ellipse rx="869" ry="716" fill="#18384a" stroke="#231225" strokeWidth="24" />
                <ellipse rx="850" ry="698" strokeWidth="11" />
                <ellipse rx="790" ry="642" strokeWidth="67" strokeDasharray="5 14" />
                <ellipse rx="731" ry="592" strokeWidth="6" />
                <ellipse rx="716" ry="577" strokeWidth="3" />
            </g>
            <g className="answer-sun">
                <path fill="url(#entry-light)" d="M1427-113L926 280L-283 743H94L1077 280L1653-113ZM1700-113L1107 280L136 743H579L1249 280L1897-113Z" />
                <ellipse cx="851" cy="367" rx="580" ry="260" fill="url(#entry-glow)" />
            </g>
            <Plant />
            <g className="answer-unwrapped" transform="translate(435 461) rotate(-14) scale(.87 .54)">
                <path fill="#f9c784" stroke="#8b4539" strokeWidth="3" d="M-130-74L0-170 130-74V73H-130Z" />
                <path fill="#ae6045" d="M-128-74H128L0 36Z" />
                <path fill="#ffe6af" stroke="#ce814f" strokeWidth="2" d="M-129-74L0 30 129-74V73H-129Z" />
                <path fill="#ffc982" stroke="#d78950" strokeWidth="2" d="M-129 73L0-22 129 73Z" />
            </g>
            {dust.map(({ x, y, r, delay }) => (
                <g key={x + ':' + y} transform={`translate(${x} ${y})`}>
                    <circle className="answer-mote" r={r} fill="#fffbd2" style={{ animationDelay: delay }} />
                </g>
            ))}
        </svg>
    );
});
