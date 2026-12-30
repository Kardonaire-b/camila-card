const stones = ['#a6d6d5', '#f39788', '#dbbb77', '#9ab6ec', '#dd85b0'];

function Piano() {
    return (
        <g transform="translate(-86 130)">
            <rect width="525" height="400" rx="14" fill="#1f1023" />
            <path fill="url(#walnut)" stroke="#8f5051" strokeWidth="3" d="M15 18H510V231H15Z" />
            <rect x="32" y="35" width="460" height="133" rx="8" fill="none" stroke="#aa6953" strokeWidth="2" />
            <path fill="#200f25" stroke="#9d5b4a" strokeWidth="3" d="M-8 0H537V16H-8ZM0 186H521L549 231H-25Z" />
            <path fill="#5e3035" stroke="#281728" strokeWidth="5" d="M-25 230H550V267H-25Z" />
            <path stroke="url(#gold)" strokeWidth="3" d="M-18 245H540M-4 8H533" />
            <g transform="translate(18 190) skewX(-9)">
                {Array.from({ length: 34 }, (_, i) => (
                    <rect key={i} x={14 * i} width="13.4" height="39" rx="1" fill="#e6c49f" />
                ))}
                {Array.from({ length: 33 }, (_, i) => [2, 6].includes(i % 7) ? null : (
                    <rect key={i} x={14 * i + 9} width="9" height="26" fill="#201326" />
                ))}
            </g>
            <path d="M153 170L168 45Q226 33 270 52Q308 33 372 45L387 170Z" fill="#d0a479" stroke="#35182a" strokeWidth="5" />
            <path d="M270 52V166M194 66Q216 62 240 67M295 67Q322 62 345 66" stroke="#84514a" strokeWidth="2" fill="none" />
            {[0, 1].map(page => (
                <g key={page} transform={`translate(${181 + 102 * page} 88)`} stroke="#754247" opacity=".85">
                    {[0, 30].map(y => <path key={y} d={`M0 ${y}h75m-75 4h75m-75 4h75m-75 4h75m-75 4h75`} />)}
                </g>
            ))}
            <rect x="119" y="164" width="305" height="10" rx="3" fill="url(#gold)" />
            {stones.map((color, i) => (
                <g className="piano-stone" key={color} transform={`translate(${160 + i * 63} -1) scale(${[.76, 1, .87, 1.18, .69][i]})`}>
                    <path fill={color} d="M-24-3Q-28-18-4-27T25-5Q23 9-24-3Z" />
                    <path fill="url(#agate)" d="M-24-3Q-28-18-4-27T25-5Q23 9-24-3Z" />
                    <path d="M-14-19Q-3-20 6-27M-18-15Q-8-14 1-19" fill="none" stroke="#ffebce" opacity=".62" strokeWidth="2" />
                </g>
            ))}
        </g>
    );
}

function Gallery() {
    return (
        <g>
            <path stroke="#bd8957" strokeWidth="3" fill="none" d="M1045-39Q1308 166 1718 22" />
            {[[1184, 49, 12], [1380, 84, -8], [1574, 68, -13]].map(([x, y, tilt], i) => (
                <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
                    <rect x="-77" width="154" height="178" fill="#1b102c" transform="translate(8 7)" />
                    <rect x="-77" width="154" height="178" fill="#eac4aa" />
                    <rect x="-67" y="10" width="134" height="148" fill={['#d38687', '#6197a4', '#cc7791'][i]} />
                    <circle cx={i ? -25 : 25} cy="51" r="24" fill="#ffe2ac" />
                    <path d={i === 1 ? "M-67 102Q-5 48 67 92V158H-67Z" : "M-67 93L-29 64 22 111 67 79V158H-67Z"} fill="#745077" />
                    <path d="M-67 110L-30 142-15 121 14 137 67 93V158H-67Z" fill="#372548" />
                    {i === 1 && <path d="M-5 149L18 29 37 145ZM-34 143L-20 80-8 140ZM20 133L49 53 60 145Z" fill="#19324e" />}
                    <path d="M-7-13V18H7V-13Z" stroke="#623538" strokeWidth="3" fill="#e7a358" />
                </g>
            ))}
        </g>
    );
}

// The stems share the narrow mouth of the vase and fan out above its rim.
const blooms = [
    { x: 16, y: -322, size: .88 },
    { x: -59, y: -298, size: .77 },
    { x: 91, y: -278, size: .76 },
    { x: -102, y: -243, size: .71 },
    { x: -18, y: -238, size: .71 },
    { x: 59, y: -216, size: .84 },
    { x: 123, y: -201, size: .68 },
    { x: -48, y: -185, size: .66 },
];

function Flowers() {
    return (
        <g transform="translate(1358 438)">
            <ellipse cy="-145" rx="42" ry="7" fill="#182338" stroke="#e2a269" strokeWidth="3" />
            {blooms.map(({ x, y }) => (
                <path key={x} d={`M${x * .19} -142Q${x * .5} ${y + 21} ${x} ${y}`}
                    stroke="#558373" strokeWidth="4" fill="none" />
            ))}
            {[-71, -40, -13, 32, 64].map((r, i) => (
                <g key={r} transform={`translate(${r * .31} -143) rotate(${r}) scale(.69 ${i % 2 ? .78 : .63})`}>
                    <use href="#petal" />
                    <path d="M0 0Q-5-46 3-101" stroke="#9ac28f" strokeWidth="1.6" fill="none" opacity=".65" />
                </g>
            ))}
            {blooms.map(({ x, y, size }, i) => (
                <g key={x} transform={`translate(${x} ${y}) scale(${size}) rotate(${i * 23})`}>
                    {Array.from({ length: 8 }, (_, n) => (
                        <path key={n} d="M0 1Q-28-27-9-44L0-41 6-46Q28-42 0 1Z"
                            transform={`rotate(${45 * n})`} fill={i % 2 ? 'url(#rose)' : 'url(#peach)'} />
                    ))}
                    <circle r="9" fill="#763239" stroke="#ffa851" strokeWidth="4" strokeDasharray="2 2" />
                    <circle r="4" fill="#ffcb61" />
                </g>
            ))}
            <path fill="url(#pot)" stroke="#d79268" strokeWidth="3" d="M-42-145Q0-132 42-145Q19-108 56-88Q96-55 49 5Q0 13-49 5Q-94-49-56-88Q-19-108-42-145Z" />
            <path d="M-39-139Q0-127 39-139M-49-94Q0-80 49-94M-56-84Q0-66 56-84" stroke="#ffbf77" strokeWidth="3" fill="none" />
            <use href="#glint" transform="translate(0 -41)" fill="#ffd486" />
        </g>
    );
}

export default function ArtRoom() {
    return (
        <>
            <defs>
                <linearGradient id="walnut" x2=".2" y2="1">
                    <stop stopColor="#3e1a30" /><stop offset=".56" stopColor="#783945" /><stop offset="1" stopColor="#381b30" />
                </linearGradient>
                <linearGradient id="pot">
                    <stop stopColor="#19324e" /><stop offset=".29" stopColor="#4da2a2" /><stop offset=".57" stopColor="#1b6173" /><stop offset="1" stopColor="#191831" />
                </linearGradient>
                <linearGradient id="rose" x2="0" y2="1"><stop stopColor="#ffb0ad" /><stop offset=".65" stopColor="#d64a81" /><stop offset="1" stopColor="#832550" /></linearGradient>
                <linearGradient id="peach" x2="0" y2="1"><stop stopColor="#fff2ca" /><stop offset=".75" stopColor="#ff9674" /><stop offset="1" stopColor="#a54257" /></linearGradient>
                <radialGradient id="agate" cx=".37" cy=".26" r=".8"><stop stopColor="#fff9d5" stopOpacity=".66" /><stop offset=".48" stopColor="#451d37" stopOpacity=".13" /><stop offset="1" stopColor="#160b22" /></radialGradient>
                <radialGradient id="plum">
                    <stop stopColor="#a5525d" /><stop offset=".57" stopColor="#542642" /><stop offset="1" stopColor="#140f25" />
                </radialGradient>
                <pattern id="wall-print" width="82" height="106" patternUnits="userSpaceOnUse">
                    <path stroke="#dfa678" fill="none" d="M0 52Q41 29 41 0Q41 29 82 52Q41 76 41 106Q41 76 0 52Z" />
                    <path d="M41 34Q51 45 41 61Q31 45 41 34M24 47Q37 48 41 69Q45 48 58 47Q58 60 41 70Q24 60 24 47" fill="#efa77d" />
                </pattern>
                <path id="petal" fill="url(#pot)" d="M0 0Q-44-66 4-115Q35-42 0 0" />
            </defs>
            <rect x="-460" y="-580" width="2500" height="1450" fill="url(#plum)" />
            <rect x="-460" y="-580" width="2500" height="1050" fill="url(#wall-print)" opacity=".16" />
            <path d="M-370 391H1920V464H-370Z" stroke="#ac5d48" strokeWidth="4" fill="#261122" />
            <Piano />
            <Gallery />
            <ellipse cx="1358" cy="443" rx="98" ry="7" fill="#180e23" />
            <Flowers />
            <path stroke="#512338" strokeWidth="4" d="M-107-38Q227 154 569-24" fill="none" />
            {[8, 117, 226, 335, 444].map((x, i) => (
                <g key={x} transform={`translate(${x} ${61 - (x - 235) ** 2 * .00079})`}>
                    <circle r="49" fill="url(#lamp-light)" opacity=".74" />
                    <circle r={i % 2 ? 5 : 7} fill="#fff4b5" />
                </g>
            ))}
        </>
    );
}
