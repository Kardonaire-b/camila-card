import { memo } from 'react';
import SeatedKitten, { GingerFur } from './SeatedKitten';

function Quilt() {
    return (
        <g transform="translate(436 159)">
            <defs>
                <pattern id="cups-checks" width="93" height="86" patternUnits="userSpaceOnUse" patternTransform="rotate(-9) skewX(8)">
                    <path d="M0 0H93V86H0Z" fill="#ad3544" />
                    <path d="M0 22H93M28 0V86" stroke="#481c3c" opacity=".79" strokeWidth="29" />
                    <path d="M0 63H93M68 0V86" stroke="#ffb668" strokeWidth="4" />
                    <path d="M0 71H93M76 0V86" stroke="#ffda9d" strokeWidth="1.5" />
                </pattern>
                <linearGradient id="cups-fold" x2=".19" y2="1">
                    <stop stopColor="#ffcf84" stopOpacity=".64" /><stop offset=".19" stopColor="#ff894b" stopOpacity=".04" />
                    <stop offset=".36" stopColor="#260e2c" stopOpacity=".73" /><stop offset=".49" stopColor="#ffba75" stopOpacity=".2" />
                    <stop offset=".6" stopColor="#270e2b" stopOpacity=".59" /><stop offset=".71" stopColor="#681730" stopOpacity=".23" />
                    <stop offset="1" stopColor="#240e28" stopOpacity=".8" />
                </linearGradient>
                <path id="cups-throw" d="M-42 46Q-55 16-17 12Q31-14 74 4Q146-18 214 22Q250 21 258 66Q299 96 270 124Q317 185 276 305L62 290Q54 175-8 142L-69 102Q-85 71-42 46Z" />
            </defs>
            <use href="#cups-throw" fill="url(#cups-checks)" stroke="#44132b" strokeWidth="5" />
            <use href="#cups-throw" fill="url(#cups-fold)" />
            <path fill="none" stroke="#ffbc77" strokeWidth="4" d="M-43 41Q-17 0 24 8Q48 16 74 4Q142-16 211 21M-8 144Q54 108 105 126Q217 157 268 125" />
            {Array.from({ length: 21 }, (_, i) => (
                <path key={i} d="M0 0q9 16 4 33m-1-32q8 19 4 28" stroke={i % 2 ? '#ed985b' : '#e55b49'} strokeWidth="3" fill="none"
                    transform={`translate(${12 + 12 * i} ${130 - 10 * Math.sin(i * .3)})`} />
            ))}
        </g>
    );
}

export default memo(function WindowSeat() {
    return (
        <>
            <defs>
                <GingerFur />
                <radialGradient id="cups-seat" cx=".49" cy=".03" r=".76">
                    <stop stopColor="#a64c45" /><stop offset=".53" stopColor="#482339" /><stop offset="1" stopColor="#100d21" />
                </radialGradient>
                <radialGradient id="cups-velvet" cx=".42" cy=".21" r=".86">
                    <stop stopColor="#f59a76" /><stop offset=".54" stopColor="#b54557" /><stop offset=".83" stopColor="#6f213f" /><stop offset="1" stopColor="#461535" />
                </radialGradient>
                <g id="cups-pillow">
                    <ellipse cy="106" rx="252" ry="50" fill="#1e0f26" opacity=".8" />
                    <path fill="url(#cups-velvet)" stroke="#50152e" strokeWidth="4"
                        d="M-223 34Q-252-5-197 16Q-54-17 169 13Q224-8 205 28Q245 43 228 84Q246 139 204 114Q94 142-190 124Q-253 159-232 92Q-258 67-223 34" />
                    <path d="M-240 81C-185 125 186 127 232 78M-218 33Q-105-6 178 17" stroke="#ffbd74" strokeWidth="3.5" fill="none" />
                    <path d="M-236 88C-175 132 186 133 229 86" fill="none" stroke="#ffd78c" strokeWidth="2" strokeDasharray="7 5" />
                    <path fill="#832140" opacity=".53" d="M-218 25L-162 47-210 37ZM192 24L115 43 196 33ZM-229 116L-175 90-203 113ZM211 109L178 92 203 114Z" />
                </g>
            </defs>
            <path fill="#100d21" d="M-2000 202H2000V2620H-2000Z" />
            <path fill="url(#cups-seat)" d="M-2000 202H2000V734H-2000Z" />
            <path d="M-2000 331H2000M-2000 352H2000" stroke="#a6613e" strokeWidth="5" />
            <use href="#cups-pillow" transform="translate(-368 207) scale(1.15 1)" />
            <g transform="translate(-431 187) scale(-1.18 1.18)"><SeatedKitten ginger /></g>
            <g className="cups-place">
                <Quilt />
                <use href="#cups-pillow" transform="translate(269 213)" />
                <g transform="translate(259 267) scale(1 .53)">
                    <use href="#brass-star" transform="rotate(-12) scale(1.46)" />
                    <path d="M-121 0H-46M46 0H121M-31 0L-48-9V9ZM31 0L48-9V9Z" stroke="#f7b682" strokeWidth="3" fill="none" />
                </g>
            </g>
        </>
    );
});
