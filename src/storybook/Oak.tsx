import { Fragment, memo, useState, type CSSProperties } from 'react';
import { randomSource } from './landscape';
import MoonlitGlade from './MoonlitGlade';
import OldOak, { HollowRim } from './OldOak';
import { Interior } from './Atelier';
import OakFloor from './OakFloor';
import { FoldedNote, StoryNote } from './StoryNote';
import './study.css';
import './oak.css';

const random = randomSource(526);
const lights = Array.from({ length: 52 }, () => ({
    x: Math.round(73 + random() * 1455), y: Math.round(284 + random() * 405),
    size: .39 + random() * .93, delay: -random() * 11 + 's', duration: 4 + random() * 7 + 's',
}));
const gust = 'M864 406C762 408 653 258 568 346C505 409 613 431 607 368C602 304 476 312 456 236';

const Clearing = memo(function Clearing({ viewBox }: { viewBox: string }) {
    return (
        <svg viewBox={viewBox} aria-hidden="true">
            <MoonlitGlade />
            <OldOak />
            <OakFloor />
            <g fill="#ffffa3">
                {lights.map(({ x, y, size, delay, duration }, i) => (
                    <g key={i} transform={`translate(${x} ${y}) scale(${size})`}>
                        <g className="oak-fly" style={{ animationDelay: delay, animationDuration: duration }}>
                            <circle r="18" fill="url(#oak-gold)" opacity=".63" />
                            <circle r="2.12" />
                        </g>
                    </g>
                ))}
            </g>
        </svg>
    );
});

function Wind() {
    return (
        <g>
            <path d={gust} className="oak-trail" pathLength="1" fill="none" stroke="#ffe296" strokeWidth="2" />
            <path d={gust} className="oak-trail" pathLength="1" fill="none" stroke="#ffbd66" strokeWidth="7" opacity=".21" />
            <path d={gust} fill="none" stroke="#ffef9c" strokeWidth="3" strokeLinecap="round" strokeDasharray=".1 16" className="oak-sparks" />
            {[[811, 388], [709, 326], [556, 352], [583, 402], [476, 279]].map(([x, y], i) => (
                <g key={x} transform={`translate(${x} ${y})`}>
                    <g className="oak-spark" style={{ animationDelay: 1.3 + .44 * i + 's' }}>
                        <circle r="42" fill="url(#oak-gold)" />
                        <use href="#oak-star" fill="#fff9ae" />
                    </g>
                </g>
            ))}
        </g>
    );
}

interface OakProps {
    aspect: number;
    step: number;
    hidden: boolean;
    onStep: (step: number) => void;
    labels: Record<'readNote' | 'placeNote' | 'sendNote' | 'replayWind' | 'question', string>;
}

export default function Oak({ aspect, step, hidden, labels, onStep }: OakProps) {
    const [flight, setFlight] = useState(0);
    const width = Math.max(990, Math.min(2350, aspect * 900));
    const height = width / aspect;
    const top = 360 - height * .4;
    const viewBox = `${800 - width / 2} ${top} ${width} ${height}`;
    const indoors = step < 2;
    const zoom = indoors ? Math.min(step ? 1.62 : 1.18, width / 730) : step === 2 ? Math.max(2.36, width / 665) : 1;
    const focusY = indoors ? (step ? 518 : 430) : 376;
    const camera = {
        '--magnification': zoom,
        '--across': (indoors || zoom === 1 ? 0 : -60 / width * zoom * 100) + '%',
        '--offset': (zoom === 1 ? 0 : (top + height / 2 - focusY) / height * zoom * 100 - (indoors ? 7 : 10)) + '%',
    } as CSSProperties;
    const target = (x: number, y: number, w: number, h: number): CSSProperties => ({
        left: (50 + (x - 800) / width * 100) + '%', top: (y - top) / height * 100 + '%',
        width: w / width * 100 + '%', height: h / height * 100 + '%',
    });
    const action = [labels.readNote, labels.placeNote, labels.sendNote, labels.replayWind][step];
    const advance = () => step === 3 ? setFlight(i => i + 1) : onStep(step + 1);
    return (
        <div className="study oak" data-page={step} style={camera}>
            <div className="study-camera" key={indoors ? 'desk' : 'tree'}>
                {indoors ? <Interior viewBox={viewBox} book /> : (
                    <Fragment key={flight}>
                        <Clearing viewBox={viewBox} />
                        <svg viewBox={viewBox} aria-hidden="true">
                            <defs>
                                <clipPath id="above-rim">
                                    <path d="M-500-1400H2100V2300H958V432H921Q854 456 801 434H774V2300H-500Z" />
                                </clipPath>
                            </defs>
                            {step === 3 && <Wind />}
                            <ellipse className="oak-shadow" cx="858" cy="437" rx="62" ry="9" fill="#552124" />
                            <g clipPath="url(#above-rim)">
                                <g transform="translate(860 410)">
                                    <g className="oak-envelope"><FoldedNote /></g>
                                </g>
                            </g>
                            <HollowRim />
                            {step === 3 && (
                                <rect className="oak-dawn" x="-500" y="-1400" width="2600" height="3700" fill="#ffbd77" />
                            )}
                        </svg>
                    </Fragment>
                )}
                {!hidden && step !== 1 && (
                    <button className="study-target" style={step === 0 ? target(800, 546, 445, 158) : target(860, 377, 173, 173)}
                        aria-label={action} title={action} onClick={advance} />
                )}
            </div>
            {step === 1 && (
                <StoryNote question={labels.question} action={action} hidden={hidden} onClick={advance} />
            )}
        </div>
    );
}
