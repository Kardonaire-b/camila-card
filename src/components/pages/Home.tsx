/**
 * Home Page Component
 * Landing page with greeting card, scratch-to-reveal counter, and start button
 */

import { ArrowRight, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Translations } from '../../translations/translations';
import Card from '../ui/Card';
import ScratchCard from '../ui/ScratchCard';
import DaysCounter from '../ui/DaysCounter';

interface HomeProps {
    /** Translation strings */
    t: Translations;
    /** Callback when user clicks to start the experience */
    onStart: () => void;
}

export default function Home({ t, onStart }: HomeProps) {
    return (
        <div className="flex flex-col items-center gap-4">
            <motion.div
                className="w-full"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <Card festive className="w-full p-5 text-center">
                    <div aria-hidden="true" className="mb-2 flex items-center justify-center gap-2 text-[var(--accent)]">
                        <span className="h-px w-12 bg-gradient-to-l from-current to-transparent" />
                        <Heart size={15} fill="currentColor" />
                        <span className="h-px w-12 bg-gradient-to-r from-current to-transparent" />
                    </div>
                    <p className="font-serif text-[22px] leading-snug text-balance">{t.homeIntro}</p>
                    <p className="mt-2 text-sm text-[var(--ink)]/80">{t.homeSecret}</p>
                </Card>
            </motion.div>

            <ScratchCard t={t}>
                <DaysCounter t={t} />
            </ScratchCard>

            <motion.button
                onClick={onStart}
                whileTap={{ scale: 0.97 }}
                whileHover={{ scale: 1.02 }}
                className="ice-selected flex items-center gap-3 rounded-2xl border border-white/40 px-6 py-3 font-semibold"
                aria-label={t.homeOpen}
            >
                {t.homeOpen} <ArrowRight size={18} aria-hidden="true" />
            </motion.button>
        </div>
    );
}
