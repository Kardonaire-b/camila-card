import { memo, useState, type CSSProperties } from 'react';
import StarNote from './StarNote';
import { Pointer } from 'lucide-react';
import ArtRoom from './ArtRoom';
import AtelierPaint from './AtelierPaint';
import PaintTable from './PaintTable';
import BeaconLake from './BeaconLake';
import WindowKitten from './WindowKitten';
import { randomSource } from './landscape';
import './study.css';
import './atelier.css';
import './herWindow.css';

const random = randomSource(513);
const flecks = Array.from({ length: 34 }, () => ({
    x: Math.round(668 + random() * 441), y: Math.round(242 + random() * 367),
    r: .58 + random() * 1.48, delay: -random() * 6 + 's',
}));

const Studio = memo(function Studio() {
    return (
        <>
            <defs>
                <radialGradient id="glow-amber">
                    <stop stopColor="#fffddb" /><stop offset=".12" stopColor="#fff293" stopOpacity=".98" />
                    <stop offset=".28" stopColor="#ffba3a" stopOpacity=".81" /><stop offset=".59" stopColor="#ff8834" stopOpacity=".37" />
                    <stop offset="1" stopColor="#ff6727" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="glow-ray" x1=".56" y1="0" x2=".41" y2="1">
                    <stop stopColor="#fff6aa" stopOpacity=".85" /><stop offset=".72" stopColor="#ffb041" stopOpacity=".56" />
                    <stop offset="1" stopColor="#ff9232" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="glow-room-ray" gradientUnits="userSpaceOnUse" x2="0" y1="192" y2="639">
                    <stop stopColor="#fffbd1" stopOpacity=".82" /><stop offset=".56" stopColor="#ffc65b" stopOpacity=".43" />
                    <stop offset="1" stopColor="#ffab4d" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="glow-blue" cx=".5" cy=".42" r=".51">
                    <stop stopColor="#23235b" stopOpacity=".47" /><stop offset=".56" stopColor="#11183e" stopOpacity=".68" />
                    <stop offset="1" stopColor="#040c26" stopOpacity=".94" />
                </radialGradient>
            </defs>
            <AtelierPaint />
            <g transform="translate(800 446) scale(1.06) translate(-800 -446)"><ArtRoom /></g>
            <BeaconLake />
            <g transform="translate(800 446) scale(1.23 1) translate(-800 -446)">
                <PaintTable morning lit={false} />
            </g>
            <path fill="url(#glow-blue)" className="glow-shade" fillRule="evenodd"
                d="M-600-610H2200V1220H-600ZM800 10A207 207 0 1 1 800 424A207 207 0 1 1 800 10" />
            <g className="glow-shaft">
                <ellipse cx="859" cy="298" rx="499" ry="457" fill="url(#glow-amber)" opacity=".35" />
                <g fill="url(#glow-room-ray)">
                    <path d="M851 183L425 628H613L856 183ZM856 183L675 676H813L859 183ZM857 183L843 682H1109L862 183ZM861 183L1197 672 1260 655Z" opacity=".44" />
                    <path d="M855 183L466 656H557ZM855 183L537 681H1170ZM856 183L1201 666H1375Z" opacity=".39" />
                </g>
                <ellipse cx="853" cy="487" rx="461" ry="91" fill="url(#glow-amber)" opacity=".78" />
            </g>
            <g className="glow-flecks" fill="#fff6bc">
                {flecks.map(({ x, y, r, delay }) => (
                    <g key={x + ':' + y} transform={`translate(${x} ${y})`}>
                        <circle r={r} className="study-steam" style={{ animationDelay: delay }} />
                    </g>
                ))}
            </g>
            <g className="glow-note" transform="translate(1101 551) scale(1.11 .88)">
                <StarNote />
            </g>
            <WindowKitten />
            <g className="glow-trail">
                <ellipse rx="95" ry="54" fill="url(#glow-amber)" />
                <ellipse rx="27" ry="8" fill="#ffefaf" opacity=".96" />
                <use href="#glint" fill="#fffede" transform="scale(.57)" />
            </g>
        </>
    );
});

interface WindowProps {
    step: number;
    hidden: boolean;
    aspect: number;
    onStep: (step: number) => void;
    labels: Record<'wake' | 'findBeacon' | 'sitByWindow' | 'partMist' | 'driftMist', string>;
}

function MistButton({ hidden, labels, style }: Pick<WindowProps, 'hidden' | 'labels'> & { style: CSSProperties }) {
    const [mist, setMist] = useState<boolean | null>(null);
    const label = mist ? labels.partMist : labels.driftMist;
    return (
        <button className="study-target story-touch" style={style} hidden={hidden} data-mist={mist ?? undefined}
            aria-label={label} title={label} onClick={() => setMist(!mist)}>
            {mist === null && <Pointer aria-hidden="true" />}
        </button>
    );
}

export default function HerWindow({ step, hidden, aspect, onStep, labels }: WindowProps) {
    const height = Math.max(977, 927 / aspect);
    const width = height * aspect;
    const stretch = Math.min(1.28, height / 977);
    const [x, y, scale] = [
        [800, 284, .96 * stretch],
        [842, 459, Math.min(2.61, width / 457)],
        [825, 195, Math.min(3.31, width / 312)],
        [830, 295, .98 * Math.min(stretch, 1.12)],
    ][step];
    const [targetX, targetY, w, h] = [
        [995, 508, 216, 96], [909, 456, 144, 144], [856, 182, 113, 113], [844, 185, 249, 217],
    ][step];
    const action = [labels.wake, labels.findBeacon, labels.sitByWindow][step];
    const style = {
        left: 50 + (targetX - x) * scale / width * 100 + '%',
        top: 39 + (targetY - y) * scale / height * 100 + '%',
        width: w * scale / width * 100 + '%', height: h * scale / height * 100 + '%',
    };
    return (
        <div className="study her-window" data-page={step}>
            <svg aria-hidden="true" viewBox={`${-width / 2} ${-height * .39} ${width} ${height}`}>
                <g className="glow-camera" style={{ transform: `scale(${scale}) translate(${-x}px,${-y}px)` }}>
                    <Studio />
                </g>
            </svg>
            {step === 3 ? <MistButton hidden={hidden} style={style} labels={labels} /> :
                !hidden && <button className="study-target" title={action} aria-label={action} style={style}
                    onClick={() => onStep(step + 1)} />}
        </div>
    );
}
