import { memo } from 'react';

export default memo(function Embrace({ last }: { last: string }) {
    return (
        <svg className="answer-embrace" viewBox="-260 0 520 544" aria-hidden="true">
            <defs>
                <radialGradient id="hug-coat" cx=".58" cy=".22" r=".83">
                    <stop stopColor="#ffe398" /><stop offset=".4" stopColor="#ffac4b" />
                    <stop offset=".74" stopColor="#d4642e" /><stop offset="1" stopColor="#792937" />
                </radialGradient>
                <linearGradient id="hug-chest" x2=".22" y2="1">
                    <stop stopColor="#a13e2b" /><stop offset=".56" stopColor="#f6903d" /><stop offset="1" stopColor="#742839" />
                </linearGradient>
                <radialGradient id="hug-cream" cx=".52" cy=".19" r=".88">
                    <stop stopColor="#fff9dc" /><stop offset=".63" stopColor="#ffdb98" /><stop offset="1" stopColor="#d6844c" />
                </radialGradient>
                <linearGradient id="hug-ear" x2=".4" y2="1">
                    <stop stopColor="#792535" /><stop offset="1" stopColor="#eb8a6c" />
                </linearGradient>
                <g id="hug-paw">
                    <path fill="url(#hug-coat)" stroke="#99402d" strokeWidth="1.8"
                        d="M-121 292Q-169 321-146 389Q-128 436-74 406L-49 374-76 331-105 348Q-93 301-121 292" />
                    <path fill="#ae4329" d="M-148 331Q-128 320-113 342L-125 338-120 346Q-139 336-152 348ZM-149 371Q-132 356-115 369Q-137 368-145 384Z" />
                    <path fill="url(#hug-cream)" d="M-113 352Q-108 333-89 333Q-72 317-58 326Q-35 321-31 341Q-14 353-27 372Q-52 403-88 397L-96 401-94 395Q-121 389-113 352" />
                    <path d="M-31 341Q-48 335-61 349M-58 326Q-74 328-81 344M-26 370Q-37 359-50 366" stroke="#a35939" strokeWidth="2" strokeLinecap="round" fill="none" />
                    <path d="M-108 342Q-98 332-89 333Q-73 318-57 326Q-38 322-32 338" fill="none" stroke="#fff6d5" strokeWidth="3" />
                </g>
                <g id="hug-cheek">
                    <path fill="url(#hug-ear)" d="M-130 32Q-144 47-127 121L-67 82Q-101 42-130 32" />
                    <path fill="#ffbd69" d="M-128 85L-112 99-116 83-103 96-107 80-89 95-119 126Z" />
                    <path fill="#ad4327" d="M-147 128Q-112 119-94 144L-117 137-106 149-146 144ZM-145 162Q-118 150-102 168L-114 167-101 175-138 181Z" />
                    <ellipse cx="-79" cy="196" rx="35" ry="13" fill="#df5343" opacity=".32" />
                    <path d="M-95 164Q-73 187-41 164Q-68 200-95 164" fill="#492337" stroke="#502433" strokeWidth="3.6" strokeLinejoin="round" />
                    <path d="M-39 202Q-131 177-188 191M-47 212Q-135 203-184 227M-62 221Q-106 225-148 248"
                        fill="none" stroke="#fff1bc" strokeWidth="2" opacity=".84" strokeLinecap="round" />
                </g>
            </defs>
            <ellipse cy="496" rx="219" ry="32" fill="#0d0b20" opacity=".52" />
            <path d="M-96 226Q-128 259-151 362C-231 413-163 508-74 493H74C175 511 221 404 148 361Q135 262 96 226Z" fill="url(#hug-chest)" />
            <path d="M-87 252Q-112 325-83 417Q-42 456 9 457Q102 426 97 292L79 241Z" fill="url(#hug-cream)" />
            <path fill="url(#hug-coat)" d="M148 366C314 497 97 560-133 495C-205 474-169 427-117 437C61 463 176 476 148 366Z" />
            <path fill="#983132" opacity=".65" d="M179 415Q205 420 219 442L215 462Q204 437 174 438ZM126 449Q169 470 154 505L125 513Q138 471 96 455ZM34 454Q72 475 54 518L20 518Q42 480 4 453Z" />
            <path fill="url(#hug-cream)" d="M-114 437Q-63 457-82 502C-201 492-191 419-114 437" />
            <path d="M-114 223Q0 252 109 220Q133 256 108 281Q-9 319-119 274Q-135 251-114 223Z" fill="#942432" stroke="#5c2031" strokeWidth="3" />
            <path d="M-121 263Q-13 302 115 265M-116 272Q-10 312 108 275" stroke="#f9b361" strokeWidth="3" fill="none" />
            <g className="answer-hold">
                <g transform="translate(0 355) rotate(-6) scale(.39 .34) translate(-300 -230)">
                    <path fill="#501b25" opacity=".52" d="M-3 15H604V476H-3Z" />
                    <rect x="2" y="2" width="596" height="456" rx="6" fill="url(#answer-ivory)" stroke="#ad6e45" strokeWidth="4" />
                    <path fill="none" stroke="#bb8247" strokeWidth="3" d="M104 24H496M104 433H496M27 110V348M573 110V348" />
                    <use href="#answer-sprig" /><use href="#answer-sprig" transform="translate(600 0) scale(-1 1)" />
                    <use href="#answer-sprig" transform="translate(0 457) scale(1 -1)" /><use href="#answer-sprig" transform="translate(600 457) scale(-1)" />
                    <text x="300" y="145" textAnchor="middle" fontFamily="'Segoe Print', Georgia, serif" fontStyle="italic" fontSize="42" fill="#a03243">{last}</text>
                    <path d="M154 170Q304 146 443 169Q301 159 154 170" fill="#d89159" />
                </g>
                <use href="#hug-paw" transform="translate(0 15)" />
                <use href="#hug-paw" transform="translate(0 -2) scale(-1 1)" />
            </g>
            <g transform="rotate(5 0 208)">
                <path fill="url(#hug-coat)" stroke="#ab482d" strokeWidth="3"
                    d="M-136 118Q-159 44-141 17Q-130 6-57 60Q-27 51 9 55L4 46 37 55 61 59Q126 8 143 19Q158 42 137 122Q155 142 148 179L157 178 144 201 151 199C114 279-109 284-153 202L-143 204-159 182-147 185Q-155 146-136 118Z" />
                <path fill="#ae4327" d="M-50 59L-27 56Q-13 78-19 111Q-29 77-50 59M-11 55L10 56Q14 104 0 123Q3 83-11 55M28 55L51 58Q49 88 22 108Q35 79 28 55" />
                <path d="M-76 206C-67 184-28 198-16 181Q0 157 16 181C29 198 68 181 79 209Q75 249 0 257Q-71 246-76 206Z" fill="url(#hug-cream)" />
                <use href="#hug-cheek" /><use href="#hug-cheek" transform="scale(-1 1)" />
                <path d="M-29 219Q-17 230 0 213Q14 230 29 219M0 199V213" fill="none" stroke="#622338" strokeWidth="3" strokeLinecap="round" />
                <path d="M-13 196Q-18 186 0 187Q19 186 13 196Q0 213-13 196" fill="#ab3341" />
                <path d="M-8 191H-2" stroke="#ffa38c" strokeWidth="3" strokeLinecap="round" />
                <path fill="none" stroke="#ffd78c" strokeWidth="3" d="M-143 91Q-153 26-139 18Q-126 9-57 61M61 60Q124 13 141 19Q154 35 143 94" />
            </g>
        </svg>
    );
});
