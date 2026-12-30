import './storyNote.css';

// The first question travels on a single folded sheet. The red thread comes later.
export function FoldedNote() {
    return (
        <g>
            <path fill="#9a6039" stroke="#743f35" strokeWidth="2" d="M-65-37L64-39L66 40L-66 42Z" />
            <path fill="#ffdd99" d="M-65-37L64-39L65 36L-65 40Z" />
            <path fill="#e6a966" d="M-64-13L55 39L64 39L64-20Z" />
            <path fill="#fff1c5" stroke="#c48248" strokeWidth="1.5" d="M-66-40L65-40L64 20L-65-16Z" />
            <path d="M-55-23V-32H53V6M-55 4V31H29" fill="none" stroke="#ca8752" strokeWidth="1.6" />
            <path d="M-35 0Q-34 12-25 13Q-34 14-35 26Q-36 14-45 13Q-36 12-35 0" fill="#ab6437" />
        </g>
    );
}

export function Envelope() {
    return (
        <>
            <defs>
                <radialGradient id="note-glow">
                    <stop stopColor="#fff7a0" /><stop offset=".22" stopColor="#ffbf49" stopOpacity=".9" />
                    <stop offset=".56" stopColor="#fe9122" stopOpacity=".42" /><stop offset="1" stopColor="#fb5d13" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="note-paper" x2=".2" y2="1">
                    <stop stopColor="#fffde3" /><stop offset=".58" stopColor="#ffe6ac" /><stop offset="1" stopColor="#e3a268" />
                </linearGradient>
            </defs>
            <ellipse cy="5" rx="126" ry="86" fill="url(#note-glow)" className="forest-fire" />
            <path d="M-66-36H66V42H-66Z" fill="#69312b" stroke="#73362d" strokeWidth="3" />
            <rect x="-66" y="-40" width="132" height="80" rx="3" fill="url(#note-paper)" />
            <path fill="#ffe1a4" stroke="#cd8651" d="M-66 39L-1-10 66 39Z" />
            <path fill="#c5804f" d="M-66-36L-1 15 66-36V-39H-66Z" />
            <path fill="#fff6ce" d="M-66-40L-1 9 66-40Z" />
            <g fill="none" stroke="#b6242a" strokeWidth="3" strokeLinecap="round">
                <path d="M-66-5Q0 0 66 0M-66 1Q-3-3 66 5M6-39Q-3-8-2 40" />
                <path d="M0 0C-39-29-43 4 0 0C28-32 42-7 0 0Q-13 25-30 23M0 0Q13 21 25 17" />
            </g>
            <circle r="4.6" fill="#f15e39" stroke="#8d1828" strokeWidth="2" />
        </>
    );
}

interface NoteProps {
    question: string;
    answer?: string;
    turned?: boolean;
    action: string;
    hidden: boolean;
    onClick: () => void;
}

export function StoryNote({ question, answer, turned, action, hidden, onClick }: NoteProps) {
    return (
        <button className="story-note" data-turned={turned || undefined} title={action} aria-label={action}
            aria-describedby={turned ? 'note-answer' : 'note-question'}
            disabled={hidden} onClick={onClick}>
            <span className="story-sheet">
                <svg viewBox="0 0 600 320" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                        <radialGradient id="vellum" cx=".48" cy=".4" r=".72">
                            <stop stopColor="#fffde7" /><stop offset=".63" stopColor="#fff1c7" />
                            <stop offset="1" stopColor="#e7b978" />
                        </radialGradient>
                    </defs>
                    <path fill="#b27744" d="M12 16L586 8 595 306 11 319Z" />
                    <path fill="url(#vellum)" d="M7 7L590 3 593 85 589 87 593 95 596 304 390 305 382 301 377 306 11 312 5 89 9 82 5 74Z" />
                    <path fill="none" stroke="#ba793e" strokeWidth="1.6" d="M261 29H41Q40 46 25 46L29 271Q46 271 46 290L554 284Q554 266 574 266L571 43Q554 43 554 26H339" />
                    <path d="M300 6Q301 27 318 28Q302 29 300 51Q299 29 282 28Q299 26 300 6M273 21l4 7-4 6-4-6Zm54-1 4 7-4 6-4-6Z" fill="#a6582f" />
                </svg>
                <span id="note-question" aria-hidden={turned}>{question}</span>
                {answer && <span id="note-answer" aria-hidden={!turned}>{answer}</span>}
            </span>
        </button>
    );
}
