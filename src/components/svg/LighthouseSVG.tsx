import { memo } from 'react';
import type { Horizon } from '../../config';
import '../../styles/lighthouse.css';

const light = {
    dawn:   { sky: '#697fc1', mist: '#ffb3ae', horizon: '#fff0be', water: '#476ca1', sun: '#fff5c2', y: 136 },
    day:    { sky: '#3b96d8', mist: '#94ddfa', horizon: '#e2faff', water: '#1673a6', sun: '#ffffed', y: 56 },
    sunset: { sky: '#4a458e', mist: '#ee8292', horizon: '#ffca78', water: '#383e7c', sun: '#ffeda5', y: 145 },
    night:  { sky: '#061434', mist: '#184479', horizon: '#53abc2', water: '#081735', sun: '#e1fbff', y: 50 },
};

// The lantern and the beam share one origin in the tower's coordinate system.
const Tower = memo(function Tower({ night }: { night: boolean }) {
    return (
        <g transform="translate(251 81)">
            <path fill="url(#porcelain)" d="M-17 16H17L29 135Q0 142-29 135Z" />
            <path fill="url(#vermilion)" d="M-18 26Q0 29 18 26L20 47Q0 51-20 47ZM-22 68Q0 73 22 68L24 90Q0 95-24 90ZM-26 111Q0 117 26 111L29 135Q0 142-29 135Z" />
            <path fill="#182d4d" opacity=".42" d="M-18 18H18L19 33Q3 23-18 25Z" />
            <path fill="#1a3452" d="M-32 131Q0 135 32 131L34 139H-34Z" />
            <g stroke="#26344d" strokeWidth="2" fill="#ffcd71">
                <path id="slit" d="M-10 0v-9a3 3 0 0 1 6 0V0Z" transform="translate(0 64)" />
                <use href="#slit" transform="translate(-1 43)" />
                <path fill="#17223d" d="M-7 135v-15a7 7 0 0 1 14 0v15Z" />
            </g>
            <path stroke="#512443" opacity=".29" strokeWidth="1.5" d="M-16 32h6m-7 4h4m20 7h8M-22 85h7m-5-4h4m28-6h9m-6 5h5M-24 122h8m-3-5h5m29 9h10" />
            <path stroke="#ffdb81" strokeWidth="2" d="M-3 120h6m-3-3v6" />
            <path fill="#0e213e" d="M-28 10H28V15L19 20H-19L-28 15Z" />
            <path fill="#9eb6d2" d="M-30 10H30V13H-30Z" />
            <path fill="url(#vermilion)" d="M-19-13Q-15-24 0-26Q14-24 19-13Z" />
            <path fill="#fff" d="M-20-13Q-10-31 5-26L14-20Q7-22 3-20L1-16Q-8-19-11-13Z" />
            <path stroke="#142643" strokeWidth="2" d="M0-34v8M-21-12H21" />
            <circle cy="-34" r="2" fill="#fcd791" />
            <path fill="#ffa537" stroke="#602e2d" strokeWidth="2" d="M-16-11H16V10H-16Z" />
            <circle r={night ? 54 : 32} fill="url(#lamp)" />
            {night && (
                <g className="beacon">
                    <path d="M0-3L-300-51V49L0 3Z" fill="url(#ray)" />
                    <path d="M0-2L-174-29V28L0 2Z" fill="url(#ray)" transform="scale(-1 1)" opacity=".35" />
                </g>
            )}
            <circle r="9" fill="#fff396" />
            <circle r="6" fill="#ffffef" />
            <path stroke="#142643" strokeWidth="2.2" d="M-16-12V10M16-12V10M-9-12V10M9-12V10" />
            <path stroke="#0d213e" strokeWidth="1.5" fill="none" d="M-26 10V1h10m32 0h10v9M-21 1v9m42-9v9M-28 6h12m32 0h12" />
            <path stroke="#fff" strokeWidth="2.4" strokeLinecap="round" d="M-29 10h12m28 0h17" />
        </g>
    );
});

export default memo(function LighthouseSVG({ horizon, label }: { horizon: Horizon; label: string }) {
    const night = horizon === 'night';
    const colors = light[horizon];
    const snow = night ? '#b9e7ff' : '#fcfdff';

    return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={label}>
            <defs>
                <linearGradient id="sky" x2="0" y2="1">
                    <stop stopColor={colors.sky} />
                    <stop offset=".68" stopColor={colors.mist} />
                    <stop offset="1" stopColor={colors.horizon} />
                </linearGradient>
                <linearGradient id="sea" x2="0" y2="1">
                    <stop stopColor={colors.horizon} />
                    <stop offset=".21" stopColor={colors.mist} />
                    <stop offset="1" stopColor={colors.water} />
                </linearGradient>
                <linearGradient id="ray">
                    <stop stopColor="#ffe89d" stopOpacity="0" />
                    <stop offset="1" stopColor="#fff2ad" stopOpacity=".73" />
                </linearGradient>
                <linearGradient id="porcelain">
                    <stop stopColor="#edcbb3" /><stop offset=".26" stopColor="#fffef0" />
                    <stop offset=".68" stopColor={snow} /><stop offset="1" stopColor="#5d7dab" />
                </linearGradient>
                <linearGradient id="vermilion">
                    <stop stopColor="#c33733" /><stop offset=".25" stopColor="#ff6246" />
                    <stop offset=".6" stopColor="#d72e36" /><stop offset="1" stopColor="#661d3b" />
                </linearGradient>
                <radialGradient id="halo">
                    <stop stopColor={colors.sun} stopOpacity=".65" />
                    <stop offset="1" stopColor={colors.sun} stopOpacity="0" />
                </radialGradient>
                <radialGradient id="lamp">
                    <stop stopColor="#fffb9b" /><stop offset=".35" stopColor="#ffba40" stopOpacity=".55" />
                    <stop offset="1" stopColor="#ffb334" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="ribbon" x2=".2" y2="1">
                    <stop stopColor="#7355ff" stopOpacity="0" />
                    <stop offset="1" stopColor="#50ffcc" stopOpacity=".65" />
                </linearGradient>
                <g id="spruce">
                    <path fill="#0d2e49" d="M0-60l-8 21 4-2-10 20 6-3L-20 0 0-4 20 0 9-24l5 3-10-20 4 2Z" />
                    <path fill={snow} d="M0-60l-8 21 7-5 6 2-5-6zm-4 24-10 15 12-6 9 3-8-9zm-5 18L-20 0-4-7 1-13 13-5 4-17 1-16-6-11Z" />
                </g>
            </defs>

            <path fill="url(#sky)" d="M0 0h400v185H0z" />
            {night ? (
                <>
                    <path fill="url(#ribbon)" d="M0 0H400V22C310 8 285 42 217 34S116 31 0 113Z" />
                    <path fill="url(#ribbon)" opacity=".6" d="M0 0H400V56C287 13 186 53 155 54Q43 54 0 116Z" />
                    <path fill="white" d="M25 41l1 4 4 1-4 1-1 4-1-4-4-1 4-1zm130-24 1 4 4 1-4 1-1 4-1-4-4-1 4-1zm170 57 1 4 4 1-4 1-1 4-1-4-4-1 4-1z" />
                    <path stroke="white" strokeWidth="1.6" strokeLinecap="round" d="M51 19h.5M116 32h.5M75 92h.5M133 69h.5M194 52h.5M208 25h.5M274 22h.5M316 39h.5M290 57h.5M376 108h.5M95 111h.5M15 82h.5M31 99h.5M147 99h.5M342 16h.5M176 122h.5" />
                </>
            ) : (
                <g fill="white" opacity=".53" className="clouds">
                    <path d="M-10 45q29-6 39 0 7-12 23-6 7 1 11 6l34 3H-10Zm144 38 28-3q16-20 38-1l31 4Zm176-9 16-3q9-12 25-5 17-21 47-2l27 10Z" />
                </g>
            )}
            <g transform={`translate(76 ${colors.y})`}>
                <circle r="60" fill="url(#halo)" />
                <circle r={night ? 15 : 21} fill={colors.sun} />
                {night && <path fill="#b0d9ed" opacity=".55" d="M-4-13A14 14 0 0 0 11 8 14 14 0 0 1-4-13" />}
            </g>

            {/* The gap between the ridges frames the rising and setting sun. */}
            <path fill="#4d6794" opacity=".76" d="M0 126l65 43 37-11 35-29 23 12 26-29 46 38 46-14 32 11 62-53 28 22v72H0Z" />
            <path fill={snow} opacity=".85" d="M0 126l49 33-25-9-9-10-3 5L0 142Zm102 32 35-29 23 12 26-29 40 34-40-21-4 13-5-5-15 19-20-9 1 6-10-7Zm200-6 70-58 28 22v16l-31-24-8 21-3-8-23 20 7-12Z" />
            <path fill="#16395c" d="M0 146l42 18 20 13 60-5 42-19 43 15 76-2 66-28 51 13v37H0Z" />
            <path fill="url(#sea)" d="M0 184h400v116H0z" />
            <path fill="#153357" opacity=".36" d="M0 190h400v110H0z" />
            <g className="ripples" strokeLinecap="round" fill="none">
                <path stroke={colors.sun} strokeWidth="2" opacity=".86" d="M60 187h31m-39 4h22m5 0h15m-31 6h24m-28 6h18m5 0h17m-35 5h23m-38 6h29m-15 8h36m-44 9h20m7 0h8m-45 8h24m7 7h21m-31 10h19m-41 6h34m-2 11h25m-52 14h17" />
                <path stroke="#b6e8fa" strokeWidth="1.5" opacity=".64" d="M-5 199h28m86-6h27m-32 12h49M12 211h32m74 10h68M6 228h39m61 12h38M21 246h18m76 7h58M-7 271h42m57 10h66m-57 12h31" />
            </g>

            {/* Headland, keeper's house and lantern */}
            <path fill="#102640" d="M116 251l20-25 35-3 23-20 60 6 60-10 86-14v115h-73l-59-25-64 1-29-20Z" />
            <path fill="#34577d" d="M116 251l24-28 34 1-12 18 3-13-21 5-9 13zm65 2 36-31 46-3-44 19-9 24-9-10zm102 17 20-31 51 5 10 37-32-13-13-14-11 11Z" />
            <path fill={snow} d="M117 240l17-17 38-6 22-14 46 4 65-8 95-14v62l-32-3-27 7-36-15-34-2-18-10-43 2-24 8-11-7-31 3Z" />
            <use href="#spruce" transform="translate(202 212) scale(.75)" />
            <use href="#spruce" transform="translate(180 220) scale(.51)" />
            <use href="#spruce" transform="translate(377 208) scale(1.6)" />
            <use href="#spruce" transform="translate(349 212) scale(1.12)" />
            <Tower night={night} />
            <path fill="#80323d" d="M288 195l15-18 41 15v26h-56Z" />
            <path fill="#cc4940" d="M288 195l15-18 16 18v22h-31Z" />
            <path fill="#243955" d="M292 172h6v16h-6zm10 4h34l15 20h-34Z" />
            <path fill={snow} d="M283 195l18-22h36l15 21-34-2-15-12-15 17Z" />
            <path fill="#ffdc80" d="M294 198h6v9h-6zm13 0h6v9h-6zm18 1h6v8h-6zm10 0h6v8h-6z" />
            <ellipse cx="318" cy="206" rx="42" ry="24" fill="url(#lamp)" opacity={night ? '.48' : '.12'} />
            <path fill={snow} d="M210 221q17-8 41-4t54-2q31-5 95 2v13l-44 5-43-12-47 2Z" />
            <use href="#spruce" transform="translate(380 241) scale(1.22)" />
            <path fill={snow} d="M400 260l-43-7-29-13-28-1 35 14 26 4 39 13Zm-273-8 37-4 16 8 10-1 20 11 41-3 30 14-26-4-18-4-26 4-27-13-29-5-42 1Z" />
            <path fill="#ffda96" opacity=".78" d="M241 217h19l-6 3 14 3h-16l-10-4z" />
            <path stroke="#97d4f2" strokeWidth="2" strokeLinecap="round" d="M110 259h43m12 5h15m5 14h43m-13 8h56m-38 6h76" />
            <path stroke="white" opacity=".73" strokeWidth="2" strokeLinecap="round" d="M12 127h.2m32-53h.2m7 89h.2m67-50h.2m19 63h.2m34-82h.2m47 11h.2m-13 55h.2m-12 73h.2m90-111h.2m42-6h.2m27 43h.2m39-99h.2m-76 181h.2m-84 41h.2M95 265h.2M25 234h.2" />
        </svg>
    );
});
