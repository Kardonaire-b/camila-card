import { ridge, randomSource } from './landscape';
import RoundWindow from './RoundWindow';

const far = ridge(334, 17, x => 236 - Math.abs(x - 778) * .21 + 7 * Math.sin(x / 27), 514, 1090);
const near = ridge(102, 28, x => 266 - Math.abs(x - 856) * .19 + 6 * Math.cos(x / 48), 514, 1090);
const random = randomSource(69);
const ripples = Array.from({ length: 162 }, () => {
    const depth = random();
    const x = 835 + (random() - .5) * (24 + 170 * depth);
    return `M${Math.round(x)} ${Math.round(254 + depth * 112)}h${Math.round(1 + random() * 14)}`;
}).join('');

function Daybreak() {
    return (
        <>
            <defs>
                <linearGradient id="reading-sky" x2="0" y2="1">
                    <stop stopColor="#312457" /><stop offset=".3" stopColor="#9b6991" />
                    <stop offset=".53" stopColor="#f7927e" /><stop offset=".74" stopColor="#ffca83" />
                    <stop offset="1" stopColor="#fffbc5" />
                </linearGradient>
                <linearGradient id="reading-lake" x2="0" y2="1">
                    <stop stopColor="#ffd694" /><stop offset=".28" stopColor="#e78787" />
                    <stop offset=".61" stopColor="#7d5079" /><stop offset="1" stopColor="#34315d" />
                </linearGradient>
                <radialGradient id="reading-sunlight">
                    <stop stopColor="#fff9bf" /><stop offset=".31" stopColor="#ffdc88" stopOpacity=".83" />
                    <stop offset=".64" stopColor="#ffb563" stopOpacity=".42" /><stop offset="1" stopColor="#ff8b59" stopOpacity="0" />
                </radialGradient>
                <path id="reading-cloud" d="M-164 3Q-122-11-81-10Q-63-26-52-22Q-9-54 28-27Q46-27 79-9Q124 1 187 3Q114 11 22 5T-164 3" />
            </defs>
            <rect x="532" y="-56" width="536" height="298" fill="url(#reading-sky)" />
            <g className="forest-cloud" fill="#ffcf9d">
                <use href="#reading-cloud" transform="translate(659 125) scale(.81 .42)" />
                <use href="#reading-cloud" transform="translate(960 97) scale(.72 .54)" />
                <use href="#reading-cloud" transform="translate(902 166) scale(.53 .2)" />
                <g fill="#c67788">
                    <use href="#reading-cloud" transform="translate(652 122) scale(.8 .45)" />
                    <use href="#reading-cloud" transform="translate(963 94) scale(.71 .58)" />
                </g>
            </g>
            <g className="reading-sun">
                <circle cx="840" cy="170" r="142" fill="url(#reading-sunlight)" />
                <circle cx="840" cy="170" r="31" fill="#fffdda" />
            </g>
            <path d="M530 176L605 113 624 123 673 191 744 154 759 162 774 157 824 203 901 162 922 166 975 121 1070 182V303H530Z" fill="#b16e82" />
            <path d="M671 192L744 154 759 162 774 157 824 203 777 173 769 178 746 163 733 178 735 168ZM826 203L901 162 922 166 975 121 961 146 946 150 920 177 908 174 894 189 897 174Z" fill="#ffcfab" />
            <path d={far} fill="#854f74" />
            <ellipse cx="810" cy="236" rx="242" ry="39" fill="url(#mist-rose)" />
            <path d={near} fill="#543b64" />
            <path d="M527 268Q703 255 843 252T1085 245V490H527Z" fill="url(#reading-lake)" />
            <path d={ripples} stroke="#fff3b2" strokeWidth="1.3" strokeLinecap="round" className="forest-water" />
            <path d="M515 236Q674 209 781 265L690 288 521 312ZM1090 215Q979 212 882 254L1030 272Z" fill="#382652" />
            <g transform="translate(742 244) scale(.73)">
                <path fill="#481e3d" d="M-21 4V-17L-8-31H11L23-17V11Z" />
                <path fill="#241739" d="M-26-13L-9-35H12L28-14H3L-9-28-20-13ZM8-31V-42H14V-29Z" />
                <path stroke="#f9ab7a" strokeWidth="2" fill="none" d="M-26-13L-9-35H12L28-14" />
                <circle cx="-8" cy="-10" r="31" fill="url(#lamp-light)" className="forest-fire" />
                <path fill="#ffed94" d="M-12-16H-5V-6H-12Z" />
            </g>
            <ellipse cx="838" cy="192" rx="176" ry="116" fill="url(#reading-sunlight)" opacity=".63" />
            <g fill="#282045">
                <path d="M501 196Q655 243 691 304T854 408Q865 337 1002 268L1094 206V507H501Z" />
                {[[590, 316, .67], [625, 281, .55], [661, 307, .68], [688, 284, .36], [716, 351, .38], [749, 379, .28], [887, 388, .28],
                    [918, 354, .4], [950, 323, .6], [974, 298, .41], [1001, 299, .81]].map(([x, y, size]) =>
                    <use key={x} href="#larch" transform={`translate(${x} ${y}) scale(${size})`} />)}
            </g>
            <g className="reading-birds" fill="#573652">
                {[0, 1].map(i => (
                    <g key={i} transform={i ? 'translate(779 147) scale(.82)' : 'translate(746 163)'}>
                        <path className="reading-wings" d="M-14-5Q-6-6 0-1Q5-8 14-8Q5-5 1 2H-1Q-5-3-14-5" />
                    </g>
                ))}
            </g>
            <path d="M515 354L661-54H702L565 402ZM560 492L746-51H767L588 494ZM874 465L1044-4H1087L958 492Z" fill="#fff8e2" opacity=".095" />
        </>
    );
}

export default function MorningWindow() {
    return (
        <g transform="translate(800 211) scale(1.43) translate(-800 -217)">
            <RoundWindow><Daybreak /></RoundWindow>
        </g>
    );
}
