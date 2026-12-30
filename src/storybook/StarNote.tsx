// The same little drawing travels from her desk to his windowsill.
export default function StarNote() {
    return (
        <g transform="rotate(-9)">
            <path d="M-58-30H58L62 36H-61Z" fill="#31152a" opacity=".56" />
            <path d="M-55-35H57L61 30Q-8 25-59 32Z" fill="#ffe5b6" stroke="#ad6b53" strokeWidth="2" />
            <path d="M-45-28L47-29 51 20-50 24Z" fill="none" stroke="#ca9383" strokeDasharray="3 4" />
            <path d="M0-24L6-10 24-9 10 1 16 17 0 8-16 18-11 0-24-9-6-10Z" fill="#ffbf4a" stroke="#bc694a" strokeWidth="2" strokeLinejoin="round" />
            <path d="M-29-3L-38-6M29-13L36-19M27 5L37 9" stroke="#ba775e" strokeWidth="2" strokeLinecap="round" />
        </g>
    );
}
