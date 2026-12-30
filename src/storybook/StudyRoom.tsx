import { memo } from 'react';
import { randomSource } from './landscape';
import StudyWindow from './StudyWindow';

const bindings = ['#643040', '#86503a', '#18445a', '#482a44', '#334341', '#883932', '#273351'];

function shelves(seed: number) {
    const random = randomSource(seed);
    const books = [];
    let x = 0;
    while (x < 370) {
        const w = 17 + Math.floor(random() * 27);
        const h = 84 + Math.floor(random() * 65);
        const color = bindings[Math.floor(random() * bindings.length)];
        const slant = random() < .13 ? -12 : 0;
        if (slant) x += 4;
        books.push(
            <g key={x} transform={`translate(${x} 0) skewX(${slant}) scale(${w / 30} ${h / 130})`}>
                <rect y="-130" width="30" height="130" rx="3" fill={color} />
                <path fill="url(#binding)" d="M0 0v-130h30V0Z" />
                <path stroke="#cc9456" strokeWidth="2" opacity=".73" d="M2-118h25m-25 5h25M2-12h25M2-18h25" />
                {random() > .4 && <path fill="none" stroke="#e7af68" opacity=".65" d="M6-99H24V-41H6ZM15-88l5 15-5 13-5-13Z" />}
            </g>,
        );
        x += w + 2 + (slant ? 28 : 0);
    }
    return books;
}

function Vine() {
    return (
        <g>
            <path d="M0 0C52 48-26 98 10 144S-8 250 2 279" stroke="#788359" strokeWidth="3" fill="none" />
            {[12, 28, 43, 58, 77, 93, 108, 124, 143, 156, 177, 195, 211, 232, 249, 271].map((y, i) => (
                <use key={y} href="#study-leaf"
                    transform={`translate(${Math.round(10 + 11 * Math.sin(y / 23))} ${y}) scale(${(i % 2 ? -1 : 1) * (1.2 - i * .04)} ${1.2 - i * .04}) rotate(${(i * 53) % 38})`} />
            ))}
        </g>
    );
}

function Curtain() {
    return (
        <g>
            <path fill="url(#velvet)" stroke="#160f23" strokeWidth="6" d="M311-86H682Q638 74 444 302Q514 394 518 481H303Q311 383 374 302Q283 83 311-86Z" />
            <path fill="#040f23" opacity=".48" d="M595-83Q581 58 416 290Q539 64 526-83ZM447-56Q381 129 397 293Q353 174 370-56ZM415 312Q460 361 476 471H429Q433 366 415 312ZM384 312L357 469 319 467Z" />
            <path stroke="#927564" strokeWidth="2" opacity=".8" d="M654-62Q611 76 433 302Q485 385 507 476M635-66Q581 97 426 293" fill="none" />
            <path fill="#dfab61" d="M367 277Q394 302 447 295L445 308Q391 306 367 290Z" />
            <path d="M440 301Q495 336 468 366M441 304Q472 331 452 351" fill="none" stroke="#dc9f50" strokeWidth="4" />
            <path fill="url(#study-brass)" d="M452 345l7 6-4 6 4 29-21-4 12-25-6-6Zm17 15 8 8-6 5 6 31-21-4 11-27-5-5Z" />
        </g>
    );
}

function Guitar() {
    return (
        <g transform="translate(1327 426) rotate(13)">
            <path d="M8-129C-47-151-98-108-77-51C-45 5-103 5-106 66C-114 212 127 207 111 58C109 3 54 4 82-51C103-112 61-151 8-129Z"
                fill="#301522" stroke="#140f20" strokeWidth="7" />
            <path d="M0-129C-55-151-106-108-85-51C-53 5-111 5-114 66C-122 212 119 207 103 58C101 3 46 4 74-51C95-112 53-151 0-129Z"
                fill="url(#guitar-body)" stroke="#c98144" strokeWidth="4" />
            <path d="M-5-122Q-51-140-74-103M-76-49Q-61-14-76 6Q-128 64-95 122" fill="none" stroke="#ffc47b" strokeWidth="3" />
            <circle cy="-12" r="42" fill="#471e28" stroke="#d59453" strokeWidth="3" />
            <circle cy="-12" r="37" fill="#0d0c1b" stroke="#efb66c" strokeWidth="4" strokeDasharray="2 4" />
            <path fill="#1c1020" stroke="#754033" strokeWidth="3" d="M-15-30L-11-312H11L15-30Z" />
            {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M-13 ${-48 - 9 * i - .6 * i * i}h26`} stroke="#cc9468" />)}
            <path d="M-20-367L-10-312 10-312 20-367 0-373Z" fill="#6f3729" stroke="#c48957" strokeWidth="2" />
            {[-355, -339, -323].map(y => <path key={y} stroke="#d09c58" strokeWidth="7" strokeLinecap="round" d={`M-23 ${y}h9m28 0h9`} />)}
            <path d="M-43 74h86V61H-43Z" fill="#321520" />
            <path d="M-19 63h38M-12-309h24" stroke="#e4bd8a" strokeWidth="4" />
            {[-5, -3, -1, 1, 3, 5].map(x => <path key={x} stroke="#ffdfa4" opacity=".8" d={`M${2 * x} 65L${x * 1.5}-311l${x * 1.2}-35`} />)}
        </g>
    );
}

export default memo(function StudyRoom() {
    return (
        <>
            <defs>
                <linearGradient id="binding">
                    <stop stopColor="#ffdc97" stopOpacity=".3" /><stop offset=".23" stopColor="#3d171f" stopOpacity=".05" />
                    <stop offset="1" stopColor="#0d0d23" stopOpacity=".85" />
                </linearGradient>
                <linearGradient id="velvet">
                    <stop stopColor="#111629" /><stop offset=".26" stopColor="#234059" />
                    <stop offset=".54" stopColor="#10152f" /><stop offset=".79" stopColor="#273a5c" />
                    <stop offset="1" stopColor="#0c1828" />
                </linearGradient>
                <linearGradient id="study-brass" x2=".9" y2=".15">
                    <stop stopColor="#7e3b26" /><stop offset=".2" stopColor="#ffc572" />
                    <stop offset=".39" stopColor="#b1692d" /><stop offset=".82" stopColor="#ffdf8c" />
                    <stop offset="1" stopColor="#723928" />
                </linearGradient>
                <radialGradient id="guitar-body" cx=".36" cy=".47" r=".69">
                    <stop stopColor="#dc9555" /><stop offset=".6" stopColor="#91482c" /><stop offset="1" stopColor="#300f23" />
                </radialGradient>
                <linearGradient id="study-leaf-shade" x2=".1" y2="1">
                    <stop stopColor="#789667" /><stop offset=".42" stopColor="#2f6355" /><stop offset="1" stopColor="#0e2533" />
                </linearGradient>
                <g id="study-leaf">
                    <path fill="url(#study-leaf-shade)" d="M0 0Q38-23 46 22Q10 40 0 0" />
                    <path stroke="#a8a373" opacity=".7" fill="none" d="M1 0Q18 5 36 17" />
                </g>
                <g id="study-shelves">
                    <rect x="-40" y="-140" width="447" height="670" fill="#110c1d" />
                    {[53, 242, 427].map(y => (
                        <g key={y} transform={`translate(0 ${y})`}>
                            {shelves(y)}
                            <path fill="#432430" d="M-30 0H400v27H-30Z" />
                            <path stroke="#975536" strokeWidth="4" d="M-30 2H400" />
                            <path stroke="#140e1f" strokeWidth="8" d="M-30 23H400" />
                        </g>
                    ))}
                    <path fill="#341b2a" stroke="#7d4030" strokeWidth="3" d="M355-250h25V550h-25Z" />
                </g>
                <g id="brass-star">
                    <path fill="url(#study-brass)" stroke="#ffcf83" d="M0-19L5-6 20-6 9 3 13 18 0 9-13 18-9 3-20-6-5-6Z" />
                    <path fill="#fff1bc" opacity=".7" d="M0-19V0L-5-6ZM0 0L9 3 13 18ZM0 0L-9 3-20-6Z" />
                </g>
            </defs>
            <rect x="-750" y="-1600" width="3200" height="2300" fill="#271526" />
            <path stroke="#180e21" strokeWidth="7" d="M-600-145H2200M-600-282H2200M-600-419H2200" />
            <use href="#study-shelves" transform="translate(-21 0)" />
            <use href="#study-shelves" transform="translate(1621 0) scale(-1 1)" />
            <StudyWindow />
            <Curtain />
            <g transform="translate(1600 0) scale(-1 1)"><Curtain /></g>
            <path d="M219-60Q787 188 1350-63" fill="none" stroke="#2a1725" strokeWidth="4" />
            <path d="M219-61Q787 187 1350-64" fill="none" stroke="#ce904d" strokeWidth="1.7" />
            {[[470, 64], [579, 149], [689, 87], [800, 66], [911, 86], [1021, 135], [1130, 69]].map(([x, y], i) => (
                <g key={x} transform={`translate(${x} ${y})`}>
                    <g className="study-charm" style={{ animationDelay: -i * 1.4 + 's' }}>
                        <path stroke="#ecb368" strokeWidth="1.4" d={`M0 ${Math.round(63 - (x - 786) ** 2 * .00039 - y)}V0`} />
                        <use href="#brass-star" transform={`scale(${i % 2 ? .85 : .49})`} />
                    </g>
                </g>
            ))}
            <g transform="translate(249 -62)"><Vine /></g>
            <g transform="translate(297 -30) scale(.75 1.17)"><Vine /></g>
            <g transform="translate(1290 -15) scale(-.84 .69)"><Vine /></g>
            <Guitar />
            <rect x="-700" y="-1600" width="3000" height="2250" fill="url(#study-shadows)" />
        </>
    );
});
