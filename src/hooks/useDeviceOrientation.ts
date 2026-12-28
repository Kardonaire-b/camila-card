import { useEffect, type RefObject } from 'react';
import { hasOrientationPermissionAPI, requestOrientationPermission } from '../types/device-events';
import { SNOW_PARALLAX_AMOUNT } from '../config';

/** Move the entire snow layer once per frame, without re-rendering the flakes. */
export function useDeviceOrientation(layer: RefObject<HTMLDivElement | null>) {
    useEffect(() => {
        if (!('DeviceOrientationEvent' in window)) return;
        let disposed = false;
        let frame = 0;
        let x = 0;
        let y = 0;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        const clamp = (value: number) => Math.max(-45, Math.min(45, value)) / 45;

        function handleOrientation(e: DeviceOrientationEvent) {
            if (reduced.matches || e.gamma === null || e.beta === null) return;
            x += (clamp(e.gamma) * SNOW_PARALLAX_AMOUNT - x) * 0.15;
            y += (clamp(e.beta - 45) * SNOW_PARALLAX_AMOUNT / 2 - y) * 0.15;
            if (frame) return;
            frame = requestAnimationFrame(() => {
                frame = 0;
                if (layer.current) layer.current.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
            });
        }

        async function listen() {
            if (hasOrientationPermissionAPI() && await requestOrientationPermission() !== 'granted') return;
            if (!disposed) window.addEventListener('deviceorientation', handleOrientation);
        }
        listen().catch(() => { /* Snow still falls without tilt access. */ });
        return () => {
            disposed = true;
            window.removeEventListener('deviceorientation', handleOrientation);
            cancelAnimationFrame(frame);
        };
    }, [layer]);
}
