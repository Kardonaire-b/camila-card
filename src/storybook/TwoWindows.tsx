import { memo, useState, type CSSProperties } from 'react';
import TravelSketch from './TravelSketch';
import { FoldedNote } from './StoryNote';
import WindowHills from './WindowHills';
import WindowsSky from './WindowsSky';
import './study.css';
import './twoWindows.css';

const Valley = memo(function Valley({ viewBox }: { viewBox: string }) {
    return (
        <svg viewBox={viewBox} aria-hidden="true">
            <WindowsSky />
            <WindowHills />
        </svg>
    );
});

function Correspondence() {
    return (
        <g className="windows-letters">
            <defs>
                <g id="windows-note"><FoldedNote /></g>
                <g id="windows-drawing">
                    <use href="#windows-note" transform="translate(7 16) rotate(13)" />
                    <TravelSketch />
                </g>
            </defs>
            <g className="windows-still">
                <use href="#windows-note" transform="translate(660 300) rotate(-16) scale(.36)" />
                <use href="#windows-drawing" transform="translate(946 385) rotate(12) scale(.39)" />
            </g>
            {['M425 501C566 211 690 407 833 293S1105 199 1170 353',
                'M1170 353C1007 493 922 352 736 426S522 339 425 501'].map((path, i) => (
                <g key={path} className="windows-traveller">
                    <animateMotion path={path} dur="10s" begin={i ? '-.4s' : '-1s'} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.09;.91;1"
                        dur="10s" begin={i ? '-.4s' : '-1s'} repeatCount="indefinite" />
                    <use href={i ? '#windows-drawing' : '#windows-note'} transform={i ? 'rotate(12) scale(.39)' : 'rotate(-16) scale(.36)'} />
                </g>
            ))}
        </g>
    );
}

function Pebble({ height }: { height: number }) {
    const scale = Math.min(.91, height / 1060);
    return (
        <g transform={'translate(1015 ' + (341 - 25 * scale) + ') scale(' + scale + ')'}>
            <defs>
                <clipPath id="piano-detail"><circle r="99" /></clipPath>
                <linearGradient id="piano-wood" x2=".48" y2="1">
                    <stop stopColor="#1b132c" /><stop offset=".43" stopColor="#783b3b" />
                    <stop offset=".68" stopColor="#371a2b" /><stop offset="1" stopColor="#251627" />
                </linearGradient>
                <linearGradient id="piano-ivory" x2="0" y2="1">
                    <stop stopColor="#a86f58" /><stop offset=".55" stopColor="#fff0c4" />
                    <stop offset="1" stopColor="#e3a174" />
                </linearGradient>
            </defs>
            <g className="windows-find">
                <circle r="105" stroke="#efbc74" fill="#1b1022" strokeWidth="1.4" />
                <g clipPath="url(#piano-detail)">
                    <g transform="rotate(-13)">
                        <rect x="-120" y="-120" width="240" height="240" fill="url(#piano-wood)" />
                        <path stroke="#c98354" fill="none" d="M-105-59H105M-105-55H105M-105 73H105" />
                        <path stroke="#f8c080" strokeWidth="2" d="M-107-38H107" />
                        <use href="#windows-star" y="-57" fill="#ffe0a8" />
                        <path fill="#291628" d="M-110-33H110V62H-110Z" />
                        <g transform="translate(-110 -29) skewX(-10)">
                            {Array.from({ length: 10 }, (_, i) => (
                                <rect key={i} x={i * 26} width="25" height="86" rx="2" fill="url(#piano-ivory)" />
                            ))}
                            {Array.from({ length: 9 }, (_, i) => [2, 6].includes(i % 7) ? null : (
                                <g key={i} transform={'translate(' + (i * 26 + 18) + ' 0)'}>
                                    <rect width="16" height="48" rx="2" fill="#190f23" />
                                    <path fill="#53415b" d="M2 0H14V40H2Z" />
                                    <path stroke="#af8391" d="M3 40H13" />
                                </g>
                            ))}
                        </g>
                        <ellipse cy="42" rx="25" ry="7" opacity=".51" fill="#38142c" />
                        <g transform="translate(0 29)">
                            <path fill="url(#windows-opal)" stroke="#bcefff" strokeWidth="1.2" d="M-24 4C-24-9-6-21 8-16C22-11 29 2 19 11C10 18-23 18-24 4Z" />
                            <path fill="none" stroke="#efffff" strokeWidth="1.8" d="M-18-1Q-10-12 4-12M-10 12Q9 16 17 5" />
                            <g className="windows-glint" fill="#fffde4">
                                <circle r="42" fill="url(#windows-vapour)" />
                                <use href="#windows-star" transform="translate(-8 -3)" />
                                <use href="#windows-star" transform="translate(9 3) scale(.65)" />
                            </g>
                        </g>
                    </g>
                </g>
                <circle r="99" stroke="#ac6c53" fill="none" />
            </g>
        </g>
    );
}

const intervals = 17;
const lights = Array.from({ length: intervals + 1 }, (_, i) => {
    const t = (i + .22 * Math.sin(i * Math.PI * 9 / intervals)) / intervals;
    return {
        x: 425 + 745 * t,
        y: 501 - 148 * t - 293 * Math.sin(Math.PI * t) + 13 * Math.sin(4 * Math.PI * t),
        radius: i === 0 ? 105 : i === intervals ? 80 : 10 + i % 4 * 2,
    };
});

function Signal({ reverse, initial }: { reverse: boolean; initial: boolean }) {
    return (
        <g className="windows-signal">
            {lights.map(({ x, y, radius }, i) => (
                <g key={i} transform={`translate(${x} ${y})`}>
                    <g className={radius > 20 ? 'windows-pulse' : 'windows-spark'}
                        style={{ animationDelay: (initial ? 1500 : 0) + (reverse ? intervals - i : i) * 133 + (i === (reverse ? intervals : 0) ? 0 : 740) + 'ms' }}>
                        <circle r={radius} fill="url(#hearth)" />
                        {radius < 20 && <circle r="2.4" fill="#fffbd5" />}
                    </g>
                </g>
            ))}
        </g>
    );
}

interface WindowsProps {
    aspect: number;
    step: number;
    hidden: boolean;
    onStep: (step: number) => void;
    labels: Record<'sunset' | 'pebble' | 'pair' | 'signalLeft' | 'signalRight', string>;
}

function WindowsActions({ step, labels, onStep, hidden, viewBox, width, height, top }:
    Omit<WindowsProps, 'aspect'> & { viewBox: string; width: number; height: number; top: number }) {
    const [signal, setSignal] = useState({ count: 0, reverse: false });
    const targets = [
        { x: 390, y: 484, w: 190, h: 135, action: [labels.sunset, labels.pebble, '', labels.signalLeft][step] },
        { x: 1180, y: 349, w: 150, h: 108, action: [labels.pebble, '', labels.pair, labels.signalRight][step] },
    ];
    return (
        <>
            <svg viewBox={viewBox} aria-hidden="true">
                {step === 0 && <Correspondence />}
                {step === 2 && <Pebble height={height} />}
                {step === 3 && <Signal key={signal.count} reverse={signal.reverse} initial={!signal.count} />}
            </svg>
            {!hidden && targets.map(({ x, y, w, h, action }, i) => action && (
                <button key={x} className="study-target" aria-label={action} title={action}
                    style={{ left: 50 + (x - 800) / width * 100 + '%', top: (y - top) / height * 100 + '%',
                        width: w / width * 100 + '%', height: h / height * 100 + '%' }}
                    onClick={() => {
                        if (step === 3) setSignal(s => ({ count: s.count + 1, reverse: i === 1 }));
                        else onStep(step === 0 ? i + 1 : step + 1);
                    }} />
            ))}
        </>
    );
}

export default function TwoWindows(props: WindowsProps) {
    const { aspect, step } = props;
    const width = Math.max(1100, Math.min(2340, aspect * 900));
    const height = width / aspect;
    const top = 382 - height * .43;
    const viewBox = `${800 - width / 2} ${top} ${width} ${height}`;
    // Keep the sun and the near cottage in frame, with the other hill just out of shot.
    const sunsetZoom = Math.max(1.5, Math.min(1.65, height / 490));
    const sunsetX = Math.min(541, 1095 - width / (2 * sunsetZoom));
    const [x, y, zoom] = step === 1 ? [sunsetX, 425, sunsetZoom] : step === 2 ? [1075, 341, 2.55] : [800, 382, 1];
    const limit = (zoom - 1) * 50;
    const shift = (value: number) => Math.max(-limit, Math.min(limit, value * zoom * 100)) + '%';
    const style = {
        '--magnification': zoom,
        '--across': shift((800 - x) / width),
        '--offset': shift((top + height / 2 - y) / height),
    } as CSSProperties;

    return (
        <div className="study two-windows" data-page={step} style={style}>
            <div className="study-camera">
                <Valley viewBox={viewBox} />
                <WindowsActions key={step} {...props} viewBox={viewBox} width={width} height={height} top={top} />
            </div>
        </div>
    );
}
