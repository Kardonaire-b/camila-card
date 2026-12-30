import { useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, List, X } from 'lucide-react';
import { translations, type Lang } from '../translations/translations';
import ru from './tale.ru.txt?raw';
import es from './tale.es.txt?raw';
import './taleReader.css';

function chapters(source: string) {
    const [, ...sections] = source.trim().split(/\r?\n(?=(?:[IVX]+|Эпилог|Epílogo)\. )/);
    return sections.map(section => {
        const [heading, ...paragraphs] = section.split(/\r?\n/).filter(Boolean);
        const [number, title] = heading.split('. ');
        return { heading, number, title, paragraphs };
    });
}

const book = { ru: chapters(ru), es: chapters(es) };

interface ReaderProps {
    fromEnding: boolean;
    lang: Lang;
    onToggleLang: () => void;
    onClose: () => void;
}

export default function TaleReader({ fromEnding, lang, onToggleLang, onClose }: ReaderProps) {
    const [index, setIndex] = useState(0);
    const dialog = useRef<HTMLDialogElement>(null);
    const body = useRef<HTMLElement>(null);
    const anchor = useRef<{ index: number; fraction: number } | null>(null);
    const t = translations[lang];
    const sections = book[lang];
    const chapter = sections[index];
    const next = sections[index + 1];

    useLayoutEffect(() => {
        const node = dialog.current!;
        node.showModal();
        return () => node.close();
    }, []);

    useLayoutEffect(() => {
        const page = body.current!;
        page.scrollTop = 0;
        page.focus({ preventScroll: true });
    }, [index]);

    // The original and the translation have matching paragraphs, even inside letters.
    function switchLanguage() {
        const page = body.current!;
        const top = page.getBoundingClientRect().top;
        const lines = Array.from(page.querySelectorAll('p'));
        const i = lines.findIndex(p => p.getBoundingClientRect().bottom > top);
        if (i >= 0 && page.scrollTop > 0) {
            const rect = lines[i].getBoundingClientRect();
            anchor.current = { index: i, fraction: (top - rect.top) / rect.height };
        }
        onToggleLang();
    }

    useLayoutEffect(() => {
        const page = body.current!;
        if (!anchor.current) return;
        const { index, fraction } = anchor.current;
        const rect = page.querySelectorAll('p')[index]?.getBoundingClientRect();
        if (rect) page.scrollTop += rect.top - page.getBoundingClientRect().top + fraction * rect.height;
        anchor.current = null;
    }, [lang]);

    return (
        <dialog className="tale-reader" ref={dialog} aria-label={t.taleTitle} lang={lang}
            onCancel={event => { event.preventDefault(); onClose(); }}
            onKeyDown={event => {
                event.stopPropagation();
                if (event.key === 'Escape') {
                    event.preventDefault();
                    onClose();
                }
            }}
            onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
            <div className="reader-page">
                <header>
                    <label className="reader-index">
                        <List size={18} aria-hidden="true" />{t.taleChapters}
                        <select aria-label={t.taleChapters} value={index} onChange={event => setIndex(Number(event.target.value))}>
                            {sections.map((section, i) => <option key={i} value={i}>{section.heading}</option>)}
                        </select>
                    </label>
                    <span className="reader-count">{index + 1} / {sections.length}</span>
                    <button onClick={switchLanguage} aria-label={lang === 'ru' ? t.a11y.switchToES : t.a11y.switchToRU}>
                        {lang === 'ru' ? 'ES' : 'RU'}
                    </button>
                    <button onClick={onClose} aria-label={t.taleClose}><X size={19} /></button>
                </header>
                <article ref={body} tabIndex={0} aria-labelledby="reader-title">
                    <div className="reader-copy">
                        {index === 0 && <div className="reader-front">
                            <h1>{t.taleTitle}</h1>
                            <em>{t.taleIntro}</em>
                        </div>}
                        <div className="reader-number">{next ? t.taleChapter + ' ' : ''}{chapter.number}</div>
                        <h2 id="reader-title" aria-live="polite">{chapter.title}</h2>
                        <div className="reader-rule" aria-hidden="true">✦</div>
                        {chapter.paragraphs.map((line, i) => <p key={i}>{line}</p>)}
                        <div className="reader-rule" aria-hidden="true">✦</div>
                        <button className="reader-forward" onClick={next ? () => setIndex(index + 1) : onClose}>
                            {next ? next.heading : fromEnding ? t.taleEnd : t.taleClose}<ChevronRight size={18} />
                        </button>
                    </div>
                </article>
                <footer>
                    <button disabled={!index} onClick={() => setIndex(index - 1)} aria-label={t.talePrevious}>
                        <ChevronLeft size={20} />
                    </button>
                    <span>{chapter.heading}</span>
                    <button disabled={!next} onClick={() => setIndex(index + 1)} aria-label={t.taleNext}>
                        <ChevronRight size={20} />
                    </button>
                </footer>
            </div>
        </dialog>
    );
}
