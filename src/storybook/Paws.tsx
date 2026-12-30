// The sheet uses a 600 × 460 viewBox. Only the toes cross its inner border.
export default function Paws({ ginger = false }: { ginger?: boolean }) {
    const stripe = ginger ? '#8e392a' : '#383653';
    return (
        <g className={ginger ? 'answer-paws' : 'reading-paws'}>
            <defs>
                <linearGradient id="reader-coat" gradientUnits="userSpaceOnUse" x1="-72" y1="10" x2="-18" y2="203">
                    <stop stopColor={ginger ? '#ffc368' : '#ddd6d6'} />
                    <stop offset=".46" stopColor={ginger ? '#da7037' : '#83839e'} />
                    <stop offset=".82" stopColor={ginger ? '#823430' : '#414361'} />
                    <stop offset="1" stopColor="#221935" />
                </linearGradient>
                <linearGradient id="reader-fade" x2="0" y2="1">
                    <stop offset=".57" stopColor="white" />
                    <stop offset=".96" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <mask id="reader-edge" maskUnits="userSpaceOnUse" x="-248" y="-70" width="330" height="404">
                    <rect x="-248" y="-70" width="330" height="404" fill="url(#reader-fade)" />
                </mask>
                <radialGradient id="reader-cream" cx=".61" cy=".18" r=".83">
                    <stop stopColor="#fff9df" /><stop offset=".45" stopColor={ginger ? '#ffda97' : '#e8e1dc'} />
                    <stop offset=".85" stopColor={ginger ? '#d28447' : '#9d99ad'} />
                    <stop offset="1" stopColor={ginger ? '#ae5036' : '#615f80'} />
                </radialGradient>
                <radialGradient id="reader-shadow">
                    <stop stopColor="#461d22" stopOpacity=".63" /><stop offset="1" stopColor="#4a1a23" stopOpacity="0" />
                </radialGradient>
                <g id="reader-grip">
                    <ellipse cx="3" cy="13" rx="65" ry="53" fill="url(#reader-shadow)" />
                    <g mask="url(#reader-edge)">
                        <path fill="url(#reader-coat)" d="M-48-8Q-79 32-90 82L-93 71Q-107 142-231 326L-117 376Q-30 168-29 99L-24 109-22 74Q-10 46 1 20Z" />
                        <path fill={stripe} opacity=".58" d="M-85 57Q-55 49-34 85Q-54 72-90 81ZM-101 107Q-67 94-46 132Q-83 115-109 133ZM-4 67Q-23 83-29 107L-5 91Z" />
                        <path fill="#ffdda1" opacity=".6" d="M-47-9Q-80 30-90 82L-93 71-101 109Q-78 59-81 63Q-66 23-47-9" />
                    </g>
                    <path fill="url(#reader-cream)" d="M-56 9C-54-12-44-28-29-29Q-22-47-2-40C14-51 34-40 34-25Q57-17 47 7Q41 19 21 22Q11 25 0 45L-2 39-15 55-15 47Q-41 65-67 44L-61 43-67 33Z" />
                    <path fill="none" stroke={stripe} strokeWidth="2.4" strokeLinecap="round" opacity=".63" d="M-29-29Q-35-18-26-9M-2-40Q-11-34-9-22M34-25Q21-28 14-16M45 10Q27 16 17 10" />
                    <path fill="none" stroke="#fff3c8" strokeWidth="2.6" strokeLinecap="round" d="M-54 3Q-47-25-29-28Q-20-46-2-40Q23-52 34-24Q49-20 49-6" />
                </g>
            </defs>
            <use href="#reader-grip" transform={ginger ? 'translate(24 370) rotate(-7)' : 'translate(15 328) rotate(6)'} />
            <use href="#reader-grip" transform={ginger ? 'translate(589 320) scale(-1 1) rotate(8)' : 'translate(571 368) scale(-1 1) rotate(-9)'} />
        </g>
    );
}
