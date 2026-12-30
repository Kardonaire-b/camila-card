export default function AtelierPaint() {
    return (
        <defs>
            <linearGradient id="gold">
                <stop stopColor="#8a4335" /><stop offset=".21" stopColor="#ffc57c" />
                <stop offset=".49" stopColor="#a85734" /><stop offset=".75" stopColor="#f5ba70" />
                <stop offset="1" stopColor="#6b302b" />
            </linearGradient>
            <radialGradient id="lamp-light">
                <stop stopColor="#fff497" /><stop offset=".25" stopColor="#ffa642" stopOpacity=".93" />
                <stop offset=".57" stopColor="#ff6b39" stopOpacity=".39" /><stop offset="1" stopColor="#f54425" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="starlamp">
                <stop stopColor="#fffdec" /><stop offset=".18" stopColor="#a4fcff" stopOpacity=".84" />
                <stop offset="1" stopColor="#65c9ff" stopOpacity="0" />
            </radialGradient>
            <path id="glint" d="M0-22Q1-2 16 0Q1 2 0 22Q-1 2-16 0Q-1-2 0-22Z" />
        </defs>
    );
}
