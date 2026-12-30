import { memo, useState, type CSSProperties } from 'react';
import ReplyLake from './ReplyLake';
import PineBank from './PineBank';
import TravelLamp from './TravelLamp';
import { FoldedNote, StoryNote } from './StoryNote';
import { randomSource } from './landscape';
import './study.css';
import './firstReply.css';

const random = randomSource(619);
const motes = Array.from({ length: 19 }, () => ({
    x: Math.round(233 + random() * 1040), y: Math.round(267 + random() * 343),
    r: .85 + random() * 1.9, delay: -random() * 8 + 's',
}));

function Feather() {
    return (
        <g transform="translate(828 553) rotate(74) scale(.72 .86)">
            <path d="M-2-33Q-45-89-30-146L-20-134-28-159Q-16-205 5-219Q37-173 27-134L13-108 27-118Q23-63-2-33Z" fill="#96c0ce" stroke="#415576" strokeWidth="2" />
            <path d="M-2-33Q-45-89-30-146L-20-134-28-159Q-16-205 5-219Q-7-123-2-33" fill="#ffe5af" />
            <path d="M-2-35Q-13-60-20-95L-9-88-25-127-4-104M-6-137L-26-162-18-177-2-150M0-60L23-98 9-62M3-143L25-171 27-156 4-132" fill="#465371" opacity=".66" />
            <path d="M-3 0Q-14-115 5-206Q-9-77 3 0Z" fill="#fff1c1" />
        </g>
    );
}

const PineShore = memo(function PineShore({ viewBox }: { viewBox: string }) {
    return (
        <svg viewBox={viewBox} aria-hidden="true">
            <ReplyLake />
            <PineBank />
            <g transform="translate(95 112) scale(.78)" className="reply-lamp"><TravelLamp /></g>
            <ellipse cx="680" cy="510" rx="222" ry="63" transform="rotate(9 680 510)" fill="url(#lantern-aura)" opacity=".53" />
            <g className="reply-feather">
                <ellipse cx="923" cy="540" rx="99" ry="16" transform="rotate(-10 923 540)" fill="#1d1c30" opacity=".52" />
                <Feather />
            </g>
            {motes.map(({ x, y, r, delay }, i) => (
                <g key={i} transform={`translate(${x} ${y})`}>
                    <g className="reply-mote" style={{ animationDelay: delay }}>
                        <circle r={r * 9} fill="url(#hearth)" opacity=".63" />
                        <circle r={r} fill="#ffef9e" />
                    </g>
                </g>
            ))}
        </svg>
    );
});

function ReturnJourney({ departing }: { departing: boolean }) {
    const fly = departing && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return (
        <>
            <defs>
                <linearGradient id="reply-stone" x2=".56" y2="1">
                    <stop stopColor="#ffda92" /><stop offset=".31" stopColor="#8a796a" />
                    <stop offset=".58" stopColor="#435269" /><stop offset="1" stopColor="#1c2034" />
                </linearGradient>
            </defs>
            <circle className="reply-arrival" cx="1153" cy="357" r="64" fill="url(#hearth)" />
            <g transform="translate(748 517)">
                <defs><path id="reply-route" pathLength="1" d="M0 0C112-14 163-149 57-182C-19-204 9-94 95-136C190-170 215-305 320-254Q372-234 402-163"
                    fill="none" /></defs>
                {fly && (
                    <use href="#reply-route" fill="none" stroke="#fff2a3" strokeDasharray="1" strokeDashoffset="1" strokeWidth="2.4" strokeLinecap="round">
                        <animate attributeName="stroke-dashoffset" values="1;0" begin="2.5s" dur="3.9s"
                            calcMode="spline" keyTimes="0;1" keySplines=".32 0 .65 1" fill="freeze" />
                        <animate attributeName="opacity" values="0;.92;.74;0" keyTimes="0;.17;.70;1" begin="2.5s" dur="4.2s" fill="freeze" />
                    </use>
                )}
                <g>
                    {fly && (
                        <animateMotion begin="2.5s" dur="3.9s" fill="freeze" calcMode="spline"
                            keyTimes="0;1" keyPoints="0;1" keySplines=".32 0 .65 1">
                            <mpath href="#reply-route" />
                        </animateMotion>
                    )}
                    <g className="reply-letter">
                        <FoldedNote />
                        {!departing && (
                            <>
                                <path className="reply-corner" fill="#ffedb2" stroke="#ca8957" strokeWidth="1"
                                    d="M32-39L65-40 65-9Q45-18 32-39" />
                                <g transform="translate(-35 13)">
                                    <circle r="26" fill="url(#lantern-aura)" opacity=".52" />
                                    <use href="#reply-star" className="reply-twinkle" fill="#fff9d6" />
                                </g>
                            </>
                        )}
                    </g>
                </g>
            </g>
            <g transform="translate(956 577)">
                <g className="reply-pebble">
                    <ellipse rx="62" ry="12" fill="#251524" opacity=".8" />
                    <path d="M-51-12C-51-35-24-55 6-52Q40-50 51-17Q57 7-7 5Q-53 4-51-12Z" fill="url(#reply-stone)" />
                    <path d="M-47-17Q-23-22 4-49M-45-12Q-7-22 17-49" stroke="#ffdca1" strokeWidth="2" opacity=".54" fill="none" />
                    <path d="M-32-36Q-15-52 7-49L-15-44Z" fill="#ffe6ac" />
                </g>
            </g>
        </>
    );
}

interface ReplyProps {
    labels: Record<'question' | 'answer' | 'readNote' | 'turnNote' | 'tuckNote' | 'replayWind', string>;
    step: number;
    aspect: number;
    hidden: boolean;
    onStep: (index: number) => void;
}

export default function FirstReply({ aspect, hidden, labels, step, onStep }: ReplyProps) {
    const [replay, setReplay] = useState(0);
    const width = Math.max(1020, Math.min(2340, aspect * 900));
    const height = width / aspect;
    const top = 360 - height * .4;
    const viewBox = `${800 - width / 2} ${top} ${width} ${height}`;
    const reading = step === 1 || step === 2;
    const style = {
        '--magnification': reading ? 1.09 : 1,
        '--moon-x': reading && aspect < 1.2 ? '875px' : '980px',
        '--moon-y': (reading ? top + height * Math.max(.122, .298 - .26 * aspect) : 173) + 'px',
        '--moon-scale': reading ? Math.min(1, height / 1200) : 1,
        '--offset': reading ? '-1.3%' : '0%',
    } as CSSProperties;
    const action = [labels.readNote, labels.turnNote, labels.tuckNote, labels.replayWind][step];
    const advance = () => step < 3 ? onStep(step + 1) : setReplay(i => i + 1);
    return (
        <div className="study first-reply" data-page={step} style={style}>
            <div className="study-camera">
                <PineShore viewBox={viewBox} />
                <svg key={step === 3 ? replay : 'before'} viewBox={viewBox} aria-hidden="true">
                    <ReturnJourney departing={step === 3} />
                    {step === 0 && (
                        <>
                            <path fill="#311927" d="M370 550Q509 533 635 567T792 556Q742 603 578 602Z" />
                            <path fill="#694032" d="M362 545Q494 520 592 550T791 554Q729 595 613 574T362 545" />
                            <path fill="#cd8150" d="M445 535Q517 526 627 558T786 555Q741 585 632 565T445 535" />
                            <path d="M588 556Q643 578 688 575" stroke="#422339" fill="none" strokeWidth="3" />
                        </>
                    )}
                </svg>
                {!hidden && !reading && (
                    <button className="study-target" aria-label={action} title={action} onClick={advance}
                        style={{ left: 50 + ((step === 3 ? 783 : 748) - 800) / width * 100 + '%', top: (517 - top) / height * 100 + '%',
                            width: 20500 / width + '%', height: 14200 / height + '%' }} />
                )}
            </div>
            {reading && <StoryNote action={action} hidden={hidden} onClick={advance}
                question={labels.question} answer={labels.answer} turned={step === 2} />}
        </div>
    );
}
