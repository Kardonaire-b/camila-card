import { useRef, useEffect, useState, type PointerEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Snowflake } from 'lucide-react';
import type { Translations } from '../../translations/translations';
import { hapticPatterns } from '../../utils/haptic';

interface ScratchCardProps {
    t: Translations;
    children: React.ReactNode;
}

const REVEAL_THRESHOLD = 0.65;
const RADIUS = 20;
type Point = { x: number; y: number };

function drawFrost(ctx: CanvasRenderingContext2D, width: number, height: number) {
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#99d2f3');
    gradient.addColorStop(0.46, '#ecfcff');
    gradient.addColorStop(1, '#a7c6f0');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#ffffffad';
    for (let i = 0; i < 100; i++) {
        ctx.beginPath();
        ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 1.7, 0, Math.PI * 2);
        ctx.fill();
    }

    // Frost crystals are drawn onto the coating so they rub off with it.
    ctx.strokeStyle = '#ffffffb8';
    for (const [x, y, radius] of [[6, 16, 57], [width - 24, height - 8, 58], [width - 46, 27, 18], [52, height - 26, 23]]) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(radius, radius);
        ctx.lineCap = 'round';
        ctx.lineWidth = 0.06;
        ctx.beginPath();
        for (let arm = 0; arm < 6; arm++) {
            ctx.rotate(Math.PI / 3);
            ctx.moveTo(0, 0);
            ctx.lineTo(0, 1);
            ctx.moveTo(-0.22, 0.84);
            ctx.lineTo(0, 0.62);
            ctx.lineTo(0.22, 0.84);
        }
        ctx.stroke();
        ctx.restore();
    }
}

function erase(ctx: CanvasRenderingContext2D, from: Point | null, to: Point) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    if (from) {
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.lineWidth = RADIUS * 2;
        ctx.lineCap = 'round';
        ctx.stroke();
    } else {
        ctx.arc(to.x, to.y, RADIUS, 0, Math.PI * 2);
        ctx.fill();
    }
}

export default function ScratchCard({ t, children }: ScratchCardProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const maskRef = useRef<CanvasRenderingContext2D | null>(null);
    const [isRevealed, setIsRevealed] = useState(false);
    const [started, setStarted] = useState(false);
    const lastPos = useRef<Point | null>(null);
    const moveCount = useRef(0);
    const lastHaptic = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (isRevealed || !canvas) return;
        const { clientWidth: width, clientHeight: height } = canvas;
        const scale = Math.min(window.devicePixelRatio, 3);
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.scale(scale, scale);
        drawFrost(ctx, width, height);

        // Measure coverage on a small CPU canvas, never read the full-resolution artwork.
        const mask = document.createElement('canvas');
        mask.width = Math.ceil(width / 4);
        mask.height = Math.ceil(height / 4);
        const measure = mask.getContext('2d', { willReadFrequently: true });
        if (!measure) return;
        measure.scale(mask.width / width, mask.height / height);
        measure.fillRect(0, 0, width, height);
        maskRef.current = measure;
        return () => { maskRef.current = null; };
    }, [isRevealed]);

    function checkProgress() {
        const mask = maskRef.current;
        if (!mask) return;
        const { width, height } = mask.canvas;
        const pixels = mask.getImageData(0, 0, width, height).data;
        let cleared = 0;
        for (let i = 3; i < pixels.length; i += 4) cleared += 255 - pixels[i];
        if (cleared >= REVEAL_THRESHOLD * width * height * 255) setIsRevealed(true);
    }

    function scratch(e: PointerEvent<HTMLDivElement>) {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        const mask = maskRef.current;
        if (!canvas || !ctx || !mask || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const rect = canvas.getBoundingClientRect();
        const scale = ctx.getTransform().a;
        const point = {
            x: (e.clientX - rect.left) * canvas.width / (rect.width * scale),
            y: (e.clientY - rect.top) * canvas.height / (rect.height * scale),
        };
        erase(ctx, lastPos.current, point);
        erase(mask, lastPos.current, point);
        lastPos.current = point;

        const now = Date.now();
        if (now - lastHaptic.current > 50) {
            lastHaptic.current = now;
            hapticPatterns.tap();
        }
        if (++moveCount.current % 5 === 0) checkProgress();
    }

    return (
        <div className="relative w-full rounded-3xl overflow-hidden glass soft-card">
            <div className="p-5">{children}</div>
            <AnimatePresence>
                {!isRevealed && (
                    <motion.div
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0 cursor-pointer touch-none select-none"
                        onPointerDownCapture={e => {
                            e.stopPropagation();
                            if (!e.isPrimary || e.button !== 0) return;
                            e.currentTarget.setPointerCapture(e.pointerId);
                            setStarted(true);
                            scratch(e);
                        }}
                        onPointerMove={scratch}
                        onLostPointerCapture={() => {
                            lastPos.current = null;
                            checkProgress();
                        }}
                    >
                        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
                        {!started && (
                            <div className="absolute inset-0 flex flex-col gap-3 items-center justify-center pointer-events-none text-center text-sm font-semibold text-sky-950 px-8 text-balance">
                                <Snowflake size={36} strokeWidth={1.4} className="text-sky-700" />
                                {t.scratchHint}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
