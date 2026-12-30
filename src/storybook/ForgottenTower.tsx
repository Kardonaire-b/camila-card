import { memo, type CSSProperties } from 'react';
import { ValleySky, Hill } from './TowerHill';
import { randomSource } from './landscape';
import './study.css';
import './tower.css';

const random = randomSource(246);
const drizzle = Array.from({ length: 260 }, () =>
    `M${Math.round(random() * 2690 - 1345)} ${Math.round(random() * 2000 - 1170)}l-6 22`,
).join('');
const lights = Array.from({ length: 25 }, () => ({
    x: Math.round(random() * 1250 - 625), y: Math.round(random() * 428 + 135),
    r: 1 + random() * 2.2, delay: -8 * random() + 's',
}));

const Thicket = memo(function Thicket({ width, height }: { width: number; height: number }) {
    return (
        <>
            <defs>
                <linearGradient id="tower-bark">
                    <stop stopColor="#020c20" /><stop offset=".73" stopColor="#07182c" /><stop offset="1" stopColor="#19384b" />
                </linearGradient>
                <g id="tower-twig" fill="#09192d">
                    <path d="M0 0Q52 10 113-16Q86-1 38 4L74 13 33 8Z" />
                    <path d="M26 2Q6-21 36-43Q44-30 26 2Q47-49 66-37Q63-15 26 2M48 3Q65-25 83-19Q78-6 48 3M70-4Q87-33 100-27Q99-15 70-4M92-8Q118-31 145-23Q125-6 92-8" />
                    <path d="M15 4Q48 12 17 42Q10 25 15 4M42 6Q63 12 61 39Q38 28 42 6M65-1Q91 0 101 21Q82 25 65-1M94-10Q116-8 126 5Q107 10 94-10" />
                </g>
                <g id="hill-trunk">
                    <path fill="url(#tower-bark)" d="M-479 1610V-1600H-237Q-149-422-73-278L-58-377-32-286Q-88-90 15-16Q47-54 89-131L75-232 93-213 104-150 142-192 199-244 181-214 124-127 110-67 178-97 224-156 209-112 263-116 180-61 80-8 44 76C99 233-58 315 40 452Q135 510 204 512Q126 549 55 521L142 603 15 559 65 686 55 1600Z" />
                    <path d="M-47-111Q-45-40 24 35L83-60 41 66Q65 170 25 233Q46 92 4 45Q-55-1-47-111M8 213Q-13 440 49 472L129 510Q60 500 12 460Q-50 395 8 213" fill="#2b4752" opacity=".51" />
                    <path d="M42-26Q75-22 132-63L183-71 306-45 334-49 306-32 182-58 150-44 220-8 165-21 108-24 56 15Z" fill="#081629" />
                    {[[172,-86,-14],[213,-111,-27],[264,-54,-8],[298,-40,14],[175,-24,25],[93,-193,-46],[134,-190,-13],[40,456,25],[89,-15,57],[24,11,20]].map(([x, y, r]) => (
                        <use key={x} href="#tower-twig" transform={`translate(${x} ${y}) rotate(${r}) scale(.81)`} />
                    ))}
                    <path d="M57-4Q118 24 104 83Q89 124 117 142M189-50Q226-4 205 16Q187 34 202 77" fill="none" stroke="#081628" strokeWidth="4" />
                    <use href="#tower-twig" transform="translate(101 58) rotate(77) scale(.52)" />
                    <use href="#tower-twig" transform="translate(210 3) rotate(94) scale(.48)" />
                    <g fill="#0d2236">
                        <use href="#hill-fir" transform="translate(-3 634) rotate(13) scale(1.7)" />
                        <use href="#hill-fir" transform="translate(100 649) scale(1.09)" />
                        <use href="#hill-fir" transform="translate(167 670) scale(.74)" />
                    </g>
                    <path fill="#061224" d="M-720 290Q-312 396 51 467Q213 532 504 810L527 1760H-716Z" />
                </g>
            </defs>
            {[-1, 1].map(side => (
                <g key={side} transform={`translate(${side * width * .413} ${side > 0 ? -143 : -194}) scale(${-side * Math.min(1.23, width / 1530)} ${Math.max(.87, height / 1100)})`}>
                    <g className="tower-branches"><use href="#hill-trunk" /></g>
                </g>
            ))}
        </>
    );
});

interface TowerProps {
    aspect: number;
    step: number;
    hidden: boolean;
    onStep: (step: number) => void;
    open: boolean;
    toggleDoor: () => void;
    labels: Record<'approach' | 'inspect' | 'climb' | 'enterTower' | 'closeTower', string>;
}

function TowerAction({ step, hidden, open, toggleDoor, labels, onStep, style }: Omit<TowerProps, 'aspect'> & { style: CSSProperties }) {
    const door = step === 3;
    const action = [labels.approach, labels.inspect, labels.climb, open ? labels.closeTower : labels.enterTower][step];
    return (
        <button className="study-target" title={action} aria-label={action} hidden={hidden}
            aria-expanded={door ? open : undefined} style={style}
            onClick={() => door ? toggleDoor() : onStep(step + 1)} />
    );
}

export default function ForgottenTower({ aspect, step, hidden, onStep, labels, open, toggleDoor }: TowerProps) {
    const height = Math.max(900, 815 / aspect);
    const width = height * aspect;
    const stretch = Math.min(height / 920, 1.35);
    const [x, y, zoom] = [
        [-width * .106, 194, .62 * stretch],
        [-Math.min(110, width * .05), 201, stretch * .96],
        [0, -6, Math.min(2.58, width / 334)],
        [0, 409, Math.min(3.68, width / 190)],
    ][step];
    const style = {
        '--hill-camera': `translate(${-x * zoom}px, ${-y * zoom}px) scale(${zoom})`,
        '--hill-woods': `translate(${-x * .27}px, ${(201 - y) * .24}px) scale(${1 + (zoom - 1) * .09})`,
    } as CSSProperties;
    // The last target covers the lamp on the right as well as the door.
    const [targetX, targetY, w, h] = [
        [0, 151, 186, 460], [0, 50, 186, 323], [0, -6, 186, 143], [12, 417, 118, 112],
    ][step];
    return (
        <div className="study tower" data-page={step} style={style}>
            <svg aria-hidden="true" viewBox={`${-width / 2} ${-height * .395} ${width} ${height}`}>
                <g className="tower-woods">
                    <ValleySky moon={-Math.min(363, width * .304)} />
                </g>
                <g className="tower-hill"><Hill /></g>
                <g className="tower-thicket" fill="#102a40">
                    {[[-155,355,1.22],[-56,352,1.64],[23,345,1.01],[118,331,1.65],[190,349,1.27],[267,366,1.72],[342,330,.92]].map(([x,y,s]) => (
                        <use key={x} href="#hill-fir" transform={'translate(' + x + ' ' + y + ') scale(' + s + ')'} />
                    ))}
                </g>
                <g className="tower-veil">
                    <ellipse cx="155" cy="-1" rx="997" ry="326" fill="url(#hill-mist)" className="forest-fog" />
                    <ellipse cx="-77" cy="105" rx="824" ry="136" fill="url(#hill-mist)" />
                </g>
                <Thicket width={width} height={height} />
                <g className="tower-rain" stroke="#c4f2ff" strokeWidth="1.45">
                    <path d={drizzle} /><path d={drizzle} transform="translate(69 -115)" />
                </g>
                <g className="tower-fireflies">
                    {lights.map(({ x, y, r, delay }) => (
                        <g key={x} transform={`translate(${x} ${y})`}>
                            <g className="tower-firefly" style={{ animationDelay: delay }}>
                                <circle r={r * 7} fill="url(#lantern-aura)" />
                                <circle r={r} fill="#fffbbe" />
                            </g>
                        </g>
                    ))}
                </g>
            </svg>
            <TowerAction key={step} step={step} hidden={hidden} open={open} toggleDoor={toggleDoor} labels={labels} onStep={onStep}
                style={{
                    left: 50 + (targetX - x) * zoom / width * 100 + '%',
                    top: 39.5 + (targetY - y) * zoom / height * 100 + '%',
                    width: w * zoom / width * 100 + '%',
                    height: h * zoom / height * 100 + '%',
                }} />
        </div>
    );
}
