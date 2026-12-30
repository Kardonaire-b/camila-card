import { ArrowRight, BookOpen, Play } from 'lucide-react';
import type { Translations } from '../../translations/translations';
import { Signal, Valley } from '../../storybook/Epilogue';
import { enterForestFullscreen } from '../../storybook/fullscreen';
import '../../storybook/forest.css';
import '../../styles/tale.css';

export default function Tale({ t, onRead }: { t: Translations; onRead: () => void }) {
    function watch() {
        void enterForestFullscreen();
        location.replace('#forest');
    }

    return (
        <article className="tale-cover" aria-labelledby="tale-title">
            <svg className="tale-picture" viewBox="170 -65 1260 880" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
                <Valley width={1260} height={1060} distance={390} />
                <Signal distance={390} pass={0} />
            </svg>
            <div className="tale-cover-copy">
                <div className="tale-ornament" aria-hidden="true">✧ ✦ ✧</div>
                <h2 id="tale-title">{t.taleTitle}</h2>
                <p>{t.taleIntro}</p>
                <button className="tale-watch" onClick={watch}>
                    <Play size={16} fill="currentColor" aria-hidden="true" />
                    {t.taleView}
                </button>
                <button className="tale-read" onClick={onRead} aria-haspopup="dialog">
                    <BookOpen size={17} aria-hidden="true" />
                    {t.taleRead}
                    <ArrowRight size={15} aria-hidden="true" />
                </button>
            </div>
        </article>
    );
}
