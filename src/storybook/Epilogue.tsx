import { memo, useState, type CSSProperties } from 'react';
import { translations, type Lang } from '../translations/translations';
import { BookOpen, ChevronLeft, RotateCcw, Sparkles } from 'lucide-react';
import Sky from './Sky';
import { ForestPaint, DistantForest, Lake, Homes, Frame } from './Valley';
import BeaconHill from './BeaconHill';
import LighthouseWindow from './LighthouseWindow';
import TeaSill from './TeaSill';
import { stars } from './landscape';
import './study.css';
import './epilogue.css';

const stardust = stars(623, 2700, true);

interface EpilogueProps {
    step: number;
    hidden: boolean;
    aspect: number;
    onStep: (step: number) => void;
    lang: Lang;
    onRead: () => void;
    onReplay: () => void;
    closing: string;
    labels: Record<'fromHill' | 'onSill' | 'unfold' | 'light' | 'shineAgain' | 'lit' | 'previous' | 'replay', string>;
}

export const Valley = memo(function Valley({ width, height, distance }: { width: number; height: number; distance: number }) {
    return (
        <>
            <defs>
                <radialGradient id="ending-glow">
                    <stop stopColor="#ffffdb" /><stop offset=".1" stopColor="#fff3a0" stopOpacity=".97" />
                    <stop offset=".28" stopColor="#ffbe42" stopOpacity=".78" /><stop offset=".61" stopColor="#ff8932" stopOpacity=".33" />
                    <stop offset="1" stopColor="#ff7637" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="ending-shade" gradientUnits="userSpaceOnUse" x2="0" y1="165" y2="834">
                    <stop stopColor="#130b38" stopOpacity=".04" /><stop offset=".32" stopColor="#160d40" stopOpacity=".44" />
                    <stop offset="1" stopColor="#020b24" stopOpacity=".79" />
                </linearGradient>
                <linearGradient id="ending-ray">
                    <stop stopColor="#fffdd4" /><stop offset=".28" stopColor="#ffdf82" stopOpacity=".9" />
                    <stop offset=".69" stopColor="#ffbf5e" stopOpacity=".47" /><stop offset="1" stopColor="#ff993d" stopOpacity="0" />
                </linearGradient>
            </defs>
            <Sky height={Math.min(1460, Math.max(1110, height * .73))} moonX={800 - distance * .54} />
            <g transform="translate(146 -180) rotate(8 800 215)">
                <ellipse cx="712" cy="170" rx="622" ry="111" transform="rotate(-26 712 170)" fill="url(#stardust)" opacity=".72" />
                <path d={stardust} stroke="#fff2cd" strokeWidth="1.45" strokeLinecap="round" opacity=".6" />
            </g>
            <ForestPaint />
            <DistantForest />
            <Lake />
            <rect x="-515" y="-1500" width="2630" height="3600" fill="url(#ending-shade)" />
            <BeaconHill />
            <g className="ending-village"><Homes opening distance={distance} height={height} /></g>
            <Frame width={width} height={height} />
        </>
    );
});

export function Signal({ distance, pass }: { distance: number; pass: number }) {
    // Follow the round window on the distant bank, as in the opening panorama.
    const dx = distance - 38 * .51;
    const windowY = 541 - 63 - 33 * .51;
    const reach = Math.hypot(dx, windowY - 187) * 1.36;
    const angle = Math.atan2(windowY - 187, dx);
    return (
        <>
            <g transform="translate(800 187)">
                <g key={pass} className="ending-beam" style={{ '--angle': angle + 'rad' } as CSSProperties}>
                    <g transform={`scale(${reach / 800})`} fill="url(#ending-ray)">
                        <path d="M0-9L800-171V172L0 9Z" opacity=".19" />
                        <path d="M0-7L800-103V96L0 7Z" opacity=".58" />
                        <path d="M0-4L800-69V-38L0 2ZM0 3L800 23V41Z" opacity=".65" />
                    </g>
                </g>
                <g className="ending-fire">
                    <circle r="172" fill="url(#ending-glow)" opacity=".76" />
                    <ellipse rx="291" ry="19" fill="url(#ending-glow)" />
                    <circle r="65" fill="url(#ending-glow)" />
                    <use href="#gleam" transform="scale(3.4 4)" fill="#fffde2" />
                    <circle r="10" fill="#fffef5" />
                </g>
            </g>
            <g transform={`translate(${800 + dx} ${windowY})`}>
                <g key={pass} className="ending-answer">
                    <circle r="83" fill="url(#ending-glow)" opacity=".68" />
                    <use href="#gleam" transform="scale(1.7)" fill="#fffbd3" />
                </g>
            </g>
        </>
    );
}

function CupEmblem() {
    return (
        <svg className="ending-emblem" aria-hidden="true" viewBox="-168 -57 336 80">
            <defs>
                <linearGradient id="ending-blue"><stop stopColor="#8abed2" /><stop offset="1" stopColor="#163358" /></linearGradient>
                <linearGradient id="ending-pink"><stop stopColor="#f89281" /><stop offset="1" stopColor="#842744" /></linearGradient>
            </defs>
            {[-1, 1].map(side => (
                <g key={side} transform={`scale(${side} 1) translate(38 0)`}>
                    <path fill="none" d="M55-8H128M59-3H91" stroke="#efbd76" opacity=".68" />
                    <use href="#gleam" transform="translate(55 -8) scale(.66)" fill="#ffd181" />
                    <path d="M13-7C45-14 42-42 23-28" fill="none" stroke="#f8c075" strokeWidth="3.5" />
                    <ellipse cy="3" rx="34" ry="5" fill="#a76247" stroke="#ffd490" strokeWidth="1.6" />
                    <path d="M-26-31Q-24-10-12-4L-11 1Q0 5 11 1L12-4Q25-8 26-31Z"
                        fill={side < 0 ? 'url(#ending-blue)' : 'url(#ending-pink)'} stroke="#ffc67f" strokeWidth="2" />
                    <ellipse cy="-31" rx="26" ry="5" fill={side < 0 ? '#35172a' : '#ffe1ad'} stroke="#ffe09b" strokeWidth="1.8" />
                    <path d="M-24-25Q0-17 24-25" fill="none" stroke="#ffdb89" strokeWidth="1.5" />
                    <path fill="#ffe6a1" d={side < 0 ? 'M0-20L2-16H7L3-12 4-7 0-10-4-7-3-12-7-16H-2Z' : 'M2-20A7 7 0 1 0 7-9Q-4-9 2-20'} />
                </g>
            ))}
            <g className="ending-spark" transform="translate(66 -39)">
                <circle r="37" fill="url(#ending-glow)" />
                <use href="#gleam" transform="scale(1.5)" fill="#fffde4" />
            </g>
        </svg>
    );
}

const Sill = memo(function Sill() {
    return (
        <>
            <LighthouseWindow />
            <TeaSill />
        </>
    );
});

export default function Epilogue({ aspect, step, labels, hidden, closing, onStep, onReplay, onRead, lang }: EpilogueProps) {
    const [pass, setPass] = useState(0);
    const last = step === 3;
    const height = Math.max(aspect > 2 ? 1190 : 1060, 1120 / aspect);
    const width = Math.min(height * aspect, 2390);
    const viewHeight = width / aspect;
    const distance = Math.min(width * .277, 590);
    const [x, y, zoom] = [[800, 297, 1.62], [800, 346, 1], [52, 11, Math.min(2.89, width / 519)], [800, 396, 1]][step];
    const [tx, ty, w, h] = [[800, 187, 115, 112], [800, 187, 170, 172], [159, 59, 211, 129], [800, 187, 168, 166]][step];
    const action = [labels.fromHill, labels.onSill, labels.unfold, pass ? labels.shineAgain : labels.light][step];
    const advance = () => last ? setPass(i => i + 1) : onStep(step + 1);
    return (
        <>
            <div className="study epilogue" data-page={step} data-lit={last && pass > 0 || undefined}>
                <svg className="ending-art" aria-hidden="true" viewBox={`${-width / 2} ${-viewHeight * .38} ${width} ${viewHeight}`}>
                    <g key={step === 2 ? 'inside' : 'outside'} className="ending-camera"
                        style={{ transform: `scale(${zoom}) translate(${-x}px,${-y}px)` }}>
                        {step === 2 ? <Sill /> : <>
                            <Valley width={width} height={viewHeight} distance={distance} />
                            <Signal distance={distance} pass={pass} />
                        </>}
                    </g>
                </svg>
                {!hidden && <button className="study-target" title={action} aria-label={action} onClick={advance}
                    aria-hidden={last || undefined} tabIndex={last ? -1 : 0}
                    style={{ left: 50 + (tx - x) * zoom / width * 100 + '%', top: 38 + (ty - y) * zoom / viewHeight * 100 + '%',
                        width: w * zoom / width * 100 + '%', height: h * zoom / viewHeight * 100 + '%' }} />}
            </div>
            {last && !hidden && <footer className="ending-footer">
                <CupEmblem key={pass} />
                <p aria-live="polite">{closing}</p>
                <nav>
                    <button title={labels.previous} aria-label={labels.previous} onClick={() => onStep(2)}><ChevronLeft /></button>
                    <button className="ending-light" onClick={advance}><Sparkles />{action}</button>
                    <button className="ending-read" onClick={onRead} aria-haspopup="dialog">
                        <BookOpen aria-hidden="true" />{translations[lang].taleRead}
                    </button>
                    <button title={labels.replay} aria-label={labels.replay} onClick={onReplay}><RotateCcw /></button>
                </nav>
                <span className="sr-only" role="status">{pass > 0 && labels.lit}</span>
            </footer>}
        </>
    );
}
