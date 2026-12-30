// Reproducible geometry, shared by every visit and every camera position.
export function randomSource(seed: number) {
    return () => {
        seed = Math.imul(1664525, seed) + 1013904223 | 0;
        return (seed >>> 0) / 4294967296;
    };
}

const round = Math.round;

// Each spruce is a single silhouette of overlapping, slightly drooping boughs.
// The origin is the foot of the trunk and the drawing is 300 units high.
export function pine(seed: number, tiers: number) {
    const random = randomSource(seed);
    let d = '';
    for (let i = 0; i < tiers; i++) {
        const t = (i + 0.3) / tiers;
        for (const sign of [-1, 1]) {
            const y = -300 + round(t * 255 + random() * 6);
            const reach = sign * (6 + Math.pow(t, .78) * (36 + random() * 26));
            const drop = 10 + reach * sign * (.28 + random() * .38);
            const points = 4 + round(t * 7);
            d += `M0 ${y}`;
            for (let j = 1; j <= points; j++) {
                const part = j / points;
                const x = reach * part;
                const end = y + drop * Math.pow(part, .76);
                const tip = 2 + random() * 6;
                d += `L${round(x + sign * tip)} ${round(end - tip * .3)} ${round(x)} ${round(end + 1)}`;
            }
            for (let j = points; j > 0; j--) {
                const part = j / points;
                const x = reach * part;
                const end = y + drop * Math.pow(part, .64) + (1 - part) * 16;
                d += `L${round(x + sign * (random() * 6))} ${round(end + 4 + random() * 9)} ${round(x - sign * 4)} ${round(end)}`;
            }
            d += `L0 ${y + 22}Z`;
        }
    }
    return d;
}

// Overlapping crowns form one silhouette per ridge. Only the outer boughs need detail.
export function ridge(seed: number, height: number, floor: (x: number) => number, left = -500, right = 2120) {
    const random = randomSource(seed);
    let d = `M${left} 1200`;
    for (let x = left; x < right;) {
        const y = round(floor(x));
        const h = height * (.32 + random() * .57 + .12 * Math.sin(x / 14));
        const w = Math.max(3.5, h * (.2 + random() * .17));
        const tiers = Math.max(4, round(h / 2.7));
        const lean = (random() - .5) * w * .42;
        const fullness = .37 + random() * .37;
        let crown = `L${round(x + lean)} ${round(y - h)}`;
        for (let tier = 1; tier <= tiers; tier++) {
            const depth = tier / tiers;
            const center = x + lean * (1 - depth);
            const radius = w * depth ** fullness;
            for (const sign of [-1, 1]) {
                const reach = sign * radius * (.72 + random() * .48);
                const edge = round(y - h * (1 - depth) + random() * 2);
                const tip = `L${round(center + reach)} ${edge}`;
                const notch = `L${round(center + reach * .61)} ${edge - 1}`;
                crown = sign < 0 ? notch + tip + crown : crown + tip + notch;
            }
        }
        d += crown;
        x += round(w * (.7 + random() * .6));
    }
    return d + 'V1200Z';
}

export function stars(seed: number, count: number, dust = false) {
    const random = randomSource(seed);
    let d = '';
    for (let i = 0; i < count; i++) {
        const x = round(random() * 2400 - 400);
        const scatter = random() + random() + random() - 1.5;
        const y = dust ? 215 - (x - 620) * .48 + scatter * 114 : random() * 780 - 330;
        d += `M${x} ${round(y)}h.1`;
    }
    return d;
}

export function glints(seed: number, count: number, bright: boolean) {
    const random = randomSource(seed);
    let d = '';
    for (let i = 0; i < count; i++) {
        const z = random() ** 2;
        const x = 811 + (random() - .5) * (bright ? 65 + z * 80 : 500);
        d += `M${round(x)} ${round(493 + z * 260)}h${round((1 + z * 3) * (1 + random() * 13))}`;
    }
    return d;
}

export function meadow(seed: number) {
    const random = randomSource(seed);
    let d = '';
    for (let i = 0; i < 180; i++) {
        const x = round(random() * 280 - 134);
        if (x > -6 && x < 38) continue;
        const y = round(3 + Math.max(0, x - 40) * .17 + random() * 9);
        const h = round(random() * 7 + 2);
        const tilt = round(10 * random() - 4);
        d += `M${x} ${y}q0 -${h / 2} ${tilt} -${h}l${2 - tilt} ${h}z`;
    }
    return d;
}
