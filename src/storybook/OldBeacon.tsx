import { memo } from 'react';
import { randomSource } from './landscape';
import TravelLamp from './TravelLamp';

const random = randomSource(417);
const joints: string[] = [];
const patches: string[] = [];
for (let y = 64; y < 455; y += 14) {
    joints.push(`M-102 ${y}q102 -12 204 0`);
    for (let x = -116 + Math.round(random() * 29); x < 100;) {
        const w = Math.round(22 + random() * 17);
        const v = y - 6 + Math.round(.00058 * x * x);
        joints.push(`M${x} ${v}l${Math.floor(random() * 3) - 1} 14`);
        if (random() < .23) patches.push(`M${x} ${v}l${w} ${Math.round(.00116 * x * w)}v14l-${w} ${-Math.round(.00116 * x * w)}Z`);
        x += w;
    }
}

function Ivy({ length, scale }: { length: number; scale: number }) {
    return (
        <g transform={`scale(${scale} ${Math.abs(scale)})`}>
            {Array.from({ length }, (_, i) => {
                const x = Math.sin(i * .44) * 7;
                const sign = i % 2 ? -1 : 1;
                return (
                    <g key={i} transform={`translate(${x} ${i * 7})`}>
                        <path stroke="#31524c" strokeWidth="1.7" d={`M0 0l${Math.sin(i * .44 + .44) * 7 - x} 8`} />
                        <use href="#tower-ivy" transform={`scale(${sign} 1) rotate(${(i * 23) % 58 - 16})`} opacity={.75 + .25 * Math.cos(i * 3)} />
                    </g>
                );
            })}
        </g>
    );
}

function Paint() {
    return (
        <defs>
            <linearGradient id="tower-stone">
                <stop stopColor="#d3f5ef" /><stop offset=".08" stopColor="#91bec9" />
                <stop offset=".37" stopColor="#627f9c" /><stop offset=".75" stopColor="#304060" />
                <stop offset=".94" stopColor="#203153" /><stop offset="1" stopColor="#46617c" />
            </linearGradient>
            <linearGradient id="tower-bands">
                <stop stopColor="#ea9891" /><stop offset=".12" stopColor="#be6460" />
                <stop offset=".38" stopColor="#884052" /><stop offset=".78" stopColor="#40233d" />
                <stop offset="1" stopColor="#582e46" />
            </linearGradient>
            <linearGradient id="tower-copper">
                <stop stopColor="#f0cbaa" /><stop offset=".1" stopColor="#a7745c" />
                <stop offset=".38" stopColor="#534252" /><stop offset=".69" stopColor="#272239" />
                <stop offset="1" stopColor="#947162" />
            </linearGradient>
            <linearGradient id="tower-glass" x2=".34" y2="1">
                <stop stopColor="#101835" /><stop offset=".55" stopColor="#365778" /><stop offset="1" stopColor="#132042" />
            </linearGradient>
            <linearGradient id="tower-wood" x2=".9" y2=".45">
                <stop stopColor="#141426" /><stop offset=".48" stopColor="#553041" /><stop offset="1" stopColor="#27192b" />
            </linearGradient>
            <linearGradient id="tower-leaf" x2=".16" y2="1">
                <stop stopColor="#9dba88" /><stop offset=".33" stopColor="#3e836a" /><stop offset="1" stopColor="#12323c" />
            </linearGradient>
            <g id="tower-ivy">
                <path fill="url(#tower-leaf)" stroke="#16333b" strokeWidth=".6" d="M0 0Q7-6 14-4L11 0Q16 0 20 6L15 7 18 15Q11 11 8 12L5 16Q-1 10 1 7L-4 9Q-4 3 0 0" />
                <path fill="none" stroke="#b0d99c" opacity=".39" strokeWidth=".7" d="M0 0L13 10M5 4L11 3M5 4V9" />
            </g>
            <path id="tower-wall" d="M-57 49H57L98 453Q0 472-98 453Z" />
            <clipPath id="tower-masonry"><use href="#tower-wall" /></clipPath>
            <g id="tower-slit">
                <path d="M-12 0V-29a12 12 0 0 1 24 0V0Z" fill="#18243a" stroke="#31344c" strokeWidth="3" />
                <path d="M-8-3V-29a8 8 0 0 1 16 0V-3Z" fill="url(#tower-glass)" />
                <path d="M-9-24H9M0-37V-3" stroke="#111932" strokeWidth="2" />
                <path fill="#8597a4" d="M-16-2H16L14 3H-18Z" />
                <path d="M-13-10V-30Q-10-44 2-42" stroke="#b6d0cb" strokeWidth="2.1" fill="none" />
            </g>
            <path id="tower-arch" d="M-32 456V402A32 32 0 0 1 32 402V456Z" />
            <clipPath id="tower-entrance"><use href="#tower-arch" /></clipPath>
        </defs>
    );
}

function LanternRoom({ restored }: { restored: boolean }) {
    return (
        <>
            <path d="M-59-41H59V35H-59Z" fill="url(#tower-glass)" stroke="#101731" strokeWidth="5" />
            <path d="M-55-34L-38-38H38L55-34V28L35 22H-36L-55 27Z" fill="#0c1527" opacity=".62" />
            <g stroke="#12192b" strokeWidth="2">
                <path d="M-12 32L-8 14H8L12 32Z" fill="url(#tower-copper)" />
                <circle cy="-5" r="24" fill="url(#tower-copper)" />
                <circle cy="-5" r="20" fill="#25374e" />
                {[16, 12, 8].map(r => <circle key={r} cy="-5" r={r} stroke="#668198" strokeWidth=".8" fill="none" />)}
                <circle cy="-5" r="5.5" fill="#0b1123" />
            </g>
            <path fill="#8ad2e4" opacity=".21" d="M-54-36H-39L-55 6ZM-30-36H-3L-32 19ZM14-37H21L-12 27H-19ZM45-36H55L37 28H33Z" />
            {!restored && <g fill="#b9bdac" opacity=".32">
                <path d="M-55-35H55V-18L44-27 28-16 11-19 8-27-16-20-21-27-40-14-56-23ZM-56 28V2L-43 8-32-2-21 10-6 14 16 11 23 4 37 7 55-8V29Z" />
                <path d="M-24-8l6-6 7 4-6 5ZM18-14l7 3-4 6ZM-34 1h10v2h-10Z" />
            </g>}
            {restored
                ? <rect x="-57" y="-38" width="114" height="70" fill="url(#beam-lens)" />
                : <path stroke="#b0cfe2" strokeWidth=".76" fill="none" opacity=".81" d="M28-37L13-22 17-13 9 6 16 10 14 26M17-13L32-19M9 6L-3 12-7 25M-33-7L-44-14-49-10-57-20" />}
            <path fill="#10182e" d="M-61-42H-55V32H-61ZM-36-42H-30V31H-36ZM30-42H36V31H30ZM55-42H61V32H55Z" />
            <path stroke="#93c0d1" strokeWidth="1.6" d="M-61-38V28M-36-39V25M30-38V27M55-35V30" />
            <path fill="url(#tower-bands)" stroke="#16233d" strokeWidth="2.5" d="M-70-42Q-60-79 0-90Q55-82 70-42Q0-51-70-42Z" />
            <g stroke="#461d33" strokeWidth="2" fill="none">
                <path d="M-48-45Q-40-78 0-89Q41-75 48-45M-17-48Q-13-79 0-89Q13-70 17-48" />
                <path stroke="#b5d8d3" d="M-69-43Q-58-81 0-89M-50-45Q-42-72-13-83" />
            </g>
            <path d="M-73-43Q0-54 73-43V-36Q0-45-73-36Z" fill="url(#tower-copper)" stroke="#15233b" strokeWidth="2" />
            <path d="M-9-88L-6-98H6L9-88Z" fill="url(#tower-copper)" />
            <path d="M0-97V-119M-22-109H20" stroke="#13253c" strokeWidth="3" />
            <path d="M-28-109L-15-115-18-109-15-103ZM13-109L26-115 23-109 26-103Z" fill="#af8462" />
            <circle cy="-120" r="4" fill="#eac48d" />
            <path d="M-95 36Q0 21 95 36L92 50 58 68Q0 59-58 68L-92 50Z" fill="#121d36" />
            <path d="M-95 36Q0 21 95 36V44Q0 29-95 44Z" fill="url(#tower-stone)" />
            <path d="M-93 49Q0 35 93 49M-67 61Q0 52 67 61" stroke="#5a7382" strokeWidth="2" fill="none" />
            <g fill="none" stroke="#111d34" strokeWidth="3" strokeLinecap="round">
                {[-90, -70, -50, -30, -10, 10, 30, 50, 70, 90].map(x => (
                    <path key={x} d={`M${x} ${29 + x * x * .0008}l${x === 70 ? 6 : 0} -29`} />
                ))}
                <path d="M-90 6Q-17-5 50 1L56 6M77 6L90 6M-90 21Q-10 10 51 16M73 20L90 21" />
                <path stroke="#a4c6cf" strokeWidth="1" d="M-90 4Q-17-7 50-1M-93 34Q-14 23 49 29" />
            </g>
            <g transform="translate(77 32)"><Ivy length={13} scale={.76} /></g>
            <g transform="translate(57 33)"><Ivy length={8} scale={-.84} /></g>
            <g transform="translate(-71 38)"><Ivy length={7} scale={.65} /></g>
        </>
    );
}

function Door({ restored }: { restored: boolean }) {
    return (
        <>
            <use href="#tower-arch" fill="#0a1020" stroke="#192139" strokeWidth="21" />
            <use href="#tower-arch" fill="none" stroke="url(#tower-stone)" strokeWidth="14" strokeDasharray="16 1.5" />
            <path d="M-7 358H7L5 375H-5Z" fill="#a6ad9f" stroke="#43445a" />
            <g clipPath="url(#tower-entrance)">
                <path fill="#4f4146" d="M-32 415L32 398V456H-32Z" />
                <path fill="#926c54" d="M-32 421L32 402V408L-32 425ZM-32 432L32 420V427L-32 436ZM-32 444L32 438V445L-32 449Z" />
                <path fill="none" stroke="#efb065" strokeWidth="1.2" d="M-32 425L32 408M-32 436L32 427M-32 449L32 445" />
                <path fill="#1a1c30" d="M-30 407L-18 401V454H-30Z" />
                <path fill="#ffc981" d="M-7 381Q5 375 8 386V399H-7Z" opacity=".53" />
                <path stroke="#181629" strokeWidth="1.7" d="M0 379V401M-8 389H9" />
                {!restored && <ellipse cx="22" cy="450" rx="52" ry="57" fill="url(#lantern-aura)" opacity=".62" />}
                <g className="tower-door">
                    <use href="#tower-arch" fill="url(#tower-wood)" stroke="#1a182c" strokeWidth="4" />
                    <path stroke="#130f24" strokeWidth="1.6" d="M-21 374V456M-11 370V456M0 369V456M11 370V456M21 374V456" />
                    <path stroke="#d99352" opacity=".48" strokeWidth=".8" d="M-20 374V456M-10 370V456M1 369V456M12 370V456M22 374V456" />
                    <path d="M-32 398H-9L-4 401-9 404H-32ZM-32 440H-9L-4 443-9 446H-32Z" fill="#181b29" stroke="#84645e" />
                    <circle cy="388" r="8" fill="#17172a" stroke="#c38c59" strokeWidth="1.4" />
                    <path fill="#efb96d" d="M0 381L2 386 6 388 2 390 0 395-2 390-6 388-2 386Z" />
                    <circle cx="21" cy="426" r="4.5" fill="none" stroke="#e5af6e" strokeWidth="1.5" />
                    <circle cx="21" cy="421" r="2.1" fill="#ffe19c" />
                </g>
            </g>
            <path d="M-43 456H43L46 466H-46Z" fill="#374258" stroke="#171a2b" strokeWidth="2" />
            <path d="M-43 456H43L46 459H-46Z" fill="#c1ad94" />
            <g transform="translate(-49 355)"><Ivy length={17} scale={-.88} /></g>
            <g transform="translate(50 336)"><Ivy length={12} scale={.95} /></g>
            {!restored && <g className="tower-lamp">
                <ellipse cx="48" cy="426" rx="118" ry="146" fill="url(#lantern-aura)" opacity=".71" />
                <g transform="translate(54 465) scale(.142) translate(-525 -508)"><TravelLamp /></g>
            </g>}
        </>
    );
}

export default memo(function OldBeacon({ restored = false }: { restored?: boolean }) {
    return (
        <>
            <Paint />
            <use href="#tower-wall" fill="url(#tower-stone)" stroke="#1d2a44" strokeWidth="3" />
            <g clipPath="url(#tower-masonry)">
                <path d="M-85 84Q0 72 85 84V149Q0 138-85 149ZM-90 222Q0 210 90 222V289Q0 278-90 289ZM-103 363Q0 351 103 363V464H-103Z" fill="url(#tower-bands)" />
                <path d={patches.join('')} fill="#11213e" opacity=".26" />
                <path d={joints.join('')} stroke="#131f38" fill="none" opacity=".36" />
                <path d="M17 72L29 97 20 119 39 145 32 155 37 182M20 119L10 123 3 135M-71 246L-48 272-55 284-35 315-36 332" stroke="#182138" strokeWidth="2.5" opacity=".75" fill="none" />
                <path d="M-70 62L61 50 74 128Q15 73-70 78Z" fill="#111b35" opacity=".58" />
            </g>
            <path d="M-101 440Q0 454 101 440L104 460Q0 473-104 460Z" fill="url(#tower-stone)" stroke="#20213c" strokeWidth="3" />
            <use href="#tower-slit" transform="translate(-23 201) rotate(3)" />
            <use href="#tower-slit" transform="translate(-30 344) rotate(3)" />
            <g transform="translate(50 68)"><Ivy length={29} scale={.94} /></g>
            <g transform="translate(-58 220)"><Ivy length={24} scale={-1.05} /></g>
            <g transform="translate(64 238)"><Ivy length={23} scale={1.2} /></g>
            <LanternRoom restored={restored} />
            <Door restored={restored} />
        </>
    );
});
