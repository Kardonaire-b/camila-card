import { meadow, randomSource } from './landscape';

const random = randomSource(35);
const grass = meadow(314);
const moss = Array.from({ length: 56 }, (_, i) => {
    const x = (i - 28) * 4;
    const y = Math.round(x * x / 760 + random() * 9);
    const r = 4 + Math.round(random() * 9);
    return `M${x} ${y}q${r}-${r * 2} ${r * 2} 0q0 10-${r} 10T${x} ${y}`;
}).join('');
const cushions = [
    [461, 552, .7, -13], [582, 470, .78, -19], [650, 522, .42, -33], [600, 600, 1, -24],
    [721, 557, .93, -3], [925, 586, .72, 11], [1098, 491, .72, 7], [1200, 557, .87, 14],
    [1346, 604, .76, 11], [366, 680, 1.3, 14], [531, 694, 1.6, 13], [1108, 663, 1.18, -10],
];

function Fern() {
    return (
        <g>
            <path stroke="currentColor" strokeWidth="2" fill="none" d="M0 0Q-9-80 48-121" />
            {Array.from({ length: 11 }, (_, i) => (
                <path key={i} transform={`translate(${i * i * .59 - 1.6 * i} ${-22 - i * 10}) rotate(${i * 4}) scale(${1.01 - i * .081})`}
                    d="M0 0Q-21-2-29-16Q-8-14 0 0Q11-14 28-12Q17-2 0 0" />
            ))}
        </g>
    );
}

function Mushroom() {
    return (
        <g>
            <ellipse cy="-37" rx="55" ry="43" fill="url(#oak-gold)" opacity=".31" />
            <path d="M-3-44Q2-27-8 0H6Q9-20 3-42Z" fill="#c98858" />
            <path d="M-29-37Q-7-87 29-38Q2-27-29-37Z" fill="url(#oak-cap)" />
            <path d="M-28-37Q-6-46 28-38Q6-31-28-37Z" fill="#ffd391" />
            <path d="M-14-47l4-3M-3-54l3-1M9-49l1 1" stroke="#ffe69b" strokeWidth="3" strokeLinecap="round" />
        </g>
    );
}

export default function OakFloor() {
    return (
        <>
            <defs>
                <linearGradient id="oak-moss" x2=".11" y2="1">
                    <stop stopColor="#7faba0" /><stop offset=".32" stopColor="#286661" /><stop offset=".74" stopColor="#123442" />
                    <stop offset="1" stopColor="#081f31" />
                </linearGradient>
                <linearGradient id="oak-cap" x2=".14" y2="1">
                    <stop stopColor="#ffcf74" /><stop offset=".36" stopColor="#e57834" /><stop offset="1" stopColor="#852838" />
                </linearGradient>
                <g id="oak-mound">
                    <path fill="url(#oak-moss)" d="M-134 36Q-100-2-22 2Q85 0 134 32Q94 53 13 46Q-79 46-134 36Z" />
                    <path fill="url(#oak-moss)" d={moss} />
                    <path fill="#438477" transform="translate(0 8) scale(.65 .6)" d={grass} />
                </g>
                <g id="frond"><Fern /></g>
                <g id="bracken">
                    {[-85, -46, -14, 11, 40].map((angle, i) => <use key={angle} href="#frond"
                        transform={`rotate(${angle}) scale(${[.78, .94, 1.1, .9, .67][i]})`} />)}
                </g>
                <g id="oak-mushroom"><Mushroom /></g>
            </defs>
            <path fill="#0e2536" d="M376 599Q515 572 641 602Q741 565 806 601Q1010 548 1282 612L1409 720L1028 762Q883 631 753 643Q665 629 613 660Z" />
            <path fill="#0a2135" d="M-500 380Q62 422 312 607Q452 686 651 695L740 798H-500ZM2080 409Q1559 489 1301 588L842 798H2080Z" />
            {cushions.map(([x, y, size, tilt]) => (
                <use key={x} href="#oak-mound" transform={`translate(${x} ${y}) rotate(${tilt}) scale(${size})`} />
            ))}
            {[[450, 557, .64, -13], [473, 557, .39, 12], [1113, 573, 1.08, 7], [1150, 585, .62, 24], [1077, 582, .52, -17]].map(([x, y, size, angle]) => (
                <use key={x} href="#oak-mushroom" transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`} />
            ))}
            {[[199, 562, 1.53], [378, 691, -.97], [570, 512, -.52], [648, 605, -.56], [998, 614, .78], [1229, 589, .48], [1425, 604, 1.13], [1647, 641, -1.8]].map(([x, y, size], i) => (
                <use href="#bracken" key={x} color="#4c8483" fill={i % 2 ? '#266563' : '#124452'} transform={`translate(${x} ${y}) scale(${size} ${Math.abs(size)})`} />
            ))}
            <use href="#oak-mound" transform="translate(1115 573) scale(.78 .71)" />
            <use href="#oak-mound" transform="translate(449 556) scale(.48 .33)" />
            <use href="#oak-mound" transform="translate(757 586) scale(.85 .69)" />
            <use href="#oak-mound" transform="translate(850 607) scale(.65 .44)" />
            <path d="M-460 433Q126 508 224 636T743 806Q1005 761 1162 697T2140 398V2100H-460Z" fill="#07172c" />
            <g fill="#08182b" color="#0d2839">
                <use href="#bracken" transform="translate(12 630) scale(2.5)" />
                <use href="#bracken" transform="translate(288 763) scale(1.4)" />
                <use href="#bracken" transform="translate(1322 733) scale(-1.57 1.57)" />
                <use href="#bracken" transform="translate(1570 628) scale(-2.1 2.1)" />
            </g>
        </>
    );
}
