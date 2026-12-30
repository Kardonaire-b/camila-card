import { stars } from './landscape';

const sky = stars(177, 3300);
const bright = stars(468, 534);
const dust = stars(728, 3220, true);
const mainStars = [[157, 104], [271, 181], [412, 93], [514, 180], [671, 56], [728, 143],
    [879, 71], [953, 173], [1050, 125], [1130, 48], [1280, 129], [1368, 177], [1479, 64]];

export default function WindowsSky() {
    return (
        <>
            <defs>
                <linearGradient id="windows-blue" gradientUnits="userSpaceOnUse" x2="0" y1="-130" y2="370">
                    <stop stopColor="#030b20" /><stop offset=".33" stopColor="#081b40" />
                    <stop offset=".64" stopColor="#18406b" /><stop offset=".87" stopColor="#5493ac" />
                    <stop offset="1" stopColor="#9ecac7" />
                </linearGradient>
                <radialGradient id="windows-nebula">
                    <stop stopColor="#b2d9ff" stopOpacity=".56" /><stop offset=".46" stopColor="#7889cf" stopOpacity=".31" />
                    <stop offset="1" stopColor="#5b68b4" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="windows-vapour">
                    <stop stopColor="#b1ebef" stopOpacity=".8" /><stop offset=".57" stopColor="#81c6da" stopOpacity=".33" />
                    <stop offset="1" stopColor="#649aca" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="windows-evening" gradientUnits="userSpaceOnUse" cx="726" cy="266" r="583" gradientTransform="translate(0 110) scale(1 .58)">
                    <stop stopColor="#ffb54d" /><stop offset=".19" stopColor="#ff9760" />
                    <stop offset=".44" stopColor="#ed7170" /><stop offset=".68" stopColor="#915f8d" />
                    <stop offset="1" stopColor="#333463" stopOpacity=".05" />
                </radialGradient>
                <radialGradient id="windows-afterglow">
                    <stop stopColor="#ffbf74" stopOpacity=".85" /><stop offset=".52" stopColor="#f18265" stopOpacity=".46" />
                    <stop offset="1" stopColor="#bb4772" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="windows-sunlight">
                    <stop stopColor="#fff7b6" /><stop offset=".28" stopColor="#ffdc81" stopOpacity=".7" />
                    <stop offset="1" stopColor="#ff9351" stopOpacity="0" />
                </radialGradient>
                <path id="windows-star" d="M0-9Q1-1 7 0Q1 1 0 9Q-1 1-7 0Q-1-1 0-9Z" />
            </defs>
            <rect x="-550" y="-1550" width="2700" height="2180" fill="url(#windows-blue)" />
            <g className="windows-night">
                <g transform="rotate(-25 798 149)">
                    <ellipse cx="799" cy="146" rx="540" ry="174" fill="url(#windows-nebula)" />
                    <ellipse cx="954" cy="154" rx="419" ry="72" fill="url(#windows-nebula)" opacity=".59" />
                    <ellipse cx="759" cy="128" rx="216" ry="34" fill="url(#windows-nebula)" opacity=".52" />
                </g>
                <g strokeLinecap="round" fill="none">
                    <path d={sky} stroke="#ceefff" opacity=".78" strokeWidth="1.32" />
                    <path d={sky} transform="translate(180 -712)" stroke="#c8e5ff" opacity=".64" strokeWidth="1.7" />
                    <path d={dust} transform="translate(0 21)" stroke="#fdf2ff" strokeWidth="1.13" opacity=".63" />
                    <path d={bright} stroke="#f7ffff" strokeWidth="2.1" />
                </g>
                {mainStars.map(([x, y], i) => (
                    <g key={x} transform={`translate(${x} ${y}) scale(${.54 + i % 3 * .21})`}>
                        <g className="forest-twinkle" style={{ animationDelay: -i * .67 + 's' }}>
                            <circle r="22" fill="url(#windows-nebula)" />
                            <use href="#windows-star" fill="#fffbe3" />
                        </g>
                    </g>
                ))}
            </g>
            <g className="windows-sunset">
                <rect x="-550" y="-850" width="2700" height="1440" fill="url(#windows-evening)" />
                <circle cx="726" cy="250" r="111" fill="url(#windows-sunlight)" opacity=".58" />
                <circle cx="726" cy="250" r="30" fill="#fffad1" />
                <path fill="#ffdda4" opacity=".74" d="M310 206Q435 214 505 200Q524 194 535 201Q562 187 578 204Q596 207 681 222Q537 208 310 206ZM639 267Q706 258 813 260L734 264ZM746 234Q802 207 851 203Q867 185 882 195Q930 161 1057 188Q934 181 746 234Z" />
            </g>
            <g fill="#c6e1ef" opacity=".13">
                <path className="forest-cloud" d="M242 129Q393 124 451 155Q572 163 719 208Q513 160 413 177Q328 150 242 129ZM909 211Q1013 192 1108 174Q1315 159 1574 94Q1306 197 1138 187Q1042 207 909 211Z" />
            </g>
        </>
    );
}
