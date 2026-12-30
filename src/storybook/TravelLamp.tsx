export default function TravelLamp() {
    return (
        <g transform="translate(525 508)">
            <defs>
                <linearGradient id="lamp-brass">
                    <stop stopColor="#281522" /><stop offset=".17" stopColor="#bc6630" /><stop offset=".27" stopColor="#77361b" />
                    <stop offset=".54" stopColor="#322034" /><stop offset=".79" stopColor="#c56b2b" />
                    <stop offset=".9" stopColor="#ffc06a" /><stop offset="1" stopColor="#71351e" />
                </linearGradient>
                <linearGradient id="lamp-glass" x2=".14" y2="1">
                    <stop stopColor="#84321b" /><stop offset=".37" stopColor="#f77e28" />
                    <stop offset=".6" stopColor="#ffd171" /><stop offset="1" stopColor="#bf4e1d" />
                </linearGradient>
                <radialGradient id="lantern-aura">
                    <stop stopColor="#fffaaf" /><stop offset=".23" stopColor="#ffb138" stopOpacity=".83" />
                    <stop offset=".54" stopColor="#ff7716" stopOpacity=".36" /><stop offset="1" stopColor="#ff680b" stopOpacity="0" />
                </radialGradient>
            </defs>
            <ellipse cy="1" rx="119" ry="22" fill="#311524" opacity=".72" />
            <circle cy="-128" r="355" fill="url(#lantern-aura)" opacity=".76" />
            <path d="M-79-193Q-100-354 0-355Q99-354 79-193" fill="none" stroke="#211624" strokeWidth="11" />
            <path d="M-82-191Q-104-359 0-359Q105-358 82-192" fill="none" stroke="#c58a56" strokeWidth="3" />
            <circle cy="-288" r="22" stroke="#281527" strokeWidth="10" fill="none" />
            <circle cy="-288" r="22" stroke="#e69548" strokeWidth="3" fill="none" />
            <g stroke="#321a21" strokeWidth="4" fill="url(#lamp-brass)">
                <path d="M-62-201H62L76-31H-76Z" fill="url(#lamp-glass)" />
                <path d="M-86-210L-37-244V-264Q0-279 37-264V-244L86-210 81-197H-81Z" />
                <path d="M-84-32L-69-43H69L84-32 92-3Q0 17-92-3Z" />
                <path d="M-36-265Q0-283 36-265V-271Q0-293-36-271Z" />
            </g>
            <path d="M-39-244H39M-83-210H83M-82-30Q0-19 82-30M-90-7Q0 7 90-7" fill="none" stroke="#fbb561" strokeWidth="3" />
            <path d="M-61-214L-27-238-32-215ZM8-239L23-214H44L22-239Z" fill="#ffba55" opacity=".54" />
            {[-22, 0, 22].map(x => <use href="#reply-star" x={x} y="-255" fill="#ffdd74" key={x} />)}
            <path fill="#fff6b6" d="M-26-46V-102Q-13-97-5-105T28-102V-46Z" />
            <path fill="#e59034" d="M-26-46V-102Q-20-93-15-99V-74Q-8-67-8-80V-100Q15-112 28-102V-46Z" opacity=".79" />
            <path stroke="#69301c" strokeWidth="4" d="M0-98V-119" />
            <g transform="translate(0 -109)">
                <circle r="142" fill="url(#lantern-aura)" className="forest-fire" />
                <g className="travel-flame">
                    <path fill="#ffeb73" d="M0 0C-44-21 11-48 2-85Q44-18 0 0Z" />
                    <path fill="#fffde4" d="M0 0Q-21-13 6-61Q3-41 11-32Q21-11 0 0Z" />
                </g>
            </g>
            <path fill="#fff9d1" opacity=".35" d="M-53-192H-41L-57-77ZM39-192H50L57-54Z" />
            {[-1, 1].map(x => <g transform={`scale(${x} 1)`} key={x}>
                <path d="M62-198L74-38M67-194L39-159M74-44L46-84" stroke="#471c1a" strokeWidth="10" />
                <path d="M56-198L68-40M62-193L38-161M68-42L45-81" stroke="#f7a243" strokeWidth="3" />
                <circle cx="73" cy="-195" r="10" fill="url(#lamp-brass)" stroke="#2d1625" strokeWidth="3" />
            </g>)}
            <ellipse cy="-124" rx="190" ry="178" fill="url(#lantern-aura)" opacity=".29" />
        </g>
    );
}
