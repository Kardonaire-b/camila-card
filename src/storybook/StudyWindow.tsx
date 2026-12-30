import { Constellation } from './Constellation';
import { memo } from 'react';
import { pine, ridge, stars } from './landscape';

const spruce = pine(55, 19);
const ridgeA = ridge(55, 28, x => 325 - Math.abs(x - 825) * .19 + Math.sin(x / 64) * 16, 404, 1190);
const ridgeB = ridge(28, 44, x => 390 - Math.abs(x - 760) * .22 + Math.sin(x / 35) * 18, 404, 1190);
const starlight = stars(37, 2080);
const arch = 'M432 466V311A368 368 0 0 1 1168 311V466Z';

export default memo(function StudyWindow() {
    return (
        <>
            <defs>
                <linearGradient id="study-dusk" x2=".05" y2="1">
                    <stop stopColor="#030c28" /><stop offset=".32" stopColor="#132f67" />
                    <stop offset=".64" stopColor="#387bbc" /><stop offset=".86" stopColor="#72bed5" />
                    <stop offset="1" stopColor="#e7c29c" />
                </linearGradient>
                <radialGradient id="starlamp">
                    <stop stopColor="#fffee5" /><stop offset=".22" stopColor="#ebfeff" stopOpacity=".5" />
                    <stop offset="1" stopColor="#63cfff" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="study-mist">
                    <stop stopColor="#baf1ff" stopOpacity=".85" /><stop offset="1" stopColor="#b1e9ff" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="window-glass" x2=".88" y2=".3">
                    <stop stopColor="#94caff" stopOpacity=".25" /><stop offset=".4" stopColor="#799dff" stopOpacity="0" />
                    <stop offset=".83" stopColor="#79d6ff" stopOpacity=".05" /><stop offset="1" stopColor="#3f438d" stopOpacity=".3" />
                </linearGradient>
                <clipPath id="arched-window"><path d={arch} /></clipPath>
                <g id="study-fir"><path d="M-4 0L0-300 4 0Z" /><path d={spruce} /></g>
            </defs>
            <path d={arch} stroke="#180f22" strokeWidth="72" />
            <path d={arch} stroke="#583036" strokeWidth="55" />
            <path d={arch} stroke="#231324" strokeWidth="41" />
            <path d={arch} stroke="#a26b47" strokeWidth="30" />
            <path d={arch} stroke="#171428" strokeWidth="27" />
            <path d={arch} stroke="#6197c6" strokeWidth="6" />
            <g clipPath="url(#arched-window)">
                <rect x="420" y="-60" width="770" height="536" fill="url(#study-dusk)" />
                <path d={starlight} stroke="#e8fcff" strokeWidth="1.75" strokeLinecap="round" opacity=".75" />
                <ellipse cx="746" cy="170" rx="282" ry="218" fill="url(#starlamp)" opacity=".77" />
                <circle cx="732" cy="167" r="118" fill="url(#starlamp)" />
                <circle cx="732" cy="167" r="45" fill="#fffbdc" stroke="#f3ffff" strokeWidth="2" />
                <path d="M691 167q0-25 25-36l9 4 2 11-16 6 2 9-12 14zm45 38-9-12 2-8 19-2 9 9-6 8z" fill="#a3c9df" opacity=".24" />
                <g className="study-wisp" fill="#c9e5ff" opacity=".19">
                    <path d="M376 160q120 4 185 21t201 32c-162 1-195-31-365-8zM510 210l182 7-69 3zM788 231q86-16 156-16t268-66v40q-144 32-424 42" />
                </g>
                <path d="M403 209l76 39 46-8 63 34 52-23 37 24 66-32 66 43 68-42 39 17 90-57 62 62 119-56v223H403Z" fill="#487bab" />
                <path d="M533 246l55 28 52-23 37 24 66-32 66 43-67-30-10 13-9-4-45 21-38-24-6 14-4-6-43 11zm285 40 59-42 39 17 90-57 62 62-56-42-14 11-6-8-24 20-8-2-45 29-40-19-6 11z" fill="#acd8e5" />
                <path d={ridgeA} fill="#26558a" />
                <ellipse cx="827" cy="330" rx="396" ry="59" fill="url(#study-mist)" />
                <path d={ridgeB} fill="#153961" />
                <ellipse cx="845" cy="380" rx="306" ry="48" fill="url(#study-mist)" opacity=".65" />
                <ellipse cx="903" cy="331" rx="87" ry="24" fill="url(#study-mist)" opacity=".5" />
                <circle cx="903" cy="331" r="12" fill="url(#study-amber)" />
                <circle cx="903" cy="331" r="1.8" fill="#ffe692" />
                <path fill="#102947" d="M395 310L605 335 727 402Q843 337 904 337L1190 303V500H395Z" />
                <g fill="#112645">
                    <use href="#study-fir" transform="translate(565 381) scale(.45 .65)" />
                    <use href="#study-fir" transform="translate(725 397) scale(.41 .68)" />
                    <use href="#study-fir" transform="translate(702 402) scale(.34)" />
                    <use href="#study-fir" transform="translate(841 363) scale(.31)" />
                    <use href="#study-fir" transform="translate(862 359) scale(.23)" />
                    <use href="#study-fir" transform="translate(979 374) scale(.63 .69)" />
                    <use href="#study-fir" transform="translate(1026 375) scale(.53)" />
                </g>
                <ellipse cx="797" cy="404" rx="300" ry="37" fill="url(#study-mist)" opacity=".37" />
                <g fill="#091a37">
                    <use href="#study-fir" transform="translate(494 431) scale(1.28)" />
                    <use href="#study-fir" transform="translate(614 453) scale(.75)" />
                    <use href="#study-fir" transform="translate(785 470) scale(.45)" />
                    <use href="#study-fir" transform="translate(1097 446) scale(1.28)" />
                    <use href="#study-fir" transform="translate(1042 465) scale(.77)" />
                </g>
                <path d={arch} fill="url(#window-glass)" />
                <path fill="#c0e6ff" opacity=".058" d="M460 430L721 0h60L488 430ZM532 442L781 14l23-8-256 436Zm488-45 157-264v61z" />
                <g transform="translate(800 110) scale(.88)" color="#fff9ce">
                    <Constellation />
                </g>
                <path d="M633 2V439M963 2V439M425 247H1175M461 122Q800 33 1133 122" fill="none" stroke="#10182c" strokeWidth="16" />
                <path d="M625 2V438M971 2V438M422 238H1177M452 116Q800 24 1142 116" fill="none" stroke="#7bb2d3" strokeWidth="2.6" opacity=".78" />
                <path d="M639 20V439M958 20V439M425 253H1175" fill="none" stroke="#502f36" strokeWidth="3" />
                <ellipse cx="531" cy="419" rx="134" ry="151" fill="url(#study-amber)" opacity=".34" />
            </g>
            <path fill="#211424" stroke="#110f21" strokeWidth="6" d="M397 428h804l37 17-8 27H364l-4-27z" />
            <path fill="#554055" d="M399 429h801l37 14H363Z" />
            <path stroke="#80a4bc" strokeWidth="2" d="M482 430h642" />
            <path stroke="#ae7347" strokeWidth="3" d="M373 448h851" />
        </>
    );
});
