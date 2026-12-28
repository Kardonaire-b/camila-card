import { Snowflake } from 'lucide-react';

/**
 * TopBar Component
 * Fixed header with app title and language toggle button
 */

interface TopBarProps {
    /** Display title text */
    title: string;
    /** Current language code (e.g., 'ru', 'es') */
    lang: string;
    /** Callback to toggle between languages */
    onToggleLang: () => void;
    /** Accessibility label for the language button */
    ariaLabel: string;
}

export default function TopBar({ title, lang, onToggleLang, ariaLabel }: TopBarProps) {
    return (
        <div className="fixed top-0 left-0 right-0 z-20">
            <div className="mx-auto max-w-md px-4" style={{ paddingTop: "calc(12px + env(safe-area-inset-top, 0))" }}>
                <div className="bottom-nav-glass soft-card festive-glow flex items-center justify-between rounded-2xl px-3 py-2">
                    <h1 className="flex items-center gap-2 text-sm sm:text-base font-semibold tracking-tight truncate">
                        <Snowflake className="text-[var(--accent)]" size={20} aria-hidden="true" />
                        {title}
                    </h1>
                    <button
                        onClick={onToggleLang}
                        className="ice-control rounded-xl px-3 py-1 text-xs sm:text-sm shrink-0"
                        aria-label={ariaLabel}
                    >
                        {lang.toUpperCase()}
                    </button>
                </div>
            </div>
        </div>
    );
}
