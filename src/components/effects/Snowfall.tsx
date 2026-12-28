import { memo, useEffect, useRef, useState } from 'react';
import { useDeviceOrientation } from '../../hooks/useDeviceOrientation';
import { hasMotionPermissionAPI, requestMotionPermission } from '../../types/device-events';
import {
    getOptimalFlakeCount, SNOW_BONUS_COUNT, BONUS_SNOW_CLEANUP_MS,
    SHAKE_MAGNITUDE_THRESHOLD, SHAKE_DEBOUNCE_MS,
} from '../../config';

function makeSnow(count: number, burst = false) {
    return Array.from({ length: count }, (_, i) => {
        const crystal = i % 5 === 0;
        const size = crystal ? 12 + Math.random() * 9 : 2 + Math.random() * 4;
        const duration = (14 + Math.random() * 10) / (burst ? 1.5 : 1);
        return (
            <i key={i} className={crystal ? 'crystal' : undefined} style={{
                left: `${Math.random() * 100}%`,
                width: size,
                height: size,
                opacity: 0.35 + Math.random() * 0.6,
                animationDuration: `${duration}s`,
                animationDelay: `${Math.random() * (burst ? 2 : -duration)}s`,
            }} />
        );
    });
}

export default memo(function Snowfall() {
    const layer = useRef<HTMLDivElement>(null);
    useDeviceOrientation(layer);
    const [snow] = useState(() => makeSnow(getOptimalFlakeCount()));
    const [burst, setBurst] = useState<React.ReactNode>(null);

    useEffect(() => {
        if (!('DeviceMotionEvent' in window)) return;
        let disposed = false;
        let lastShake = 0;
        let timer: number;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

        function handleMotion(e: DeviceMotionEvent) {
            const acc = e.accelerationIncludingGravity;
            if (!acc || acc.x === null || acc.y === null || acc.z === null || reduced.matches) return;
            const now = Date.now();
            if (now - lastShake < SHAKE_DEBOUNCE_MS ||
                Math.hypot(acc.x, acc.y, acc.z) <= SHAKE_MAGNITUDE_THRESHOLD) return;

            lastShake = now;
            // A new shake replaces the previous burst, keeping the layer bounded.
            setBurst(<div key={now} className="snow-burst">{makeSnow(SNOW_BONUS_COUNT, true)}</div>);
            clearTimeout(timer);
            timer = window.setTimeout(() => setBurst(null), BONUS_SNOW_CLEANUP_MS);
        }

        async function listen() {
            if (hasMotionPermissionAPI() && await requestMotionPermission() !== 'granted') return;
            if (!disposed) window.addEventListener('devicemotion', handleMotion);
        }
        listen().catch(() => { /* Shake is optional. */ });
        return () => {
            disposed = true;
            window.removeEventListener('devicemotion', handleMotion);
            clearTimeout(timer);
        };
    }, []);

    return <div ref={layer} className="snow" aria-hidden="true">{snow}{burst}</div>;
});
