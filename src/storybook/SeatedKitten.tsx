export function GreyFur() {
    return (
        <>
            <radialGradient id="glow-coat" cx=".68" cy=".09" r=".9">
                <stop stopColor="#9e98ae" /><stop offset=".35" stopColor="#615d80" /><stop offset=".74" stopColor="#373655" /><stop offset="1" stopColor="#211e3c" />
            </radialGradient>
            <radialGradient id="glow-face" cx=".84" cy=".25" r=".84">
                <stop stopColor="#ffd9aa" /><stop offset=".26" stopColor="#b5a4ad" /><stop offset=".63" stopColor="#746d88" /><stop offset="1" stopColor="#413a58" />
            </radialGradient>
            <radialGradient id="glow-cream" cx=".69" cy=".1" r=".97">
                <stop stopColor="#fff3cf" /><stop offset=".56" stopColor="#dbc3ba" /><stop offset="1" stopColor="#8c7f94" />
            </radialGradient>
            <linearGradient id="glow-rim" x2=".15" y2="1">
                <stop stopColor="#fff7bd" /><stop offset=".46" stopColor="#ffbb69" /><stop offset="1" stopColor="#a76156" stopOpacity=".15" />
            </linearGradient>
            <linearGradient id="glow-tail" x2=".16" y2="1">
                <stop stopColor="#8984a6" /><stop offset=".4" stopColor="#504d71" /><stop offset="1" stopColor="#241f3e" />
            </linearGradient>
        </>
    );
}

export function GingerFur() {
    return (
        <>
            <radialGradient id="glow-coat" cx=".69" cy=".07" r=".89">
                <stop stopColor="#ffce75" /><stop offset=".38" stopColor="#e17432" /><stop offset=".74" stopColor="#a53f2f" /><stop offset="1" stopColor="#571e30" />
            </radialGradient>
            <linearGradient id="glow-rim" x2=".26" y2="1">
                <stop stopColor="#fff9c5" /><stop offset=".54" stopColor="#ffc771" /><stop offset="1" stopColor="#ff853f" stopOpacity=".2" />
            </linearGradient>
            <linearGradient id="glow-tail" x2=".17" y2="1">
                <stop stopColor="#fb9b42" /><stop offset=".52" stopColor="#cf5829" /><stop offset="1" stopColor="#6d2130" />
            </linearGradient>
            <linearGradient id="glow-cream" x2=".21" y2="1">
                <stop stopColor="#ffefbf" /><stop offset="1" stopColor="#ef9e62" />
            </linearGradient>
            <linearGradient id="cups-scarf" x2="1" y2=".23">
                <stop stopColor="#72233f" /><stop offset=".61" stopColor="#ca3641" /><stop offset="1" stopColor="#ff7546" />
            </linearGradient>
        </>
    );
}

export default function SeatedKitten({ ginger = false, atHome = false }: { ginger?: boolean; atHome?: boolean }) {
    return (
        <g className={atHome ? 'home-kitten' : ginger ? 'cups-watch' : 'glow-watch'}>
            <ellipse cx="-28" cy="54" rx="154" ry="29" fill="#32172b" />
            <g transform="translate(-70 54)">
                <path fill="url(#glow-coat)" d="M-53-204Q-50-165-83-117L-77-120C-144-22-107 21-30 16Q51 34 92 2Q116-17 81-80L87-78Q58-124 61-149L70-140Q50-182 56-203Z" />
                <path fill={ginger ? '#802137' : '#242441'} opacity=".65" d="M-79-119Q-46-127-21-97Q-54-116-92-93ZM-97-78Q-58-99-30-63Q-64-80-107-54ZM68-117Q35-122 13-92Q41-106 77-96ZM84-77Q52-88 27-64Q66-78 96-53Z" />
                <path fill="url(#glow-rim)" d="M48-186L70-140 61-149Q58-125 87-78L81-80Q112-21 95-4Q101-37 72-82L78-78Q54-119 55-160ZM-49-187Q-56-153-83-117L-77-120Q-121-51-105-16Q-110-62-67-127L-73-124Z" />
                {ginger && (
                    <g>
                        <path fill="url(#cups-scarf)" stroke="#551e37" strokeWidth="2" d="M38-163Q48-114 87-80L58-62Q27-104 23-141Z" />
                        <path stroke="#f9bc79" strokeWidth="3" d="M56-72L80-87M51-80L74-94M60-65L65-56M68-70L74-61M75-76L82-66M83-80L88-72" />
                        <path fill="url(#cups-scarf)" stroke="#652138" strokeWidth="2" d="M-64-181Q-18-162 64-186Q70-173 63-166Q76-153 62-141Q6-124-64-142Q-71-152-66-160Q-72-166-64-181Z" />
                        <path fill="none" stroke="#fcba77" strokeWidth="2.6" d="M-67-153Q-5-132 68-154M-65-147Q0-126 65-148" />
                    </g>
                )}
                <g className="glow-ears">
                    <path fill="url(#glow-coat)" d="M-80-257Q-100-313-92-343Q-85-353-32-311Q-7-316 17-308L11-316 33-309Q75-344 95-342Q102-327 89-259Q101-239 94-221L104-223 92-207 100-208Q82-183 45-173Q12-154-41-172L-37-165Q-75-177-96-206L-87-203-103-224-91-222Q-94-239-80-257Z" />
                    <path fill={ginger ? '#a93727' : '#383353'} d="M-31-308L-16-311Q-3-282-9-258Q-14-291-31-308M-1-312L15-307Q22-283 11-257Q10-292-1-312M30-305L46-305Q48-275 27-260Q35-287 30-305" />
                    <path fill="url(#glow-rim)" d="M-93-227Q-94-240-80-257Q-103-322-92-343Q-86-354-32-311Q-7-316 17-308L11-316 33-309Q76-345 95-343Q103-330 89-259Q101-239 94-221L104-223 92-207 100-208Q82-183 45-173Q73-190 84-202L78-201 92-217 85-214Q94-236 82-257Q98-323 91-336Q78-337 34-304L18-310 24-302Q-8-314-32-305Q-83-342-89-340Q-95-327-76-255Q-87-244-93-227" />
                    <path fill="none" stroke="#ffe5b2" strokeOpacity=".72" strokeWidth="1.4" d="M85-208Q119-222 149-215M79-200Q123-205 144-191M-82-208Q-106-224-130-215M-80-200Q-106-206-137-192" />
                </g>
            </g>
            <g className="glow-tail">
                <path fill="url(#glow-tail)" d="M-144 27C-86 25 12 57 95-1C181-62 230 13 160 44Q20 105-113 66Q-165 46-144 27Z" />
                <path fill={ginger ? '#8e2b26' : '#302845'} d="M-32 31Q-7 47-14 77L8 76Q23 51-3 30ZM34 26Q68 38 63 72L88 68Q89 37 59 14ZM86 5Q126 15 126 56L147 50Q148 5 108-9Z" />
                <path fill="url(#glow-cream)" d="M127-18C197-44 223 14 162 43Q184 22 158 8L166 6Q153-12 127-18" />
                <path fill="url(#glow-rim)" d="M-67 31Q24 43 95-1Q169-48 190 0Q157-36 97 4Q23 51-67 31" />
            </g>
        </g>
    );
}
