import { memo } from 'react';
import { pine, ridge, stars } from './landscape';

const lights = stars(44, 1720);
const far = ridge(527, 29, x => 117 - Math.abs(x) * .25 + 18 * Math.sin(x / 67), -670, 670);
const near = ridge(892, 36, x => 165 - Math.abs(x) * .22 + 14 * Math.cos(x / 42), -690, 690);
const fir = pine(756, 21);

function Glass() {
    return (
        <g className="pane-edges">
            <path d="M0-880H-864V640H0Z" fill="url(#pane-glass)" />
            <path d="M-2-880V650M-8-880V650" stroke="#a1e5ff" strokeWidth="2" opacity=".47" />
            <path d="M-1-880V650" stroke="#fff9ec" strokeWidth="2" opacity=".81" />
            <path d="M-8-309L-115 85-8-149ZM-8-77L-116 274-8-181ZM-8 83L-99 441-8 121Z" fill="#d5ebff" opacity=".095" />
        </g>
    );
}

export default memo(function PaneNight() {
    return (
        <>
            <defs>
                <linearGradient id="pane-dusk" gradientUnits="userSpaceOnUse" x2="0" y1="-425" y2="353">
                    <stop stopColor="#080e29" /><stop offset=".29" stopColor="#1a2d58" />
                    <stop offset=".54" stopColor="#52669d" /><stop offset=".69" stopColor="#c998ae" />
                    <stop offset=".76" stopColor="#ffdaa3" /><stop offset=".77" stopColor="#74669b" />
                    <stop offset="1" stopColor="#10152f" />
                </linearGradient>
                <radialGradient id="pane-fire">
                    <stop stopColor="#ffffe3" /><stop offset=".13" stopColor="#ffec87" stopOpacity=".93" />
                    <stop offset=".36" stopColor="#ffa646" stopOpacity=".64" /><stop offset="1" stopColor="#ff6932" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="pane-haze">
                    <stop stopColor="#fbe1ef" stopOpacity=".71" /><stop offset="1" stopColor="#76c3fa" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="pane-blush">
                    <stop stopColor="#f17b7c" stopOpacity=".78" /><stop offset="1" stopColor="#ea575c" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="pane-iris" x2="0" y2="1">
                    <stop stopColor="#713043" /><stop offset=".63" stopColor="#d97834" /><stop offset="1" stopColor="#ffe68a" />
                </linearGradient>
                <linearGradient id="pane-glass">
                    <stop stopColor="#577fe3" stopOpacity="0" /><stop offset=".92" stopColor="#80aefa" stopOpacity=".05" />
                    <stop offset=".99" stopColor="#bce6ff" stopOpacity=".22" /><stop offset="1" stopColor="#c3e7ff" stopOpacity=".41" />
                </linearGradient>
                <linearGradient id="pane-frame" x2=".64" y2="1">
                    <stop stopColor="#542740" /><stop offset=".41" stopColor="#ea9554" /><stop offset=".56" stopColor="#ffe699" />
                    <stop offset="1" stopColor="#884044" />
                </linearGradient>
                <linearGradient id="pane-shadow" gradientUnits="userSpaceOnUse" x2="0" y1="177" y2="412">
                    <stop stopColor="#0b112a" stopOpacity="0" /><stop offset="1" stopColor="#0b112a" />
                </linearGradient>
                <linearGradient id="pane-top" gradientUnits="userSpaceOnUse" x2="0" y1="-314" y2="-730">
                    <stop stopColor="#080e29" stopOpacity="0" /><stop offset="1" stopColor="#080e29" />
                </linearGradient>
                <path id="pane-star" d="M0-16Q2-2 13 0Q2 2 0 16Q-2 2-13 0Q-2-2 0-16" />
                <path id="pane-pine" d={fir} />
            </defs>
            <rect x="-2000" y="-2200" width="4000" height="4700" fill="url(#pane-dusk)" />
            <g className="pane-distance">
                <path d={lights} transform="translate(-800 -30)" stroke="#fff1dc" strokeLinecap="round" strokeWidth="1.8" opacity=".73" />
                <g fill="#fff5c6" className="forest-twinkle">
                    {[[-196,-179,.47],[-89,-119,.32],[-51,-222,.53],[174,-204,.44],[139,-115,.31],[53,-63,.28],[-149,-45,.27],[91,-259,.31]].map(([x,y,s]) =>
                        <use key={x} href="#pane-star" transform={`translate(${x} ${y}) scale(${s})`} />)}
                </g>
                <ellipse cy="71" rx="515" ry="195" fill="url(#pane-haze)" opacity=".65" />
                <path fill="#505586" d="M-700 222V-126L-338 9-205-75-69 38 62-19 96 4 180-49 334 24 700-142V222Z" />
                <path fill="#bfc8e4" d="M-320-2L-205-75-69 38 62-19 96 4 180-49 303 10 177-34 175-18 159-24 97 11 63-10 75 6 56-2-70 45-193-50-187-30-213-53-259-24-248-39Z" opacity=".68" />
                <path d={far} fill="#343f6d" />
                <ellipse cy="110" rx="430" ry="55" fill="url(#pane-haze)" />
                <path d={near} fill="#1d2951" />
                <path d="M-235 187Q-65 156 15 160Q138 161 230 177V475H-235Z" fill="url(#pane-dusk)" />
                <path d="M-282 112Q-128 150-60 183Q-43 188-99 190Q-152 191-89 204C-46 213 2 227-63 242Q-126 263-140 410H-555ZM491 81Q208 115 26 178Q11 183 85 186C165 189 34 202 36 215C41 223 180 232 106 262Q44 295 23 417H636Z" fill="#101b3a" />
                <path d="M-61 162Q-5 143 52 162Z" fill="#222344" />
                <path d="M-3 135H3L5 154H-5Z" fill="#f3c69b" />
                <path d="M-4 139H4V142H-4ZM-4 146H4V150H-4ZM-5 130Q0 121 5 130Z" fill="#962c43" />
                <path d="M-6 135H6M-4 130V135M4 130V135M0 128V123" stroke="#28203d" strokeWidth="1.5" />
                <g fill="#101b3a">
                    {[-259,-215,-184,-159,-127,111,134,154,209,244].map((x, i) =>
                        <use key={x} href="#pane-pine" transform={`translate(${x} ${182 - Math.abs(x) * .1}) scale(${.23 + (i % 3) * .08})`} />)}
                </g>
                <path className="forest-water" stroke="#fbe0bd" strokeWidth="2" d="M-15 166h29m-17 4h10m-22 7h26m-31 7h15m-7 6h33m-56 3h15m31 10h23m-47 8h26m-14 5h45m-31 6h13" />
                <g className="forest-fire">
                    <circle cy="132" r="99" fill="url(#pane-fire)" opacity=".67" />
                    <ellipse cy="132" rx="127" ry="8" fill="url(#pane-fire)" />
                    <use href="#pane-star" transform="translate(0 132) scale(.71)" fill="#fff7d3" />
                </g>
            </g>
            <g className="pane-frames">
                <path fill="#120f29" d="M-1790-1057H-65V-527Q-227-347-486-324L-559 120-590 751H-1790Z" />
                <g fill="none" stroke="url(#pane-frame)">
                    <path strokeWidth="9" d="M-545 265L-521-134Q-493-298-407-333Q-236-359-75-519" />
                    <path strokeWidth="3" d="M-578 285L-554-159Q-516-333-431-352Q-246-397-65-573" />
                    <path strokeWidth="4" d="M-532-140L-1550-390M-517-222L-1550-486M-483-282L-644-481" />
                </g>
                <g fill="url(#pane-frame)" stroke="#070f27" strokeWidth="2">
                    {[[-535,-124],[-514,-213],[-481,-284],[-420,-340]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="9" />)}
                </g>
                <g transform="translate(68 67)">
                    <path fill="#1b122e" d="M0-1380H1650V1150H0V430A430 430 0 0 0 0-430Z" />
                    <g fill="none">
                        <path d="M0-430A430 430 0 0 1 0 430" stroke="#231932" strokeWidth="34" />
                        <path d="M0-441A441 441 0 0 1 0 441" stroke="url(#pane-frame)" strokeWidth="4" />
                        <path d="M0-358A358 358 0 0 1 0 358" stroke="#251734" strokeWidth="13" />
                        <path d="M0-350A350 350 0 0 1 0 350" stroke="#ffc4a0" strokeWidth="2" opacity=".7" />
                    </g>
                    {Array.from({ length: 12 }, (_, i) => (
                        <g key={i} transform={`rotate(${7.5 + i * 15}) scale(1.7)`} stroke="#251535" strokeWidth="3">
                            <path fill={i % 2 ? '#5c89a2' : '#a6537c'} fillOpacity=".64" d="M-33-251Q-5-243 0-212Q5-243 33-251Q0-259-33-251Z" />
                            <path fill="#f9ba79" strokeWidth="2" d="M0-248L6-238 0-227-6-238Z" />
                        </g>
                    ))}
                </g>
            </g>
            <Glass />
            <g transform="scale(-1 1)"><Glass /></g>
            <rect x="-2000" y="-2200" width="4000" height="1886" fill="url(#pane-top)" />
        </>
    );
});
