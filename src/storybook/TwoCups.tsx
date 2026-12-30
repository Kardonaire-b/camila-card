import { memo, useState, type CSSProperties } from 'react';
import { Pointer } from 'lucide-react';
import LighthouseWindow from './LighthouseWindow';
import TeaSill from './TeaSill';
import WindowSeat from './WindowSeat';
import './study.css';
import './twoCups.css';

const Room = memo(function Room() {
    return (
        <>
            <LighthouseWindow />
            <TeaSill />
            <g className="cups-seat"><WindowSeat /></g>
        </>
    );
});

interface CupsProps {
    step: number;
    hidden: boolean;
    aspect: number;
    compact: boolean;
    onStep: (step: number) => void;
    labels: Record<'showMoon' | 'setCup' | 'savePlace' | 'twoCats' | 'untrace', string>;
}

function StarButton({ hidden, labels, style }: Pick<CupsProps, 'hidden' | 'labels'> & { style: CSSProperties }) {
    const [joined, setJoined] = useState(false);
    const label = joined ? labels.untrace : labels.twoCats;
    return (
        <button className="study-target story-touch" hidden={hidden} aria-label={label} title={label} style={style}
            data-joined={joined || undefined} onClick={() => setJoined(!joined)}>
            {!joined && <Pointer aria-hidden="true" />}
        </button>
    );
}

export default function TwoCups({ step, hidden, aspect, compact, onStep, labels }: CupsProps) {
    const height = Math.max(1040, 1320 / aspect);
    const width = height * aspect;
    const [x, y, zoom] = [[-26, 15, 1.07], [203, -224, 2.92], [52, 31, 3.25], [0, compact ? 48 : 25, compact ? .9 : .96]][step];
    const scale = Math.min(zoom * Math.min(1.06, height / 1040), width / (step === 0 || step === 3 ? 1420 : 507));
    const [targetX, targetY, w, h] = [
        [-55, 60, 202, 138], [203, -235, 111, 106], [159, 60, 208, 126], [159, 60, 220, 152],
    ][step];
    const style = {
        left: 50 + (targetX - x) * scale / width * 100 + '%',
        top: 38 + (targetY - y) * scale / height * 100 + '%',
        width: w * scale / width * 100 + '%', height: h * scale / height * 100 + '%',
    };
    const action = [labels.showMoon, labels.setCup, labels.savePlace][step];
    return (
        <div className="study two-cups" data-page={step}>
            <svg aria-hidden="true" viewBox={`${-width / 2} ${-height * .38} ${width} ${height}`}>
                <g className="cups-camera" style={{ transform: `scale(${scale}) translate(${-x}px,${-y}px)` }}>
                    <Room />
                </g>
            </svg>
            {step === 3 ? <StarButton hidden={hidden} labels={labels} style={style} /> :
                !hidden && <button className="study-target" title={action} aria-label={action} style={style} onClick={() => onStep(step + 1)} />}
        </div>
    );
}
