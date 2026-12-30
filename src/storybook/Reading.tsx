import { memo, type CSSProperties } from 'react';
import type { Lang } from '../translations/translations';
import ArtRoom from './ArtRoom';
import AtelierPaint from './AtelierPaint';
import PaintTable from './PaintTable';
import ReplyPaper from './ReplyPaper';
import { Envelope } from './StoryNote';
import MorningWindow from './MorningWindow';
import HeldLetter from './HeldLetter';
import { confessionText } from './confessionText';
import { randomSource } from './landscape';
import './study.css';
import './atelier.css';
import './reading.css';

const random = randomSource(653);
const flecks = Array.from({ length: 36 }, () => ({
    x: Math.round(298 + random() * 953),
    y: Math.round(98 + random() * 578),
    size: .35 + random() * 1.12,
    delay: -random() * 7 + 's',
}));

const Interior = memo(function Interior({ viewBox }: { viewBox: string }) {
    return (
        <svg viewBox={viewBox} aria-hidden="true">
            <defs>
                <linearGradient id="reading-ray" x2=".09" y2="1">
                    <stop stopColor="#ffdd9e" stopOpacity=".48" />
                    <stop offset="1" stopColor="#ffa856" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="reading-dust">
                    <stop stopColor="#fffbd4" /><stop offset=".6" stopColor="#ffe19b" stopOpacity=".66" />
                    <stop offset="1" stopColor="#ffb456" stopOpacity="0" />
                </radialGradient>
                <path id="reading-thread" d="M718 497C654 492 629 550 671 550C727 549 685 490 602 592C566 635 388 588 389 645" />
            </defs>
            <AtelierPaint />
            <g transform="translate(800 446) scale(1.14) translate(-800 -446)"><ArtRoom /></g>
            <MorningWindow />
            <PaintTable morning />
            <ellipse cx="823" cy="505" rx="498" ry="120" fill="url(#reading-sunlight)" opacity=".57" />
            <g className="reading-ribbon" fill="none" strokeLinecap="round">
                <use href="#reading-thread" stroke="#682032" strokeWidth="6" transform="translate(0 2)" />
                <use href="#reading-thread" stroke="#d63026" strokeWidth="4" />
                <use href="#reading-thread" stroke="#fe9677" strokeWidth="1" transform="translate(0 -1)" />
            </g>
            <g className="reading-beams">
                <ellipse cx="859" cy="141" rx="559" ry="477" fill="url(#reading-sunlight)" opacity=".27" />
                <path fill="url(#reading-ray)" d="M842 138L258 666H469L851 138ZM854 138L510 716H583L860 138ZM862 138L663 731 943 723 869 138Z" />
            </g>
            <g className="reading-draft">
                <g transform="translate(619 467) rotate(7) scale(.48 .31)">
                    <path fill="#251328" opacity=".52" d="M-4 13H615V471H-4Z" />
                    <ReplyPaper />
                    <g transform="translate(106 325) rotate(-45) scale(1.47)">
                        <path d="M0 0H209" stroke="#783831" strokeWidth="16" />
                        <path d="M0-4H209" stroke="#e5ac66" strokeWidth="4" />
                        <path d="M-45 0L-6-11 15-8V8L-6 11Z" fill="#d59848" stroke="#7a3e30" strokeWidth="2" />
                        <path d="M-45 0H-10" stroke="#152638" strokeWidth="3" />
                    </g>
                </g>
            </g>
            {flecks.map(({ x, y, size, delay }) => (
                <g key={x + ':' + y} transform={`translate(${x} ${y}) scale(${size})`}>
                    <g className="study-steam" style={{ animationDelay: delay }}>
                        <circle r="9" fill="url(#reading-dust)" opacity=".51" />
                        <circle r="2" fill="#fffadc" />
                    </g>
                </g>
            ))}
        </svg>
    );
});

interface ReadingProps {
    lang: Lang;
    aspect: number;
    step: number;
    hidden: boolean;
    onStep: (step: number) => void;
    labels: Record<'untie' | 'lastLine' | 'lookUp' | 'reread', string>;
}

export default function Reading({ lang, aspect, step, hidden, onStep, labels }: ReadingProps) {
    const width = Math.max(1010, Math.min(2240, aspect * 875));
    const height = width / aspect;
    const top = 335 - height * .385;
    const holding = step === 1 || step === 2;
    const zoom = holding ? 1.16 : 1;
    const style = {
        '--magnification': zoom, '--offset': '0%',
        '--table-y': (544 - top) / height * 100 + '%',
        '--sheet-width': 31400 / width + 'vw',
    } as CSSProperties;
    const action = [labels.untie, labels.lastLine, labels.lookUp, labels.reread][step];
    const words = confessionText[lang];

    return (
        <div className="study reading" data-page={step} style={style}>
            <div className="study-camera">
                <Interior viewBox={`${800 - width / 2} ${top} ${width} ${height}`} />
            </div>
            <button className="reading-letter" title={action} disabled={hidden} aria-label={action}
                aria-describedby={holding ? 'reading-lines' : undefined} onClick={() => onStep(step === 3 ? 1 : step + 1)}>
                <svg viewBox="-130 -90 260 180" className="reading-envelope" aria-hidden="true"><Envelope /></svg>
                <HeldLetter lang={lang} />
                {holding && <span hidden id="reading-lines">{[words.closeness, words.thought, ...words.home, words.last].join(' ')}</span>}
            </button>
        </div>
    );
}
