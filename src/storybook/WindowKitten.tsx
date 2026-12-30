import { memo } from 'react';
import SeatedKitten, { GreyFur } from './SeatedKitten';

function Fur() {
    return (
        <defs>
            <GreyFur />
            <radialGradient id="glow-cushion" cx=".48" cy=".36" r=".67">
                <stop stopColor="#e98075" /><stop offset=".58" stopColor="#9d3c58" /><stop offset=".82" stopColor="#54203d" /><stop offset="1" stopColor="#261530" />
            </radialGradient>
            <g id="glow-toes">
                <path d="M-48-8Q-28-18-14-13Q-4-28 9-21Q24-25 30-11Q41-3 33 7Q28 17 12 16L-9 14Q-24 19-48 12L-42 9-54 4-43 2Z" fill="url(#glow-cream)" />
                <path d="M28-10Q16-8 16 7M8-20Q-4-15-3-5" stroke="#906370" strokeWidth="2.1" strokeLinecap="round" fill="none" />
                <path d="M-14-13Q-3-30 9-21Q26-25 30-11Q19-23 9-18Q-1-24-14-13" fill="#fff0c4" />
            </g>
        </defs>
    );
}

function Sleep() {
    return (
        <g className="glow-sleep">
            <ellipse cy="46" rx="192" ry="34" fill="#361534" opacity=".78" />
            <g className="glow-breath">
                <path d="M-184 18C-194-57-134-104-55-97L-68-103-40-98-45-103Q28-97 88-40L107 30Q42 71-48 62Q-117 83-184 18" fill="url(#glow-coat)" />
                <path d="M-182-10Q-154-102-55-97L-67-102-40-98-45-103Q-14-104 21-82L-44-94-39-89Q-144-107-182-10" fill="url(#glow-rim)" />
                <path d="M-111-87Q-84-79-84-43Q-93-66-130-76ZM-68-96Q-49-84-43-55Q-66-83-85-93ZM-145-61Q-122-64-109-35Q-125-47-161-43Z" fill="#38304e" opacity=".61" />
            </g>
            <use href="#glow-toes" transform="translate(128 24) rotate(-11) scale(.91)" />
            <g className="glow-head">
                <g transform="translate(62 -35) rotate(8)">
                    <path fill="url(#glow-face)" stroke="#493b53" strokeWidth="2" d="M-73-19Q-93-58-87-93Q-81-102-31-66Q-6-75 19-69Q46-97 63-95Q71-86 63-37Q80-21 78 7L85 4 79 19 86 18Q84 42 56 52Q19 80-33 64L-27 71Q-67 64-80 40L-89 41-78 26-89 28-76 12Q-80-6-73-19Z" />
                    <path fill="#9a5b6d" d="M-68-38Q-83-63-81-84Q-51-70-48-61ZM31-65Q46-84 59-85L55-44Z" />
                    <path fill="#efad98" d="M-79-81L-67-56-68-65-56-59-58-68-48-61Q-55-71-79-81M35-63Q46-71 58-84L55-66 51-72 48-60 43-66 39-59Z" />
                    <path fill="url(#glow-rim)" d="M-74-22Q-92-55-88-93Q-84-106-31-66Q0-76 19-69Q45-98 63-96Q73-93 63-37Q78-21 78 7Q75-14 57-34Q68-93 59-91Q47-90 22-64L11-64 15-60Q-3-69-33-62Q-81-98-84-90Q-87-53-74-22" />
                    <path fill="#473c5f" opacity=".69" d="M-27-64Q-10-67 4-37L3-65Q11-65 17-49L22-63 32-54 17-28Q8-47 10-26ZM-78-8Q-61-16-44-5L-74 7ZM-76 19Q-60 11-39 19L-66 30Z" />
                    <path fill="url(#glow-cream)" d="M-57 32Q-23 38-4 22Q12 12 22 19Q46 27 69 16L83 17Q76 37 55 46Q34 75-2 65Q-42 61-57 32" />
                    <g fill="none" stroke="#291d34" strokeWidth="4.4" strokeLinecap="round">
                        <path d="M-36 3Q-22 16-6 4" />
                        <path className="glow-lid" d="M35 3Q49 16 62 1" />
                    </g>
                    <g transform="translate(48 2)">
                        <g className="glow-eye">
                            <path d="M-15 2Q-5-22 15-10Q16 17-8 12Z" fill="#302035" />
                            <ellipse cx="1" ry="11" rx="10" fill="#d48c3b" />
                            <ellipse cx="2" cy="-1" ry="10" rx="7" fill="#21162e" />
                            <circle cx="5" cy="-5" r="10" fill="url(#glow-amber)" />
                            <use href="#glint" transform="translate(5 -5) scale(.25)" fill="#ffffe3" />
                            <circle cx="-4" cy="5" r="1.6" fill="#fffde5" />
                        </g>
                    </g>
                    <path fill="#ac5763" d="M10 23Q9 19 20 19Q32 18 29 22L20 30Z" />
                    <path stroke="#663849" strokeWidth="2.3" strokeLinecap="round" fill="none" d="M20 29V33Q9 43 2 36M20 33Q29 42 36 35" />
                    <path fill="none" stroke="#fff0cc" strokeWidth="1.25" opacity=".87" d="M-13 31Q-59 25-102 43M-11 36Q-55 37-88 56M51 29Q86 10 115 15M51 35Q91 23 112 28" />
                </g>
            </g>
            <path fill="url(#glow-face)" d="M-31 27Q-4 45 60 35L99 50Q57 75-23 55Z" />
            <use href="#glow-toes" transform="translate(98 46) rotate(-5)" />
            <path fill="url(#glow-tail)" d="M-170-22Q-193 4-141 12Q-102 14-52 11C18 9 47 59-23 69Q-139 83-177 46Q-214 12-170-22Z" />
            <path fill="#2b2949" d="M-146 12Q-169 23-151 60L-128 66Q-146 31-120 14ZM-95 14Q-116 36-93 71L-69 71Q-92 37-69 12Z" />
            <path fill="url(#glow-cream)" d="M-45 11Q4 9 16 38Q24 63-26 69Q-46 66-48 45L-38 50Q-47 26-37 29Z" />
            <g transform="translate(112 29)" className="glow-contact">
                <ellipse rx="91" ry="62" fill="url(#glow-amber)" />
                <use href="#glint" fill="#fffac9" transform="scale(.68)" />
            </g>
        </g>
    );
}

export default memo(function WindowKitten() {
    return (
        <g transform="translate(800 484)">
            <Fur />
            <ellipse cy="107" rx="278" ry="46" fill="#180e2c" opacity=".75" />
            <path d="M-220 40Q-173 6 0 12Q152 8 218 41L236 33Q253 30 240 60Q265 89 233 106L231 125Q230 137 207 124Q147 139-3 139Q-148 139-208 123Q-243 144-235 103Q-257 74-235 57Q-250 28-220 40Z" fill="url(#glow-cushion)" stroke="#390f2c" strokeWidth="3" />
            <path d="M-244 78C-196 132 186 132 245 78" stroke="#e6a265" fill="none" strokeWidth="3" />
            <Sleep />
            <SeatedKitten />
        </g>
    );
});
