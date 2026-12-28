/**
 * Lighthouse Page Component
 * Interactive lighthouse scene with time-of-day controls and audio
 */

import { useState, useEffect, useRef } from 'react';
import type { Translations } from '../../translations/translations';
import type { Horizon } from '../../config';
import LighthouseSVG from '../svg/LighthouseSVG';
import Card from '../ui/Card';
import { Music2, Pause, Sunrise, Sun, Sunset, Moon } from 'lucide-react';
import songUrl from '../../assets/audio/melody.mp3';

interface LighthouseProps {
    /** Translation strings */
    t: Translations;
    /** Current time of day */
    horizon: Horizon;
    /** Callback to change time of day */
    setHorizon: (h: Horizon) => void;
}

export default function Lighthouse({ t, horizon, setHorizon }: LighthouseProps) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setPlaying] = useState(false);

    useEffect(() => {
        return () => {
            audioRef.current?.pause();
            audioRef.current = null;
        };
    }, []);

    const toggleAudio = async () => {
        const a = audioRef.current ??= new Audio(songUrl);
        a.loop = true;
        a.volume = 0.9;
        try {
            if (a.paused) { await a.play(); setPlaying(true); }
            else { a.pause(); setPlaying(false); }
        } catch {
            // Silent fail - audio errors should not affect UX
        }
    };

    return (
        <div className="space-y-4">
            <Card className="p-5">
                <h2 className="mb-2 text-xl font-semibold text-[var(--ink)]">{t.lighthouseTitle}</h2>
                <p className="text-[var(--ink)]/90">{t.lighthouseCopy}</p>
            </Card>

            <Card className="overflow-hidden p-3">
                <div className="relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-2xl">
                    <LighthouseSVG horizon={horizon} label={t.lighthouseTitle} />

                    <button
                        onClick={toggleAudio}
                        className="absolute right-2 top-2 grid size-10 place-items-center rounded-full border border-white/50 bg-slate-950/50 text-white shadow hover:bg-slate-950/70"
                        aria-label={isPlaying ? t.a11y.pauseMelody : t.a11y.playMelody}
                        title={isPlaying ? t.a11y.pauseMelody : t.a11y.playMelody}
                    >
                        {isPlaying ? <Pause size={18} /> : <Music2 size={18} />}
                    </button>
                </div>

                <div className="mt-3 grid grid-cols-4 gap-1">
                    {([
                        ['dawn', t.horizonDawn, Sunrise],
                        ['day', t.horizonDay, Sun],
                        ['sunset', t.horizonSunset, Sunset],
                        ['night', t.horizonNight, Moon],
                    ] as const).map(([value, label, Icon]) => (
                        <button
                            key={value}
                            onClick={() => setHorizon(value)}
                            className={`flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-xs min-[400px]:text-sm ${horizon === value ? 'ice-selected' : 'ice-control'}`}
                            aria-pressed={horizon === value}
                        >
                            <Icon size={18} aria-hidden="true" />
                            {label}
                        </button>
                    ))}
                </div>

                <p className="mt-3 text-center text-sm text-[var(--ink)]/80">{t.horizonHint}</p>
            </Card>
        </div>
    );
}
