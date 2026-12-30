import { memo, type CSSProperties } from 'react';
import type { Lang } from '../translations/translations';
import SeatedKitten, { GingerFur } from './SeatedKitten';
import StudyRoom from './StudyRoom';
import WritingDesk from './WritingDesk';
import { randomSource } from './landscape';
import './study.css';

const random = randomSource(624);
const dust = Array.from({ length: 30 }, () => ({
    left: (15 + random() * 67) + '%',
    top: (28 + random() * 40) + '%',
    animationDuration: (6 + random() * 7) + 's',
    animationDelay: (-12 * random()) + 's',
}));

const Illustration = memo(function Illustration({ viewBox, lang }: { viewBox: string; lang: Lang }) {
    return (
        <svg viewBox={viewBox} aria-hidden="true">
            <defs>
                <radialGradient id="study-amber">
                    <stop stopColor="#fff49d" /><stop offset=".24" stopColor="#ffac3b" stopOpacity=".75" />
                    <stop offset=".56" stopColor="#ff7815" stopOpacity=".4" /><stop offset="1" stopColor="#ff6c12" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="study-shadows" gradientUnits="userSpaceOnUse" cx="771" cy="387" r="939">
                    <stop offset=".33" stopColor="#100e24" stopOpacity="0" />
                    <stop offset=".64" stopColor="#160e27" stopOpacity=".33" />
                    <stop offset="1" stopColor="#040720" stopOpacity=".92" />
                </radialGradient>
            </defs>
            <StudyRoom />
            <defs><GingerFur /></defs>
            <g transform="translate(682 395) scale(.63)"><SeatedKitten ginger atHome /></g>
            <WritingDesk lang={lang} />
        </svg>
    );
});

interface StudyProps {
    lang: Lang;
    aspect: number;
    step: number;
    hidden: boolean;
    onStep: (index: number) => void;
    labels: { journal: string; window: string; overview: string };
}

export default function Study({ lang, aspect, step, hidden, onStep, labels }: StudyProps) {
    const width = Math.max(910, Math.min(2230, aspect * 900));
    const height = width / aspect;
    const top = 360 - height * .4;
    const zoom = step === 1 ? Math.min(1.95, width / 605) : step === 2 ? 1.85 : 1;
    const shift = step === 1 ? zoom * (10 - 20200 / height) : step === 2 ? Math.min(40, 33800 / height) : 0;
    const camera = { '--magnification': zoom, '--offset': shift + '%' } as CSSProperties;
    const target = (x: number, y: number, w: number, h: number): CSSProperties => ({
        left: (50 + (x - 800) / width * 100) + '%', top: (y - top) / height * 100 + '%',
        width: w / width * 100 + '%', height: h / height * 100 + '%',
    });

    return (
        <div className="study" data-page={step} data-constellation={step >= 2 || undefined} style={camera}>
            <div className="study-camera">
                <Illustration lang={lang} viewBox={`${800 - width / 2} ${top} ${width} ${height}`} />
                {!hidden && (
                    <>
                        {step !== 2 && <button className="study-target" style={target(790, 555, 490, 130)}
                            aria-label={step === 1 ? labels.overview : labels.journal}
                            title={step === 1 ? labels.overview : labels.journal}
                            onClick={() => onStep(step === 1 ? 0 : 1)} />}
                        {step !== 1 && <button className="study-target" style={target(800, 204, 320, 240)}
                            aria-label={step === 2 ? labels.overview : labels.window}
                            title={step === 2 ? labels.overview : labels.window}
                            onClick={() => onStep(step === 2 ? 0 : 2)} />}
                    </>
                )}
            </div>
            <div className="study-dust" aria-hidden="true">
                {dust.map((style, i) => <i key={i} style={style} />)}
            </div>
        </div>
    );
}
