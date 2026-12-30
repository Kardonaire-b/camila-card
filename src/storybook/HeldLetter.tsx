import { memo } from 'react';
import type { Lang } from '../translations/translations';
import { confessionText } from './confessionText';
import { Stationery } from './Stationery';
import Paws from './Paws';

function Teardrop() {
    return (
        <g transform="translate(482 358) scale(.78)">
            <defs>
                <linearGradient id="teardrop" x2=".41" y2="1">
                    <stop stopColor="#e1f9ff" /><stop offset=".36" stopColor="#9dc4e6" stopOpacity=".51" />
                    <stop offset=".72" stopColor="#678bb6" stopOpacity=".73" /><stop offset="1" stopColor="#ecffff" />
                </linearGradient>
            </defs>
            <g className="reading-drop">
                <path d="M0-32C-3-21-14-12-14 0A14 14 0 0 0 14 0C14-12 3-21 0-32" fill="url(#teardrop)" stroke="#eaffff" />
                <path d="M-9-3Q-9-7-5-12" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
            </g>
            <ellipse className="reading-ripple" rx="26" ry="22" fill="none" stroke="#fff7d2" strokeWidth="2" />
            <g className="reading-bead">
                <path d="M-19 2Q-23-8-10-13Q0-19 10-12Q24-9 20 4Q17 16 4 14Q-15 19-19 2Z"
                    fill="#b07446" fillOpacity=".25" stroke="#a36a3c" strokeOpacity=".45" />
                <ellipse className="reading-shine" rx="14" ry="11" fill="url(#teardrop)" />
            </g>
        </g>
    );
}

export default memo(function HeldLetter({ lang }: { lang: Lang }) {
    const words = confessionText[lang];
    const opening = words.closeness.split(lang === 'ru' ? / (?=ничего,|чтобы )/ : / (?=igual )/);
    return (
        <svg className="reading-sheet" viewBox="0 0 600 460" aria-hidden="true">
            <Stationery />
            <g fill="#312940" fontFamily="'Segoe Print', Georgia, serif" fontStyle="italic" fontSize="24">
                {opening.map((line, i) => (
                    <text key={line} x="68" y={84 + i * 35}>{line}</text>
                ))}
                <text x="68" y="202">{words.thought}</text>
                {words.home.map((line, i) => (
                    <text key={line} x="68" y={251 + i * 37}>{line}</text>
                ))}
                <text x="300" y="356" textAnchor="middle" fill="#942734" fontSize="39">{words.last}</text>
            </g>
            <Teardrop />
            <Paws />
        </svg>
    );
});
