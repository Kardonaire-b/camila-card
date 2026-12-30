import { memo, useState } from 'react';
import { Envelope } from './StoryNote';
import JourneySky from './JourneySky';
import JourneyValley from './JourneyValley';
import { randomSource } from './landscape';
import './journey.css';

function precipitation(seed: number, rain: boolean) {
    const random = randomSource(seed);
    return Array.from({ length: rain ? 430 : 590 }, () => {
        const x = Math.round(random() * 2870 - 655);
        const y = Math.round(random() * 1700 - 620);
        return `M${x} ${y}` + (rain ? 'l-9 22' : 'h.1');
    }).join('');
}

const snow = precipitation(417, false);
const shower = precipitation(678, true);
const drizzle = precipitation(920, true);
const Scenery = memo(function Scenery({ viewBox }: { viewBox: string }) {
    return (
        <svg viewBox={viewBox} aria-hidden="true">
            <JourneySky />
            <JourneyValley />
            <g className="journey-weather" fill="none" strokeLinecap="round">
                <g className="journey-snow" stroke="#ecfcff">
                    <path d={snow} strokeWidth="3.6" />
                    <g transform="translate(117 -47)">
                        <path d={snow} strokeWidth="2.1" />
                    </g>
                </g>
                <g className="journey-storm" stroke="#cbeeff">
                    <path d={shower} strokeWidth="1.6" />
                    <g transform="translate(102 60)">
                        <path d={drizzle} strokeWidth="1.2" />
                    </g>
                </g>
            </g>
        </svg>
    );
});

const Breeze = memo(function Breeze() {
    return (
        <g className="journey-breeze">
            <defs>
                <linearGradient id="flight-stream">
                    <stop stopColor="#83caff" stopOpacity="0" /><stop offset=".51" stopColor="#ddfaff" stopOpacity=".69" />
                    <stop offset="1" stopColor="#ffdf81" stopOpacity=".93" />
                </linearGradient>
                <path id="flight-eddy" d="M-698 8C-476 166-405-106-287 21S-44 81-8 7" />
            </defs>
            <g fill="none" className="journey-gust" stroke="url(#flight-stream)">
                <path strokeWidth="3" d="M-756-104Q-560-146-435-37T-139 34L-51 10" />
                <path strokeWidth="1.6" d="M-621-95Q-541-105-395 9T-74 33M-370-8Q-253 89-81 9" />
            </g>
            <g className="journey-calm" fill="none" stroke="url(#flight-stream)" strokeLinecap="round">
                <path d="M-721-15C-470 189-369-116-248 34C-206 86-275 106-280 69C-285 21-170 114-93 82Q-48 66-16 23" strokeWidth="2.1" />
                <path d="M-538 81Q-481 99-350 47C-244 6-181 151-62 88M-187 62Q-130 90-71 51" strokeWidth="1.2" />
                <use href="#flight-eddy" strokeWidth="2.6" strokeDasharray="105 20 26 34" />
            </g>
            {Array.from({ length: 16 }, (_, i) => (
                <g transform={`translate(${-66 - i * 27} ${46 + 44 * Math.sin(i * .51) + 14 * Math.sin(i * 4)})`} key={i}>
                    <g className="forest-twinkle" style={{ animationDelay: -i * .75 + 's' }}>
                        <circle r="14" fill="url(#note-glow)" opacity=".48" />
                        <use href="#flight-star" fill="#fff9bb" transform={`scale(${.35 + i % 4 * .17})`} />
                    </g>
                </g>
            ))}
        </g>
    );
});

interface JourneyProps {
    aspect: number;
    step: number;
    hidden: boolean;
    onStep: (step: number) => void;
    labels: Record<'overPass' | 'overRiver' | 'deliver' | 'flyAgain', string>;
}

export default function Journey({ aspect, step, hidden, onStep, labels }: JourneyProps) {
    const [flight, setFlight] = useState(0);
    const width = Math.max(1090, Math.min(2350, aspect * 920));
    const height = width / aspect;
    const top = 342 - height * .39;
    const action = [labels.overPass, labels.overRiver, labels.deliver, labels.flyAgain][step];

    // Landing point relative to the centre of the last view of the valley.
    const landingX = 286 / width * 100;
    const landingY = (518 - top) / height * 100;
    const camera = {
        transformOrigin: (50 + landingX) + '% ' + landingY + '%',
        transform: step === 3 ? 'translate(' + -landingX + '%, ' + (53 - landingY) + '%) scale(4.25)' : undefined,
    };

    function advance() {
        if (step === 3) {
            setFlight(n => n + 1);
            onStep(0);
        } else onStep(step + 1);
    }

    return (
        <div className="forest-scene journey" key={flight} data-page={step}>
            <div className="journey-camera" style={camera}>
                <Scenery viewBox={`${800 - width / 2} ${top} ${width} ${height}`} />
                {/* One em follows 100 landscape units so the moving hit area stays with the envelope. */}
                <div className="journey-flight" style={{ top: -top / height * 100 + '%', fontSize: 10000 / width + 'vw' }}>
                    <div className="journey-arc">
                        <svg viewBox="-130 -90 260 180" aria-hidden="true">
                            <g className="journey-scale">
                                <Breeze />
                                <g className="journey-letter">
                                    <Envelope />
                                    {step === 2 && (
                                        <g fill="#e9fbff" stroke="#8cadbb">
                                            <path d="M-43-26q-13 14-4 15q7 0 4-15M39 9q-12 11-5 14q7 1 5-14" />
                                            <circle cx="28" cy="-29" r="3" /><circle cx="-29" cy="28" r="2" />
                                        </g>
                                    )}
                                </g>
                            </g>
                        </svg>
                        {!hidden && <button title={action} aria-label={action} onClick={advance} />}
                    </div>
                </div>
            </div>
        </div>
    );
}
