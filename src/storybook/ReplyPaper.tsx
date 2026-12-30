export default function ReplyPaper() {
    return (
        <>
            <defs>
                <path id="reply-paper-star" d="M0-16Q2-2 12 0Q2 1 0 16Q-1 2-12 0Q-2-2 0-16" />
                <radialGradient id="answer-ivory" cx=".47" cy=".42" r=".69">
                    <stop stopColor="#fffef1" /><stop offset=".67" stopColor="#fff4d3" /><stop offset="1" stopColor="#efc08b" />
                </radialGradient>
                <linearGradient id="answer-frond" x2=".3" y2="1">
                    <stop stopColor="#285569" /><stop offset="1" stopColor="#5ea59a" />
                </linearGradient>
                <g id="answer-sprig">
                    <path fill="none" stroke="#43817c" strokeWidth="2" d="M30 101Q24 38 91 31" />
                    <path fill="url(#answer-frond)" d="M34 65Q5 33 27 21Q35 28 34 65M39 56Q50 11 75 20Q65 35 39 56M34 71Q49 43 69 53Q65 63 34 71M29 89Q43 64 56 75Q54 86 29 89M29 90Q11 81 18 60Q26 68 29 90" />
                    <circle cx="43" cy="28" r="5" fill="#dc7451" /><circle cx="83" cy="39" r="4" fill="#df8154" />
                    <use href="#reply-paper-star" transform="translate(88 23) scale(.72)" fill="#c47835" />
                </g>
            </defs>
            <path fill="#b07552" d="M5 5H596V455L10 459Z" />
            <path fill="url(#answer-ivory)" d="M4 4L479 2 484 5 489 2H595L598 335 594 342 598 342 594 451 171 454 163 450 157 454 8 455 4 172 9 167 4 165Z" />
            <path fill="none" stroke="#bb8247" strokeWidth="1.7" d="M104 24H245M355 24H496M104 433H496M27 110V348M573 110V348" />
            <use href="#answer-sprig" transform="scale(.74)" /><use href="#answer-sprig" transform="translate(600 0) scale(-.74 .74)" />
            <use href="#answer-sprig" transform="translate(0 457) scale(1 -1)" /><use href="#answer-sprig" transform="translate(600 457) scale(-1)" />
            <g fill="#bc7527">
                <use href="#reply-paper-star" transform="translate(282 35) scale(1.32)" />
                <use href="#reply-paper-star" transform="translate(317 23) scale(.92)" />
                <path d="M262 41Q313 59 336 20Q316 65 262 41" />
            </g>
        </>
    );
}
