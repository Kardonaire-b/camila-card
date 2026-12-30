import TravelSketch from './TravelSketch';
import { memo } from 'react';
import { randomSource } from './landscape';

const random = randomSource(955);
const grain = Array.from({ length: 475 }, () => {
    const x = Math.round(random() * 2500 - 510);
    const y = Math.round(random() * 1690 - 490);
    const w = Math.round(38 + random() * 332);
    const bend = Math.round(random() * 16 - 8);
    return `M${x} ${y}q${w / 2} ${bend} ${w} 0q${-w / 2} ${bend + 3} ${-w} 0`;
}).join('');

function Paint() {
    return (
        <defs>
            <linearGradient id="desk-oak" x2=".95" y2=".28">
                <stop stopColor="#34152a" /><stop offset=".31" stopColor="#994731" />
                <stop offset=".61" stopColor="#462131" /><stop offset="1" stopColor="#131d3b" />
            </linearGradient>
            <linearGradient id="desk-leather" x2=".86" y2=".6">
                <stop stopColor="#49716c" /><stop offset=".39" stopColor="#21424b" /><stop offset="1" stopColor="#0c1e34" />
            </linearGradient>
            <linearGradient id="desk-gold" x2=".91" y2=".37">
                <stop stopColor="#ae5a29" /><stop offset=".21" stopColor="#ffefa4" /><stop offset=".39" stopColor="#cb7030" />
                <stop offset=".7" stopColor="#86432d" /><stop offset=".84" stopColor="#ffc969" /><stop offset="1" stopColor="#9c5123" />
            </linearGradient>
            <radialGradient id="desk-light">
                <stop stopColor="#fff4ae" /><stop offset=".24" stopColor="#ffc142" stopOpacity=".79" />
                <stop offset=".58" stopColor="#ff842e" stopOpacity=".41" /><stop offset="1" stopColor="#fe7122" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="desk-night">
                <stop stopColor="#87ceff" stopOpacity=".47" /><stop offset="1" stopColor="#749fe4" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="desk-shade">
                <stop stopColor="#0c0618" stopOpacity=".97" /><stop offset=".68" stopColor="#120822" stopOpacity=".63" />
                <stop offset="1" stopColor="#0b0413" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="desk-wax">
                <stop stopColor="#c06a32" /><stop offset=".4" stopColor="#ffe28e" /><stop offset="1" stopColor="#e38a39" />
            </linearGradient>
            <radialGradient id="desk-ink" cx=".25" cy=".21" r=".82">
                <stop stopColor="#7bced9" /><stop offset=".19" stopColor="#306c89" /><stop offset=".67" stopColor="#151730" />
                <stop offset=".9" stopColor="#131229" /><stop offset="1" stopColor="#52769c" />
            </radialGradient>
            <path id="desk-star" d="M0-13Q2-2 10 0Q1 1 0 13Q-2 2-10 0Q-1-1 0-13" />
            <g id="desk-sprig">
                <path d="M0 0Q55-24 70-114" fill="none" stroke="#ca8e4b" strokeWidth="2" />
                <path fill="currentColor" d="M19-14Q-4-23 10-68Q31-34 19-14Q32-35 79-36Q49-7 19-14M43-42Q26-56 36-87Q53-72 43-42Q67-73 100-68Q81-42 43-42M61-83Q41-116 53-131Q71-112 61-83Q86-108 113-110Q101-86 61-83M69-111Q62-137 91-159Q94-138 69-111" />
                <path fill="none" stroke="#ffd686" opacity=".53" d="M13-49L19-14 55-28M38-73L43-42 77-61M56-113L61-83 92-102" />
            </g>
        </defs>
    );
}

function Candle() {
    return (
        <g transform="translate(363 220)">
            <ellipse cx="-29" cy="23" rx="182" ry="131" fill="url(#desk-shade)" />
            <path d="M-71-24C-151-88-180 41-85 21" fill="none" stroke="#612921" strokeWidth="22" />
            <path d="M-71-29C-151-93-180 36-85 16" fill="none" stroke="url(#desk-gold)" strokeWidth="15" />
            <ellipse cy="10" rx="99" ry="89" fill="#542023" />
            <ellipse rx="99" ry="89" fill="#9a4824" stroke="url(#desk-gold)" strokeWidth="9" />
            <ellipse rx="88" ry="78" fill="#63301f" stroke="#ffbf59" strokeWidth="2" />
            <ellipse rx="75" ry="67" fill="url(#desk-gold)" />
            <ellipse rx="61" ry="55" fill="#ac5224" stroke="#ffdf71" strokeWidth="4" />
            <path fill="#f9b955" d="M-36-19Q-62-30-53 3Q-68 12-44 23Q-32 50 1 39Q20 59 38 27Q62 29 53 7Q68-20 24-27Z" />
            <path fill="url(#desk-wax)" d="M-44-63V0A44 36 0 0 0 44 0V-63Z" />
            <path fill="#ffe094" d="M-43-65Q-37-76 2-75L44-66V-35Q39-16 34-35Q33-48 25-37L21 7Q15 22 9 9L8-28Q2-45-6-25Q-13-14-18-25L-21-41Q-28-52-32-30Q-36-19-41-31Z" />
            <ellipse cy="-64" rx="44" ry="32" fill="#ffedaa" />
            <ellipse cy="-64" rx="30" ry="22" fill="#ffb639" />
            <g className="study-glow" fill="url(#desk-light)">
                <circle cy="-95" r="305" opacity=".59" /><circle cy="-95" r="135" />
            </g>
            <path d="M1-63Q5-72-2-87" stroke="#663023" strokeWidth="5" fill="none" />
            <g transform="translate(0 -74)">
                <g className="study-flame">
                    <path d="M0 1C-36-9-2-46 2-77C4-44 36-12 0 1" fill="#ffb125" />
                    <path d="M0 1C-25-7 1-44 2-69C5-39 26-8 0 1" fill="#ffffdb" />
                    <path d="M0 0Q-10-9 3-25Q2-12 6-4Z" fill="#ffe463" />
                </g>
            </g>
        </g>
    );
}

function Inkwell() {
    return (
        <g transform="translate(1224 209) rotate(12)">
            <ellipse cx="36" cy="33" rx="146" ry="104" fill="url(#desk-shade)" />
            <path fill="url(#desk-ink)" stroke="#15223c" strokeWidth="4" d="M-49-72H44L82-36V45L42 82H-48L-83 41V-39Z" />
            <path d="M-82-35L-59-16-55 26-79 42ZM-42 50L-48 80 42 80 38 47Z" fill="#79d8ee" opacity=".19" />
            <path d="M-60-15L-30-51H31L61-24V25L32 56H-32L-60 24Z" fill="#080e24" stroke="#417699" strokeWidth="3" />
            <path d="M-76 3V-35L-47-63M-73 21V14M57-39L75-24V14M-36 68L27 69" fill="none" stroke="#a7e6ed" strokeLinecap="round" strokeWidth="4" opacity=".78" />
            <ellipse cy="-17" rx="51" ry="47" fill="url(#desk-gold)" />
            <ellipse cy="-28" rx="52" ry="44" fill="#a15c32" stroke="#ffdd89" strokeWidth="3" />
            <ellipse cy="-27" rx="42" ry="35" fill="#06091a" stroke="#e8a75e" strokeWidth="3" />
            <path d="M-36-26Q-25-52-4-52M8-51L16-48" fill="none" stroke="#829aca" strokeWidth="4" strokeLinecap="round" />
            <use href="#desk-star" transform="translate(0 44) scale(.87)" fill="#eeb46e" />
        </g>
    );
}

function RedThread() {
    return (
        <>
            <defs>
                <path id="desk-thread" d="M1050 591C1176 554 1357 647 1277 634C1178 618 1533 601 1447 508S1241 391 1321 333Q1390 288 1443 353" />
                <linearGradient id="spool-red">
                    <stop stopColor="#600d2c" /><stop offset=".38" stopColor="#dd3732" />
                    <stop offset=".69" stopColor="#ad1428" /><stop offset="1" stopColor="#530f29" />
                </linearGradient>
            </defs>
            <g fill="none" strokeLinecap="round">
                <use href="#desk-thread" stroke="#410a22" strokeWidth="6" />
                <use href="#desk-thread" stroke="#e04134" strokeWidth="3" transform="translate(0 -2)" />
            </g>
            <g transform="translate(1453 340) rotate(21)">
                <ellipse cx="14" cy="19" rx="100" ry="94" fill="url(#desk-shade)" />
                <ellipse cy="46" rx="55" ry="37" fill="#6a3225" stroke="#3c1b26" strokeWidth="3" />
                <ellipse cy="39" rx="55" ry="36" fill="url(#desk-gold)" />
                <path d="M-46-43H46V40Q0 82-46 40Z" fill="url(#spool-red)" />
                {Array.from({ length: 11 }, (_, i) => (
                    <path key={i} d={`M-46 ${i * 7 - 34}q46 ${35 + i % 3 * 4} 92 ${i % 2 * 9}`}
                        fill="none" stroke={i % 2 ? '#871024' : '#fa6050'} opacity=".75" strokeWidth="2" />
                ))}
                <ellipse cy="-35" rx="55" ry="36" fill="url(#desk-gold)" />
                <ellipse cy="-45" rx="55" ry="36" fill="#a16144" stroke="#df9861" strokeWidth="3" />
                <ellipse cy="-45" rx="43" ry="28" fill="none" stroke="#633543" strokeWidth="2" />
                <ellipse cy="-45" rx="15" ry="10" fill="#291729" stroke="#f0a658" strokeWidth="2" />
            </g>
        </>
    );
}

function Keepsakes() {
    return (
        <g transform="translate(258 508) rotate(-17)">
            <ellipse cx="-14" cy="44" rx="254" ry="145" fill="url(#desk-shade)" />
            {['#c17e54', '#ecc189', '#97534c', '#ffdfac', '#79909a', '#f5d5a4'].map((fill, i) => (
                <rect key={fill} x="-142" y="-87" width="284" height="174" rx="4"
                    fill={fill} stroke="#86452e" strokeWidth="2" transform={`translate(0 ${35 - i * 7}) rotate(${[4, -7, 2, 7, -4, 0][i]})`} />
            ))}
            <g transform="translate(55 -76) rotate(24)"><TravelSketch /></g>
            <path fill="#eeb578" stroke="#a36748" d="M-140 83L0-24 139 85Z" />
            <path fill="#c2834e" d="M-141-76L2 34 141-72V-81H-141Z" />
            <path fill="#ffe8b9" stroke="#c78756" d="M-141-84L2 23 141-84Z" />
            <use href="#desk-sprig" transform="translate(-7 22) rotate(14) scale(.86)" color="#386362" />
            <g transform="translate(-18 15) rotate(-46)">
                <path fill="#b44225" d="M0 0L-39-13-31-19-48-39-22-33-23-50-12-42 0-75 13-43 24-50 21-29 50-37 34-14 39-9Z" />
                <path fill="#ec8d36" d="M0 0V-75L12-42 24-50 20-29 50-37 30-14 37-9Z" />
                <path stroke="#823628" fill="none" strokeWidth="2" d="M-6 27Q3 4 0-62M0-8L-35-31M0-9L32-26M0-22L15-39" />
            </g>
            <path fill="none" stroke="#755038" strokeWidth="5" d="M-142-9Q-21 0 141-8M-8-86L8 88V123" />
            <path fill="none" stroke="#ffe296" strokeWidth="2" d="M-142-10Q-21-1 141-9M-9-86L7 88V123" />
        </g>
    );
}

export default memo(function LetterDesk() {
    return (
        <>
            <Paint />
            <rect x="-550" y="-1800" width="2800" height="4600" fill="url(#desk-oak)" />
            {Array.from({ length: 15 }, (_, i) => (
                <path key={i} d={`M-550 ${i * 138 - 682}h2800`} stroke="#1c0f20" strokeWidth="6" opacity=".55" />
            ))}
            <path d={grain} fill="#1f0e1b" opacity=".38" />
            <ellipse cx="1466" cy="51" rx="608" ry="548" fill="url(#desk-night)" />
            <path fill="#b7e0ff" opacity=".09" d="M1284-140L1479-141 997 675 880 622ZM1523-140H1853L1262 800 1022 714Z" />
            <rect x="413" y="41" rx="23" width="786" height="625" fill="#1a1020" />
            <rect x="407" y="26" rx="22" width="786" height="625" fill="url(#desk-leather)" stroke="#2a1a24" strokeWidth="5" />
            <g fill="none" stroke="#eca45b">
                <rect x="417" y="36" width="766" height="605" rx="16" strokeDasharray="7 4" opacity=".53" />
                <path d="M485 52H1115Q1115 103 1166 103V578Q1115 578 1115 625H485Q485 578 434 578V103Q485 103 485 52Z" opacity=".78" strokeWidth="2" />
                <path d="M498 59H1102Q1102 110 1159 111V571Q1102 571 1102 618H498Q498 571 441 571V111Q498 111 498 59Z" opacity=".57" />
            </g>
            <g fill="#fac47c">
                <use href="#desk-star" x="450" y="69" /><use href="#desk-star" x="1147" y="69" />
                <use href="#desk-star" x="450" y="607" /><use href="#desk-star" x="1147" y="607" />
            </g>
            <g transform="translate(35 12) rotate(-19)">
                <rect x="-160" y="-118" width="316" height="424" rx="12" fill="#24132a" />
                <rect x="-159" y="-131" width="309" height="422" rx="11" fill="#b3784c" stroke="#3b1721" strokeWidth="4" />
                <rect x="-161" y="-148" width="318" height="428" rx="9" fill="#712437" stroke="#2b1024" strokeWidth="5" />
                <rect x="-131" y="-121" width="265" height="378" fill="none" stroke="#e7ac65" strokeWidth="3" />
                <circle cy="88" r="90" stroke="#d59059" fill="none" strokeWidth="2" />
                <use href="#desk-star" transform="translate(0 88) scale(5)" fill="url(#desk-gold)" />
            </g>
            <use href="#desk-sprig" transform="translate(361 292) rotate(-69) scale(1.45)" color="#ad4822" />
            <use href="#desk-sprig" transform="translate(471 40) rotate(-88) scale(1.45)" color="#4c704a" />
            <g transform="translate(1480 360)">
                <use href="#desk-sprig" transform="rotate(-60) scale(1.45)" color="#174053" />
                <use href="#desk-sprig" transform="rotate(-23) scale(1.94)" color="#1b5060" />
                <use href="#desk-sprig" transform="rotate(10) scale(1.13)" color="#367684" />
            </g>
            <RedThread />
            <ellipse cx="366" cy="158" rx="592" ry="578" fill="url(#desk-light)" opacity=".59" />
            <Keepsakes />
            <Candle />
            {[[326, 57], [411, 109], [278, 132], [396, 68], [450, 154], [282, 263], [268, 91], [208, 157],
                [196, 319], [308, 336], [465, 237], [321, 113], [472, 85], [471, 309], [402, 355]].map(([x, y], i) => (
                <g key={x} transform={`translate(${x} ${y})`}>
                    <g className="study-steam" style={{ animationDelay: -i * .63 + 's' }}>
                        <circle r="10" fill="url(#desk-light)" opacity=".6" />
                        <circle r={1 + i % 3 * .38} fill="#fff5b5" />
                    </g>
                </g>
            ))}
            <Inkwell />
        </>
    );
});
