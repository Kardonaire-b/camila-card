/**
 * BottomNav Component
 * Fixed bottom navigation bar with page icons and labels
 */

import { memo, useMemo, useCallback } from 'react';
import { Home as HomeIcon, Mail, BookOpen, Calendar } from 'lucide-react';
import type { Translations } from '../../translations/translations';
import type { Page } from '../../App';

interface BottomNavProps {
    /** Translation strings */
    t: Translations;
    /** Current active page key */
    page: Page;
    /** Navigation callback */
    onNavigate: (key: Page) => void;
}

/** Navigation item configuration */
interface NavItem {
    key: Page;
    label: string;
    icon: React.ReactNode;
}

/** Icon components - memoized to prevent re-renders */
const NavIcons = {
    home: <HomeIcon className="h-5 w-5" strokeWidth={1.5} />,
    lighthouse: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
            <path d="M5 21h14M7 21l2-11h6l2 11M7 10h10M9 10V6h6v4M8 6l4-4 4 4M6 6L2 4m4 4-4 1m16-3 4-2m-4 4 4 1M12 14v1m0 4v2" />
        </svg>
    ),
    letter: <Mail className="h-5 w-5" strokeWidth={1.5} />,
    history: <BookOpen className="h-5 w-5" strokeWidth={1.5} />,
    schedule: <Calendar className="h-5 w-5" strokeWidth={1.5} />,
} as const;

/** Individual nav button - memoized */
const NavButton = memo(function NavButton({
    item,
    isActive,
    onNavigate,
}: {
    item: NavItem;
    isActive: boolean;
    onNavigate: (key: Page) => void;
}) {
    const handleClick = useCallback(() => onNavigate(item.key), [onNavigate, item.key]);

    return (
        <button
            onClick={handleClick}
            className={`flex flex-col items-center rounded-xl min-w-0 py-2 text-[11px] min-[375px]:text-xs ${isActive
                ? "ice-selected"
                : "text-[var(--ink)]/80 hover:bg-white/15"
                }`}
            aria-current={isActive ? "page" : undefined}
            aria-label={item.label}
        >
            {item.icon}
            <span className="mt-1 leading-none">{item.label}</span>
        </button>
    );
});

export default function BottomNav({ t, page, onNavigate }: BottomNavProps) {
    // Memoize items array to prevent recreation on each render
    const items: NavItem[] = useMemo(() => [
        { key: "home", label: t.navHome, icon: NavIcons.home },
        { key: "lighthouse", label: t.navLighthouse, icon: NavIcons.lighthouse },
        { key: "letter", label: t.navLetter, icon: NavIcons.letter },
        { key: "history", label: t.navHistory, icon: NavIcons.history },
        { key: "schedule", label: t.navSchedule, icon: NavIcons.schedule },
    ], [t.navHome, t.navLighthouse, t.navLetter, t.navHistory, t.navSchedule]);

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-10">
            <div className="mx-auto max-w-md px-4" style={{ paddingBottom: "calc(16px + env(safe-area-inset-bottom,0))" }}>
                <div className="bottom-nav-glass soft-card grid grid-cols-5 gap-1 rounded-2xl p-2">
                    {items.map(it => (
                        <NavButton
                            key={it.key}
                            item={it}
                            isActive={page === it.key}
                            onNavigate={onNavigate}
                        />
                    ))}
                </div>
            </div>
        </nav>
    );
}
