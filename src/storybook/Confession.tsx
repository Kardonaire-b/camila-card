import type { CSSProperties } from 'react';
import type { Lang } from '../translations/translations';
import { Envelope } from './StoryNote';
import { confessionText } from './confessionText';
import LetterDesk from './LetterDesk';
import { Blot, Drafts, Quill, Stationery } from './Stationery';
import './study.css';
import './confession.css';

interface ConfessionProps {
    lang: Lang;
    folded: boolean;
    onFold: () => void;
    aspect: number;
    step: number;
    hidden: boolean;
    onStep: (step: number) => void;
    labels: Record<'tryWriting' | 'readConfession' | 'finishReading' | 'tieLetter' | 'unfoldLetter', string>;
}

function Reading({ lang, step, hidden, labels, onStep, folded, onFold }: ConfessionProps) {
    const words = confessionText[lang];
    const ending = step === 3;
    const action = folded ? labels.unfoldLetter : ending ? labels.tieLetter : labels.finishReading;

    return (
        <button className="confession-page" data-folded={folded || undefined} disabled={hidden}
            title={action} aria-label={action} aria-describedby={folded ? undefined : 'confession-text'}
            onClick={() => ending ? onFold() : onStep(3)}>
            <span className="confession-paper">
                <svg viewBox="0 0 600 460" preserveAspectRatio="none" aria-hidden="true"><Stationery /></svg>
                <span id="confession-text" aria-live="polite" aria-hidden={folded}>
                    {(ending ? [words.closeness, words.thought, words.home.join('\n')] : words.start).map(line => (
                        <span key={line}>{line.replace('дом — это', 'дом\u00a0—\u00a0это').replace('что-нибудь', 'что‑нибудь')}</span>
                    ))}
                    {ending && <strong>{words.last}</strong>}
                </span>
                {ending && <span className="letter-curl" aria-hidden="true" />}
            </span>
            <svg className="confession-envelope" viewBox="-120 -86 240 172" aria-hidden="true"><Envelope /></svg>
        </button>
    );
}

export default function Confession(props: ConfessionProps) {
    const { lang, step, aspect, labels, hidden, onStep } = props;
    const width = Math.max(1130, Math.min(2320, aspect * 935));
    const height = width / aspect;
    const top = 335 - height * .375;
    const zoom = step === 1 ? 1.1 : step >= 2 ? 1.29 : 1;
    const camera = { '--magnification': zoom, '--offset': (zoom - 1) * 11 + '%' } as CSSProperties;
    const action = step === 0 ? labels.tryWriting : labels.readConfession;
    const words = confessionText[lang];

    return (
        <div className="study confession" data-page={step} style={camera}>
            <div className="study-camera">
                <svg viewBox={`${800 - width / 2} ${top} ${width} ${height}`} aria-hidden="true">
                    <LetterDesk />
                    {step < 2 && (
                        <g transform="rotate(-5 800 345) translate(500 115)">
                            <path d="M6 16L601 13 612 470 12 463Z" fill="#0b091a" opacity=".63" />
                            <Stationery />
                            <g fontFamily="'Segoe Print', Georgia, serif" fontStyle="italic" fill="#243352">
                                {step === 0
                                    ? <text x="93" y="133" fontSize="36">{words.opening}</text>
                                    : words.draft.map((line, i) => <text x="78" y={127 + i * 56} fontSize="25" key={line}>{line}</text>)}
                            </g>
                            {step === 1 && <Blot />}
                        </g>
                    )}
                    {step > 0 && <Drafts />}
                    <Quill />
                </svg>
                {!hidden && step < 2 && (
                    <button className="study-target" aria-label={action} title={action} onClick={() => onStep(step + 1)}
                        style={{ left: '50%', top: (332 - top) / height * 100 + '%',
                            width: 65000 / width + '%', height: 50500 / height + '%' }} />
                )}
            </div>
            {step >= 2 && <Reading key={step} {...props} />}
        </div>
    );
}
