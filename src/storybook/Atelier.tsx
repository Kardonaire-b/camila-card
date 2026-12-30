import { memo, type CSSProperties } from 'react';
import SeatedKitten, { GreyFur } from './SeatedKitten';
import RoundWindow from './RoundWindow';
import AtelierPaint from './AtelierPaint';
import ArtRoom from './ArtRoom';
import PaintTable from './PaintTable';
import './study.css';
import './atelier.css';

export const Interior = memo(function Interior({ viewBox, book = false }: { viewBox: string; book?: boolean }) {
    return (
        <svg viewBox={viewBox} aria-hidden="true">
            <AtelierPaint />
            <ArtRoom />
            <RoundWindow />
            <defs><GreyFur /></defs>
            <g transform="translate(890 396) scale(-.61 .61)"><SeatedKitten atHome /></g>
            <PaintTable book={book} />
        </svg>
    );
});

// All positions are in the drawing's coordinate space, including the touch targets.
const subjects = [
    { name: 'rain', x: 800, y: 216, width: 493, height: 406, zoom: 1.68 },
    { name: 'picture', x: 825, y: 550, width: 398, height: 168, zoom: 2.45 },
    { name: 'stone', x: 528, y: 552, width: 143, height: 107, zoom: 3.12 },
] as const;

interface AtelierProps {
    aspect: number;
    step: number;
    hidden: boolean;
    onStep: (step: number) => void;
    labels: Record<'rain' | 'picture' | 'stone' | 'overview', string>;
}

export default function Atelier({ aspect, step, hidden, labels, onStep }: AtelierProps) {
    const width = Math.max(994, Math.min(2300, aspect * 900));
    const height = width / aspect;
    const top = 360 - height * .4;
    const subject = subjects[step - 1];
    const zoom = subject ? Math.min(subject.zoom, width / (subject.width + 76)) : 1;
    const limit = (zoom - 1) * 50;
    const clamp = (value: number) => Math.min(limit, Math.max(-limit, value));
    const style = {
        '--magnification': zoom,
        '--paper-shift': Math.max(45, width / (2 * subjects[2].zoom) - 215) + 'px',
        '--across': subject ? clamp((800 - subject.x) / width * 100 * zoom) + '%' : '0%',
        '--offset': subject ? clamp((top + height / 2 - subject.y) / height * 100 * zoom - 9) + '%' : '0%',
    } as CSSProperties;
    return (
        <div className="study atelier" data-page={step} style={style}>
            <div className="study-camera">
                <Interior viewBox={`${800 - width / 2} ${top} ${width} ${height}`} />
                {!hidden && subjects.map(({ name, x, y, width: w, height: h }, i) => {
                    const focused = step === i + 1;
                    if (step && !focused) return null;
                    const label = focused ? labels.overview : labels[name];
                    return (
                        <button key={name} className="study-target" title={label} aria-label={label}
                            style={{ left: 50 + (x - 800) / width * 100 + '%', top: (y - top) / height * 100 + '%',
                                width: w / width * 100 + '%', height: h / height * 100 + '%' }}
                            onClick={() => onStep(focused ? 0 : i + 1)} />
                    );
                })}
            </div>
        </div>
    );
}
