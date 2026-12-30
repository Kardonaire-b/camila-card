// Called directly by the entry button so the browser still has user activation.
export async function enterForestFullscreen() {
    try {
        await document.documentElement.requestFullscreen();
        const orientation = screen.orientation as ScreenOrientation & {
            lock?: (mode: 'landscape') => Promise<void>;
        };
        if (document.fullscreenElement && matchMedia('(pointer: coarse)').matches) {
            await orientation?.lock?.('landscape');
        }
    } catch {
        // Fullscreen and orientation lock are independently optional.
    }
}

export function leaveForestFullscreen() {
    if (document.fullscreenElement) {
        void document.exitFullscreen().catch(() => {});
    }
    // Leaving fullscreen also releases the fullscreen orientation lock.
}
