import { memo } from 'react';
import StarNote from './StarNote';
import { TeaCup, TeaPaint } from './TeaCup';

function BlueCandle() {
    return (
        <g transform="translate(-592 86)">
            <defs>
                <linearGradient id="cups-blue">
                    <stop stopColor="#182954" /><stop offset=".29" stopColor="#3578ac" />
                    <stop offset=".62" stopColor="#81cbe1" /><stop offset="1" stopColor="#3a4683" />
                </linearGradient>
            </defs>
            <ellipse cy="5" rx="92" ry="18" fill="#301525" opacity=".81" />
            <circle cy="-200" r="174" className="study-glow" fill="url(#beam-glow)" />
            <path fill="url(#cups-brass)" stroke="#9e512c" strokeWidth="3" d="M-68-3Q-59-22-18-21L-14-56Q-55-52-58-77H58Q56-54 14-56L17-21Q59-22 68-3Q54 13-68-3" />
            <ellipse cy="-76" rx="58" ry="11" stroke="#f7bd68" strokeWidth="3" fill="#6b332a" />
            <path d="M-29-169H29V-76Q1-65-29-76Z" fill="url(#cups-blue)" />
            <path fill="#aee0e5" d="M-29-169Q-26-181 0-176Q36-181 29-157V-134Q22-126 21-138L18-154Q14-158 14-146V-106Q6-95 6-112L4-158Q-7-164-11-152Q-18-148-20-162L-29-154Z" />
            <path d="M0-170L2-186" stroke="#331525" strokeWidth="4" />
            <g transform="translate(0 -179)">
                <circle cy="-17" r="72" fill="url(#beam-glow)" opacity=".52" />
                <g className="study-flame">
                    <path d="M1 2Q-25-6-10-32Q1-47-1-61C2-44 37-9 1 2" fill="#fff387" stroke="#ff9c29" strokeWidth="3" />
                    <path fill="#fffde0" d="M0 1Q-13-4 0-32Q17-1 0 1" />
                </g>
            </g>
        </g>
    );
}

function Letters() {
    return (
        <g className="cups-letters" transform="translate(535 83)">
            <ellipse cy="5" rx="165" ry="23" fill="#33142a" opacity=".77" />
            {[8,-3,5,1,-5].map((angle,i) => (
                <g key={angle} transform={`translate(0 ${-i * 7}) scale(1 .42) rotate(${angle})`}>
                    <path d="M-113-61H113V61H-113Z" fill="#f8cf8e" stroke="#8f4c36" strokeWidth="4" />
                    <path d="M-111-60L0 30 112-60Z" fill="#ffe8b7" stroke="#b8754b" strokeWidth="3" />
                </g>
            ))}
            <path d="M-24-58L-25 28M-108-25H113" stroke="#a21e3a" strokeWidth="8" />
            <path d="M-24-25C-114-56-58-74-24-25C-15-72 60-42-24-25Q-11-16 24-11M-24-25Q-56-4-89-13" fill="none" stroke="#a8253c" strokeWidth="5" />
            <circle cx="-24" cy="-25" r="7" fill="#d83d46" />
            <g transform="translate(49 -72) scale(.8 .73)"><StarNote /></g>
            <g transform="translate(-197 4)">
                <ellipse rx="62" ry="10" fill="#371725" opacity=".6" />
                <path d="M-47-7Q-39-36-11-34Q22-36 29-12Q23 1-5 2Q-52 6-47-7" fill="url(#cups-opal)" stroke="#ffce92" />
                <path d="M-42-9Q-30-38 9-29Q-18-28-42-9" fill="#d7fff2" />
                <use href="#reply-star" transform="translate(-16 -13) scale(.86)" fill="#ffefaf" />
                <use href="#reply-star" transform="translate(0 -18) scale(.5)" fill="#fffbda" />
                <ellipse cx="35" cy="-4" rx="21" ry="11" fill="#8c3c4c" stroke="#f8a96a" />
            </g>
        </g>
    );
}

export default memo(function TeaSill() {
    return (
        <>
            <defs>
                <TeaPaint />
                <linearGradient id="porcelain-rose">
                    <stop stopColor="#ffc778" /><stop offset=".17" stopColor="#eb9984" />
                    <stop offset=".56" stopColor="#b74261" /><stop offset=".89" stopColor="#692041" /><stop offset="1" stopColor="#b25460" />
                </linearGradient>
                <linearGradient id="cups-inside" x2="0" y2="1">
                    <stop stopColor="#793348" /><stop offset=".64" stopColor="#c97b6c" /><stop offset="1" stopColor="#f5bb8c" />
                </linearGradient>
                <radialGradient id="cups-opal" cx=".33" cy=".22" r=".81">
                    <stop stopColor="#abe7d1" /><stop offset=".55" stopColor="#357f94" /><stop offset="1" stopColor="#313053" />
                </radialGradient>
                <radialGradient id="cups-wood" gradientUnits="userSpaceOnUse" r="889" cx="0" cy="80" gradientTransform="translate(0 50) scale(1 .4)">
                    <stop stopColor="#ffcc80" /><stop offset=".53" stopColor="#c46d43" /><stop offset="1" stopColor="#55223a" />
                </radialGradient>
                <linearGradient id="cups-lip" x2="0" y2="1">
                    <stop stopColor="#592336" /><stop offset=".32" stopColor="#9f4433" /><stop offset=".52" stopColor="#481929" /><stop offset="1" stopColor="#1c0e25" />
                </linearGradient>
                <g id="cups-glaze">
                    <path fill="none" stroke="#ffe8ae" strokeLinecap="round" strokeWidth="2" d="M-94 4Q-65 20 39 17M-73-94Q-47-106 17-104M-75-80Q-53-70-10-70M-29 0Q1 6 27 0" />
                    <path fill="#ffefce" opacity=".48" d="M-65-65L-56-62Q-55-48-44-32Q-61-41-65-65M43-28Q56-38 62-54Q58-32 43-28" />
                    <g fill="#ffd696">
                        <use href="#reply-star" transform="translate(-37 -50) scale(.43)" />
                        <use href="#reply-star" transform="translate(35 -45) scale(.53)" />
                        <circle cx="26" cy="-34" r="1.7" /><circle cx="-34" cy="-36" r="1.5" />
                    </g>
                </g>
            </defs>
            <path fill="#24132a" d="M-2070 38H2070V2800H-2070Z" />
            <path fill="url(#cups-lip)" d="M-2070 51H2070V211H-2070Z" />
            <path fill="url(#cups-wood)" stroke="#ec9e54" strokeWidth="4" d="M-2070 38H2070V139H-2070Z" />
            <path d="M-1190 60H1250M-1155 113H1110M-1240 157H1231M-162 38L-183 138M315 38L361 138M-703 38L-805 138" stroke="#47172c" fill="none" strokeWidth="3" opacity=".5" />
            <path d="M-696 131Q-414 119-182 128M-125 49Q110 41 321 52M-539 71L-307 69M460 123Q612 115 880 129M-137 101Q-22 97 126 104" stroke="#ffdb92" fill="none" opacity=".63" strokeWidth="2" />
            <BlueCandle />
            <Letters />
            <ellipse cx="55" cy="84" rx="421" ry="103" fill="url(#beam-glow)" opacity=".68" />
            <g transform="translate(-55 98) scale(-.9 .9)">
                <TeaCup />
                <use href="#cups-glaze" />
            </g>
            <g transform="translate(159 98) scale(.9)">
                <g className="cups-second">
                    <TeaCup empty />
                    <use href="#cups-glaze" />
                    <g transform="translate(16 -49)" className="cups-twinkle">
                        <circle r="40" fill="url(#beam-glow)" />
                        <use href="#reply-star" fill="#fffdd7" />
                    </g>
                </g>
            </g>
        </>
    );
});
