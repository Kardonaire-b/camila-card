import type { CSSProperties } from 'react';
import type { Lang } from '../translations/translations';
import ReplyPaper from './ReplyPaper';
import Doorstep from './Doorstep';
import Paws from './Paws';
import Embrace from './Embrace';
import './study.css';
import './answer.css';

const reply = {
    ru: {
        first: ['Я прочитала твоё письмо много раз.', 'Мне хотелось ответить сразу,', 'но я никак не могла найти слов.'],
        home: ['Потому что всё это время я тоже', 'искала место, которое могла бы', 'назвать домом.'],
        together: ['Кажется, мы нашли его', 'одновременно.'],
        last: 'Я тоже тебя люблю',
        address: ['Рыжему', 'котику'],
    },
    es: {
        first: ['Leí tu carta muchas veces.', 'Quería contestarte enseguida,', 'pero no encontraba las palabras.'],
        home: ['Porque todo este tiempo yo también', 'estuve buscando un lugar al que', 'pudiera llamar hogar.'],
        together: ['Me parece que lo encontramos', 'al mismo tiempo.'],
        last: 'Yo también te amo',
        address: ['Para el gatito', 'pelirrojo'],
    },
};

function AnswerSheet({ words, end }: { words: typeof reply[Lang]; end: boolean }) {
    return (
        <svg className="answer-sheet" viewBox="0 0 600 460" aria-hidden="true">
            <ReplyPaper />
            <defs><clipPath id="answer-viewport"><rect x="37" y="65" width="526" height="330" /></clipPath></defs>
            <g clipPath="url(#answer-viewport)" fill="#184255" textAnchor="middle" fontFamily="'Segoe Print', Georgia, serif" fontStyle="italic">
                <g className="answer-ink" data-end={end}>
                    {[...words.first, ...words.home].map((line, i) => (
                        <text key={line} x="300" y={109 + 46 * i + (i >= 3 ? 25 : 0)} fontSize="25">{line}</text>
                    ))}
                    {words.together.map((line, i) => <text key={line} x="300" y={448 + i * 48} fontSize="30">{line}</text>)}
                    <text x="300" y="586" fontSize="39" fill="#a03243">{words.last}</text>
                    <path d="M174 608Q278 594 423 607Q302 601 174 608" fill="#df9860" />
                </g>
            </g>
            <Paws ginger />
        </svg>
    );
}

interface AnswerProps {
    lang: Lang;
    aspect: number;
    step: number;
    hidden: boolean;
    onStep: (step: number) => void;
    labels: Record<'openAnswer' | 'finishAnswer' | 'embrace' | 'rereadAnswer', string>;
}

export default function Answer({ lang, aspect, step, hidden, onStep, labels }: AnswerProps) {
    const width = Math.max(916, Math.min(2280, aspect * 880));
    const height = width / aspect;
    const top = 422 - height * .412;
    const holding = step === 1 || step === 2;
    const style = {
        '--magnification': holding ? 1.17 : 1, '--offset': '0%',
        '--answer-width': 30700 / width + 'vw',
    } as CSSProperties;
    const words = reply[lang];
    const action = [labels.openAnswer, labels.finishAnswer, labels.embrace, labels.rereadAnswer][step];
    const lines = step === 1 ? [...words.first, ...words.home] : [...words.together, words.last];
    return (
        <div className="study answer" data-page={step} style={style}>
            <div className="study-camera">
                <Doorstep viewBox={`${800 - width / 2} ${top} ${width} ${height}`} />
            </div>
            <button className="answer-letter" title={action} disabled={hidden} aria-label={action}
                aria-describedby={holding ? 'answer-lines' : undefined} onClick={() => onStep(step === 3 ? 1 : step + 1)}>
                <svg viewBox="-66 -40 132 80" className="answer-envelope" aria-hidden="true">
                    <rect x="-65" y="-39" width="130" height="78" rx="3" fill="#a66a48" />
                    <rect x="-65" y="-40" width="130" height="76" rx="2" fill="url(#answer-ivory)" stroke="#995a40" />
                    <path d="M-59-34H59V30H-59Z" fill="none" stroke="#af7446" strokeWidth=".65" />
                    <use href="#answer-sprig" transform="translate(-65 -40) scale(.26)" />
                    <use href="#answer-sprig" transform="translate(65 36) scale(-.26)" />
                    <g fontFamily="'Segoe Print', Georgia, serif" fontStyle="italic" fontSize="15" fill="#184255" textAnchor="middle">
                        {words.address.map((line, i) => <text key={line} y={-4 + i * 21}>{line}</text>)}
                    </g>
                </svg>
                <AnswerSheet words={words} end={step >= 2} />
                {holding && <span hidden id="answer-lines">{lines.join(' ')}</span>}
                <Embrace last={words.last} />
            </button>
        </div>
    );
}
