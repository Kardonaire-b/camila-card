import { useState } from 'react';
import GlassKitten from './GlassKitten';
import PaneNight from './PaneNight';
import './study.css';
import './twoPanes.css';

interface PaneProps {
    step: number;
    hidden: boolean;
    aspect: number;
    compact: boolean;
    onStep: (step: number) => void;
    labels: Record<'listen' | 'touchGlass' | 'bringClose' | 'makeWish', string>;
}

function Wish({ hidden, label }: { hidden: boolean; label: string }) {
    const [wish, setWish] = useState(0);
    return (
        <>
            <svg key={wish} className="pane-wish" data-repeat={wish > 0 || undefined} aria-hidden="true" viewBox="-128 -128 256 256">
                <circle r="125" fill="url(#pane-fire)" opacity=".64" />
                <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path id="pane-heart" pathLength="1" d="M0 42C-13 30-68-1-44-34Q-24-57 0-24C18-55 53-44 49-14Q45 6 0 42" />
                    <use href="#pane-heart" stroke={wish % 2 ? '#ff7290' : '#ffab4f'} strokeWidth="10" opacity=".55" />
                    <use href="#pane-heart" stroke="#fff8be" strokeWidth="3.2" />
                </g>
                <g className="pane-sparks" fill="#fffde2" transform={wish % 2 ? 'scale(-1 1)' : undefined}>
                    <use href="#pane-star" x="-44" y="-33" />
                    <use href="#pane-star" transform="translate(40 4) scale(.62)" />
                    <use href="#pane-star" transform="translate(66 -56) scale(.36)" />
                </g>
            </svg>
            {!hidden && <button className="study-target" aria-label={label} title={label} onClick={() => setWish(wish + 1)} />}
        </>
    );
}

export default function TwoPanes({ step, aspect, compact, hidden, onStep, labels }: PaneProps) {
    const height = Math.max(940, 1220 / aspect);
    const width = height * aspect;
    // Fit the outer ears as well as both panes, even on a narrow portrait screen.
    const zoom = compact ? [.87, .87, .89, .99] : [1.08, 1.08, 1, 1.23];
    const scale = Math.min(zoom[step], width / (step === 3 ? 1150 : 1320));
    const pan = Math.max(0, Math.min(compact ? 38 : 93, width / (2 * scale) - (compact ? 740 : 659)));
    const [speaker, y] = [[pan, -28], [-pan, -28], [0, -6], [0, -62]][step];
    const x = speaker + (compact ? 46 : 0);
    const size = (units: number) => units * scale / width * 100 + '%';
    const action = [labels.listen, labels.touchGlass, labels.bringClose][step];
    return (
        <div className="study two-panes" data-page={step}>
            <svg aria-hidden="true" viewBox={`${-width / 2} ${-height * .38} ${width} ${height}`}>
                <g className="pane-camera" style={{ transform: `scale(${scale}) translate(${-x}px,${-y}px)` }}>
                    <PaneNight />
                    <GlassKitten ginger />
                    <GlassKitten />
                    <rect x="-2000" y="177" width="4000" height="2400" fill="url(#pane-shadow)" />
                    <g className="pane-contact">
                        <ellipse cy="30" rx="85" ry="112" fill="url(#pane-fire)" opacity=".67" />
                        <ellipse cy="27" rx="5" ry="180" fill="url(#pane-fire)" />
                        <use href="#pane-star" y="27" fill="#fffbe6" />
                    </g>
                </g>
            </svg>
            {step === 3 ?
                <div className="pane-wish-box" style={{ width: size(256), left: 50 - x * scale / width * 100 + '%', top: 38 - (112 + y) * scale / height * 100 + '%' }}>
                    <Wish hidden={hidden} label={labels.makeWish} />
                </div> :
                !hidden && <button className="study-target" title={action} aria-label={action} onClick={() => onStep(step + 1)}
                    style={{ left: 50 - x * scale / width * 100 + '%', top: 38 + ((step === 2 ? 39 : 132) - y) * scale / height * 100 + '%',
                        width: size(step === 2 ? 355 : 153), height: 157 * scale / height * 100 + '%' }} />}
        </div>
    );
}
