import { memo, useState, type CSSProperties } from 'react';
import BeamValley from './BeamValley';
import LanternRoom from './LanternRoom';
import OldBeacon from './OldBeacon';
import { randomSource } from './landscape';
import './study.css';
import './firstLight.css';

const random = randomSource(1173);
const motes = Array.from({ length: 40 }, () => ({
    x: Math.round(random() * 1120 - 546), y: Math.round(random() * 410 - 160),
    r: .83 + random() * 2.1, delay: -random() * 8 + 's',
}));

const Paint = memo(function Paint() {
    return (
        <defs>
            <radialGradient id="beam-glow">
                <stop stopColor="#ffffd4" /><stop offset=".14" stopColor="#fff48e" stopOpacity=".94" />
                <stop offset=".36" stopColor="#ffb537" stopOpacity=".67" />
                <stop offset=".62" stopColor="#ff7e25" stopOpacity=".32" /><stop offset="1" stopColor="#ff7016" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="beam-lens">
                <stop stopColor="#ffffe5" /><stop offset=".42" stopColor="#ffea82" />
                <stop offset=".83" stopColor="#f79926" /><stop offset="1" stopColor="#b84b24" />
            </radialGradient>
            <linearGradient id="beam-light">
                <stop stopColor="#ffffd6" /><stop offset=".18" stopColor="#ffe983" />
                <stop offset=".56" stopColor="#ffc244" stopOpacity=".91" /><stop offset="1" stopColor="#ff8e36" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="beam-hill" x2=".19" y2=".9">
                <stop stopColor="#406164" /><stop offset=".22" stopColor="#192c42" />
                <stop offset=".64" stopColor="#0c172b" /><stop offset="1" stopColor="#050b1c" />
            </linearGradient>
            <path id="beam-wing" d="M0 0Q-17-27-46-14Q-20-18 0 6Q16-16 45-11Q23-23 0 0" />
        </defs>
    );
});

const Outcrop = memo(function Outcrop() {
    return (
        <>
            <g fill="#10233b">
                {[-534,-413,-357,-285,-220,-169,170,214,278,342,475,573].map((x, i) => (
                    <use key={x} href="#beam-fir" transform={`translate(${x} ${438 + Math.abs(x) * .33}) scale(${.38 + (i * 7 % 5) * .13})`} />
                ))}
            </g>
            <path fill="url(#beam-hill)" d="M-2410 850Q-709 751-308 528Q-203 481-141 455Q-25 422 140 454L211 481Q384 531 583 745L2201 1310V2240H-2400Z" />
            <path d="M-491 615L-266 511-141 455-49 444 13 474-97 499-155 562-204 544-265 629-287 546ZM99 446L202 481 298 545 168 507 126 562 65 485Z" fill="#31465a" />
            <path d="M-50 460Q126 485 61 521C-38 581-267 568-151 715Q-179 639 6 592C228 542 171 480 47 458Z" fill="#52647a" />
            <path d="M-214 489L-205 461M-149 474L-146 437M-100 453L-106 421M100 455L106 425M175 477L180 448M223 504L234 473" stroke="#171832" strokeWidth="7" />
            <path d="M-205 466Q-175 466-146 442Q-124 449-106 426M106 429Q131 459 180 451Q194 476 233 478" stroke="#1c2238" strokeWidth="4" fill="none" />
            <OldBeacon restored />
            <ellipse cy="-6" rx="163" ry="146" fill="url(#beam-glow)" opacity=".63" />
            <ellipse cy="-6" rx="65" ry="79" fill="url(#beam-glow)" />
            <g fill="#091529">
                {[-392,-308,-263,-194,173,246,286,351].map((x, i) => (
                    <use key={x} href="#beam-fir" transform={`translate(${x} ${513 + Math.abs(x) * .37}) scale(${.34 + (i % 4) * .17})`} />
                ))}
            </g>
        </>
    );
});

// Nested wedges soften the edges without a full-screen blur filter.
const Ray = memo(function Ray() {
    return (
        <g className="beam-ray">
            <g fill="url(#beam-light)">
                {Array.from({ length: 13 }, (_, i) => {
                    const h = 219 - i * 15;
                    return <path key={h} opacity={.039 + i * .013} d={`M0-5L1200 ${-h}V${h}L0 5Z`} />;
                })}
                <path d="M0 0L1200-70V-47ZM0 0L1200 54V81ZM0 0L1200 152V160Z" opacity=".32" />
            </g>
            <ellipse cx="569" rx="801" ry="188" fill="url(#beam-glow)" opacity=".41" />
            <ellipse rx="258" ry="23" fill="url(#beam-glow)" />
            <path className="beam-spark" d="M-30 0Q-2-1 0-39Q2-1 89 0Q3 2 0 39Q-2 2-30 0" fill="#fffde6" />
        </g>
    );
});

const NearPines = memo(function NearPines({ width }: { width: number }) {
    return (
        <g fill="#061226">
            {[-1, 1].map(side => (
                <g key={side} transform={`translate(${width / 2 * side} ${side === 1 ? 28 : 0}) scale(${-side * Math.min(1, width / 1540)} 1)`}>
                    <path d="M-40 134Q49 214 168 284C380 427 550 458 826 461L1510 559V2470H-40Z" />
                    {[-3, 46, 89, 149, 211, 276, 337, 380, 429, 492].map((x, i) => (
                        <use key={x} href="#beam-fir" transform={`translate(${x} ${289 + x * .63}) scale(${1.08 + (i * side % 3) * .08 - i * .075})`} />
                    ))}
                </g>
            ))}
        </g>
    );
});

interface LightProps {
    step: number;
    hidden: boolean;
    aspect: number;
    onStep: (step: number) => void;
    labels: Record<'ignite' | 'followLight' | 'seeValley' | 'sweep', string>;
}

export default function FirstLight({ step, hidden, aspect, onStep, labels }: LightProps) {
    const [sweep, replay] = useState(0);
    const height = Math.max(948, 886 / aspect);
    const width = height * aspect;
    const outside = step >= 2;
    const wide = step === 3;
    const scale = wide ? Math.min(1.02, height / 1380) : Math.min(2.05, width / 607);
    const x = -width * (wide ? .262 : .178);
    const y = -height * (wide ? .125 : .032);
    const roomScale = Math.min(1.36, height / 948, width / 789);
    const style = {
        '--beam-anchor': `translate(${x}px, ${y}px)`,
        '--beam-zoom': `scale(${scale})`,
        '--beam-room': `translateY(${-height * .056}px) scale(${roomScale})`,
        '--beam-direction': wide ? '7deg' : '10deg',
    } as CSSProperties;
    const action = [labels.ignite, labels.followLight, labels.seeValley, labels.sweep][step];
    const size = outside ? (wide ? 141 : 168) * scale : 402 * roomScale;
    return (
        <div className="study first-light" data-page={step} data-alternate={sweep % 2 || undefined} style={style}>
            <svg aria-hidden="true" viewBox={`${-width / 2} ${-height * .39} ${width} ${height}`}>
                <Paint />
                <BeamValley width={width} sweep={sweep} />
                <g className="beam-outside">
                    <g className="beam-anchor">
                        <g className="beam-zoom">
                            <g transform="translate(0 5)"><Outcrop /></g>
                        </g>
                        <g transform={`scale(${width / 1260} 1)`}>
                            <Ray key={sweep} />
                        </g>
                    </g>
                    <g className="beam-birds" fill="#262339">
                        <g transform="translate(50 -94) scale(.49)"><use href="#beam-wing" /></g>
                        <g transform="translate(96 -73) scale(.32)"><use href="#beam-wing" /></g>
                        <g transform="translate(2 -52) scale(.26)"><use href="#beam-wing" /></g>
                    </g>
                    <NearPines width={width} />
                </g>
                <g className="beam-inside">
                    <g className="beam-room">
                        <LanternRoom />
                        {motes.map(({ x, y, r, delay }) => (
                            <g key={x + ':' + y} transform={`translate(${x} ${y})`}>
                                <circle r={r} fill="#ffecb2" className="study-steam" style={{ animationDelay: delay }} />
                            </g>
                        ))}
                    </g>
                </g>
            </svg>
            {!hidden && <button className="study-target" aria-label={action} title={action}
                style={{ left: 50 + (outside ? x / width * 100 : 0) + '%', top: (outside ? 39 + y / height * 100 : 33.4) + '%',
                    width: size / width * 100 + '%', height: size / height * 100 + '%' }}
                onClick={() => wide ? replay(n => n + 1) : onStep(step + 1)} />}
        </div>
    );
}
