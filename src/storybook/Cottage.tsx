import { memo } from 'react';
import OldPine from './OldPine';
import { meadow } from './landscape';

const grass = meadow(27);

export function CottagePaint() {
    return (
        <defs>
            <radialGradient id="hearth">
                <stop stopColor="#fffccb" />
                <stop offset=".19" stopColor="#ffdb6b" stopOpacity=".97" />
                <stop offset=".43" stopColor="#ff8b2a" stopOpacity=".63" />
                <stop offset="1" stopColor="#ff5523" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="glassPane" x2=".08" y2="1">
                <stop stopColor="#ffad37" /><stop offset=".55" stopColor="#fff194" />
                <stop offset="1" stopColor="#fffccc" />
            </linearGradient>
            <linearGradient id="roofTiles" x1=".1" y1="0" x2=".75" y2="1">
                <stop stopColor="#517ea1" /><stop offset=".4" stopColor="#264567" />
                <stop offset="1" stopColor="#0d1e39" />
            </linearGradient>
            <linearGradient id="wall" x2=".2" y2="1">
                <stop stopColor="#192037" /><stop offset=".6" stopColor="#563434" />
                <stop offset="1" stopColor="#271e2c" />
            </linearGradient>
            <linearGradient id="chimneyMist" x2="0" y2="1">
                <stop stopColor="#cdecff" stopOpacity="0" />
                <stop offset=".76" stopColor="#cdecff" stopOpacity=".38" />
                <stop offset="1" stopColor="#ffe0b0" stopOpacity=".64" />
            </linearGradient>
            <g id="timberFence">
                <path stroke="#1b1722" fill="none" strokeWidth="3" d="M0 0l73 11M0 6l73 11M4-4v18M25 0v16M48 2v19M68 5v21" />
                <path stroke="#e3a374" fill="none" strokeWidth=".8" d="M0-1l71 11M2-4h4m17 3h4m19 3h4m16 3h4" />
            </g>
        </defs>
    );
}

function CottageWindow({ transform, glow }: { transform: string; glow?: number }) {
    return (
        <g transform={transform}>
            <rect x="-14" y="-16" width="28" height="32" fill="#211724" stroke="#a66540" rx="2" />
            <rect x="-11" y="-13" width="22" height="26" fill="#335074" />
            {glow && <g className="window-light">
                <circle r={glow} fill="url(#hearth)" opacity=".75" />
                <rect x="-11" y="-13" width="22" height="26" fill="url(#glassPane)" />
            </g>}
            <path fill="#c95625" opacity=".56" d="M-11-13h7l-4 14 2 12h-5zm22 0H5L9 2l-3 11h5z" />
            <path stroke="#542820" strokeWidth="2" d="M0-13v26m-11-16h22" />
            <path stroke="#e59e58" strokeWidth="2" d="M-15 15h30" />
        </g>
    );
}

export default memo(function Cottage({ second, singleLight = false, watching = false }: { second: boolean; singleLight?: boolean; watching?: boolean }) {
    return (
        <>
            {watching && <g transform="translate(-26 0) scale(.82 .69)"><OldPine /></g>}
            <ellipse cx="27" cy="4" rx="164" ry="29" fill="url(#hearth)" opacity=".51" />
            <g transform={second ? 'translate(-6 -3) scale(.98 1.1)' : undefined}>
                <g transform={second ? 'translate(-27 -106)' : 'translate(-52 -106)'}>
                    <g className="forest-smoke">
                        <path fill="url(#chimneyMist)" d="M-4 1C7-23-39-23-36-47S-7-54-38-76S-128-96-81-156L-7-143C-71-89-2-88-5-61S-47-47-12-26Q9-14 3 1Z" />
                        <path fill="url(#chimneyMist)" opacity=".46" d="M-1 1Q10-14-17-36T-6-88Q-18-60-10-50Q-32-40-9-28T2 1Z" />
                    </g>
                    <path fill="#192039" d="M-8 0H8V44H-8Z" />
                    <path fill="#766478" d="M3 1H8V38H3Z" />
                    <path stroke="#0b162b" strokeWidth="5" d="M-11 0h22" />
                    <path stroke="#95bfd0" strokeWidth="1.5" d="M-10-2h20" />
                </g>
                <path fill="#1c2131" d="M-76-52L-7-58V2H-76Z" />
                <path fill="url(#wall)" d="M-10-53L32-105 75-49V1H-10Z" />
                <path stroke="#130f20" strokeWidth="2" opacity=".55" fill="none" d="M1-65h54m-60 8h67M-76-47H71M-76-38H74M-76-29H74M-76-20H74M-76-11H74" />
                <path fill="url(#roofTiles)" d="M-88-47Q-67-67-47-102L32-106Q1-66-13-50Z" />
                <path stroke="#85b1c4" opacity=".56" fill="none" d="M-84-48L-14-51M-75-61L-7-64M-66-73L4-76M-59-84L13-87M-53-93L21-95" />
                <path stroke="#111831" strokeWidth="1.5" opacity=".8" d="M-73-51l6-8m9 7 6-8m10 7 6-8m9 7 6-8m-38-1 7-10m8 9 7-10m9 10 6-11M-46-76l7-10m9 9 7-10m9 9 6-10M-44-95l6-7m8 7 6-8m10 8 6-8" />
                <path stroke="#0c172c" strokeWidth="5" fill="none" d="M-89-47L-13-50 32-106 84-46" />
                <path stroke="#8eb9c8" strokeWidth="2.6" fill="none" d="M-87-49Q-64-73-47-103L33-107 86-47" />
                <path stroke="#ca9559" strokeWidth="2" fill="none" d="M-11-48L32-100 77-47M-8-49V0M72-51V0" />
                <path fill="#151322" stroke="#77422e" strokeWidth="2" d="M1 0V-35H20V0Z" />
                <path fill={singleLight ? '#385372' : '#ffcd73'} d="M5-32h11v9H5Zm10 16h2v2h-2Z" />
                <path fill="#090e1d" d="M-81-4H79V3H-81Z" />
                <path stroke="#aa6b3d" strokeWidth="2" d="M-2-3h26M-7 1h33M-11 5h41" />
                <g className={singleLight ? 'single-light' : second ? 'reply' : undefined}>
                    {second ? (
                        <g transform="translate(45 -29) scale(1 .9)">
                            <circle r="22" fill="#482333" stroke="#eda468" strokeWidth="1.5" />
                            <g className="window-light">
                                <circle r="76" fill="url(#hearth)" />
                                <circle r="17" fill="url(#glassPane)" />
                            </g>
                            <circle r="19" fill="none" stroke="#ef9773" strokeWidth="3" strokeDasharray="2 4" />
                            <path d="M-17 0Q-3-2 0-17Q2-3 17 0Q2 3 0 17Q-3 2-17 0Z" fill="none" stroke="#99514a" strokeWidth="1.6" />
                        </g>
                    ) : <CottageWindow transform="translate(45 -27)" glow={73} />}
                    {watching && <path transform="translate(45 -27)" stroke="#ffb44b" strokeWidth="1.1" fill="#66262a"
                        d="M-9 13Q-12 7-8 3L-9-6-3-1Q0-2 3-1L9-6 8 3Q12 7 9 13Z" />}
                    <CottageWindow transform="translate(-46 -26) scale(.86 .77)" glow={singleLight ? undefined : 56} />
                    {second ? <CottageWindow transform="translate(32 -68) scale(.53)" glow={singleLight ? undefined : 35} /> : (
                        <g transform="translate(32 -70)">
                            {!singleLight && <circle r="25" fill="url(#hearth)" opacity=".7" />}
                            <circle r="7" fill={singleLight ? '#385372' : '#ffeb91'} stroke="#482225" strokeWidth="2" />
                            <path stroke="#994520" d="M0-6V6M-6 0H6" />
                        </g>
                    )}
                </g>
                {second && <path stroke="#0b1930" fill="#273952" strokeWidth="3" d="M-12-43L-44-80-80-43Z" />}
                {second && (
                    <g transform="translate(-44 -55)">
                        {!singleLight && <circle r="19" fill="url(#hearth)" opacity=".44" />}
                        <circle r="6" stroke="#e0ad6c" strokeWidth="1.2" fill={singleLight ? '#385372' : '#ffdc7b'} />
                        <path stroke="#542620" d="M-6 0H6M0-6V6" />
                        <path stroke="#7397b2" strokeWidth="2" fill="none" d="M-35 8L0-25 34 12" />
                    </g>
                )}
                <path stroke="#faaf59" strokeWidth="1" opacity=".75" d="M-75-48V0M-17-46V0M-76-43h58M-75-20h12m36-13h10M24-55h22M11-47h50" />
                <circle cx="11" cy="-17" r="1.45" fill="#eec686" />
                <path stroke="#100f20" strokeWidth="2" d="M-66-14h38m-40 5h41m-38-9V0m13-18V0m15-18V0" />
            </g>
            <path fill="#fed582" opacity=".37" d="M0 2h21l57 17L25 15Z" />
            <use href="#timberFence" transform="translate(86 1) scale(.98)" />
            <use href="#timberFence" transform="translate(-84 -3) scale(-1 1)" />
            <path fill="#111628" d={grass} />
            {!singleLight && <g transform={second ? 'translate(74 17)' : 'translate(-59 18)'}>
                <path stroke="#201528" strokeWidth="3" d="M0 2V-29M-3-26H14" />
                <path stroke="#935336" strokeWidth="1.4" d="M10-26v6M0-18l8-8" />
                <circle cx="10" cy="-14" r="32" fill="url(#hearth)" opacity=".57" />
                <path fill="#2b1c28" d="M4-17l6-5 6 5-2 10H6Z" />
                <path fill="#ffed9a" d="M6-16h8l-1 7H7Z" />
                <path fill="#fffde0" d="M9-15h2v6H9Z" />
                <ellipse cx="12" cy="3" rx="17" ry="4" fill="url(#hearth)" opacity=".35" />
            </g>}
            <ellipse cx="26" cy="-20" rx="156" ry="112" fill="url(#hearth)" opacity=".18" />
        </>
    );
});
