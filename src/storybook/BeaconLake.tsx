import { memo } from 'react';
import { ridge, stars } from './landscape';
import RoundWindow from './RoundWindow';

const pinpoints = stars(354, 3500);
const forest = ridge(593, 18, x => 233 + 21 * Math.sin(x / 54) - Math.abs(x - 810) * .17, 505, 1090);
const shore = ridge(627, 25, x => 284 - Math.abs(x - 850) * .16 + 9 * Math.sin(x / 43), 505, 1090);

function Hillside() {
    return (
        <>
            <path fill="#2a345c" d={forest} />
            <ellipse cx="800" cy="232" rx="311" ry="58" fill="url(#glow-fog)" />
            <path fill="#162143" d={shore} />
            <path d="M721 289Q817 226 851 230Q895 223 1008 289Z" fill="#273053" />
            <g transform="translate(856 182)">
                <path d="M-7 5H7L12 50H-12Z" fill="url(#glow-wall)" stroke="#243253" />
                <path d="M-8 11H8L9 19H-9ZM-10 28H10L11 36H-11ZM-11 43H11L12 50H-12Z" fill="#803148" />
                <path d="M-2 50V44Q0 41 2 44V50ZM-4 40V37H-2V40ZM-3 25V22H-1V25Z" fill="#171732" />
                <path d="M-12 5H12L9 8H-9ZM-7 5V-5H7V5" fill="#161930" />
                <path stroke="#321733" strokeWidth=".8" d="M-11 5V1H11V5M0-7V-15" fill="none" />
                <path fill="#a54142" stroke="#411d38" d="M-9-5Q0-17 9-5Z" />
                <circle cy="-15" r="1.1" fill="#ffdb87" />
                <path fill="#ffb148" d="M-6-4H6V4H-6Z" />
                <path d="M-4-4V4M4-4V4" stroke="#472b3a" strokeWidth=".9" />
                <g className="glow-beacon">
                    <circle r="43" fill="url(#glow-amber)" />
                    <ellipse rx="72" ry="4" fill="url(#glow-amber)" />
                    <use href="#glint" transform="scale(.39)" fill="#fffbd7" />
                    <circle r="2.6" fill="#fffef0" />
                </g>
            </g>
            <g fill="#17213f">
                {[[786,258,.17],[802,248,.18],[814,244,.12],[829,239,.093],[875,237,.12],[888,246,.16],[904,251,.23],[926,265,.21]].map(([x, y, s]) => (
                    <use key={x} href="#larch" transform={`translate(${x} ${y}) scale(${s})`} />
                ))}
            </g>
            <ellipse cx="795" cy="266" rx="315" ry="39" fill="url(#glow-fog)" opacity=".58" />
            <g className="glow-mist">
                <ellipse cx="856" cy="192" rx="206" ry="61" fill="url(#glow-fog)" />
                <ellipse cx="854" cy="182" rx="132" ry="37" fill="url(#glow-fog)" />
                <ellipse cx="776" cy="167" rx="205" ry="14" fill="url(#glow-fog)" opacity=".75" />
            </g>
        </>
    );
}

export default memo(function BeaconLake() {
    return (
        <RoundWindow>
            <defs>
                <linearGradient id="glow-night" x2="0" y2="1">
                    <stop stopColor="#060f2c" /><stop offset=".32" stopColor="#1e3065" />
                    <stop offset=".67" stopColor="#4078a1" /><stop offset="1" stopColor="#adcfeb" />
                </linearGradient>
                <linearGradient id="glow-wall">
                    <stop stopColor="#48516f" /><stop offset=".74" stopColor="#c6c7c3" /><stop offset="1" stopColor="#e7e0b4" />
                </linearGradient>
                <linearGradient id="glow-horizon" x2="0" y2="1">
                    <stop stopColor="#643571" stopOpacity="0" /><stop offset=".54" stopColor="#fc9264" stopOpacity=".67" /><stop offset="1" stopColor="#ffecad" />
                </linearGradient>
                <linearGradient id="glow-lake" x2=".12" y2="1">
                    <stop stopColor="#6089ae" /><stop offset=".36" stopColor="#2f467c" /><stop offset="1" stopColor="#141938" />
                </linearGradient>
                <radialGradient id="glow-fog">
                    <stop stopColor="#a1badb" /><stop offset=".52" stopColor="#8b9fca" stopOpacity=".76" /><stop offset="1" stopColor="#82acd2" stopOpacity="0" />
                </radialGradient>
            </defs>
            <rect x="530" y="-58" width="540" height="373" fill="url(#glow-night)" />
            <rect x="530" y="57" width="540" height="196" fill="url(#glow-horizon)" className="glow-sky" />
            <path d={pinpoints} stroke="#e3f7ff" strokeWidth="1.18" strokeLinecap="round" opacity=".89" />
            {[[715,76],[829,93],[784,53],[933,116],[753,157],[657,102],[986,171]].map(([x, y], i) => (
                <g key={x} transform={`translate(${x} ${y}) scale(${.17 + i % 3 * .067})`}>
                    <use href="#glint" fill="#ffffe9" className="forest-twinkle" style={{ animationDelay: -i * .83 + 's' }} />
                </g>
            ))}
            <g className="glow-moon">
                <circle cx="718" cy="114" r="74" fill="url(#starlamp)" opacity=".58" />
                <circle cx="718" cy="114" r="18" fill="#fff8da" />
                <path d="M702 111Q705 100 714 99L714 105 707 113ZM722 126L729 119 731 123 726 128Z" fill="#bad1d8" opacity=".67" />
            </g>
            <path className="forest-cloud" fill="#f8e5ed" opacity=".37" d="M588 134Q741 103 799 130Q689 120 588 134M790 152Q989 132 1067 102L1081 141Z" />
            <path fill="#515583" d="M520 159L613 128 742 201 793 145 856 209 950 133 1084 170V299H520Z" />
            <path fill="#ebdee7" opacity=".77" d="M606 131L613 128 681 167 628 143 617 147 614 137 596 143ZM748 194L793 145 838 191 801 164 798 174 790 154 783 171 778 168ZM874 195L950 133 1013 151 956 143 963 152 949 145 922 170 930 154Z" />
            <Hillside />
            <path fill="url(#glow-lake)" d="M523 290Q822 277 1080 286V499H523Z" />
            <g className="glow-water">
                <ellipse cx="855" cy="312" rx="60" ry="62" fill="url(#glow-amber)" opacity=".77" />
                <path className="forest-water" d="M848 283h24m-38 4h30m-24 4h40m-29 3h9m-21 4h24m-18 5h32m-52 6h31m8 0h15m-39 6h32m-23 6h18m-41 7h36m-19 7h33m-58 6h28m1 6h30m-63 7h52m-38 8h16m-7 7h23" fill="none" stroke="#fff0a8" strokeWidth="1.7" />
            </g>
            <g fill="#121b3d">
                <path d="M518 203Q709 272 787 310Q645 301 518 316ZM902 331Q950 288 1069 247V347Z" />
                {[[625,272,.48],[659,284,.27],[692,298,.41],[733,304,.22],[760,307,.14],[927,320,.21],[943,315,.36],[967,317,.48],[987,298,.26],[1024,295,.62]].map(([x, y, s]) => (
                    <use key={x} href="#larch" transform={`translate(${x} ${y}) scale(${s})`} />
                ))}
            </g>
            <g fill="#0b1330">
                <path d="M531 278Q794 392 822 470H534ZM866 460Q938 348 1076 318V469Z" />
                <use href="#larch" transform="translate(641 380) scale(.74)" />
                <use href="#larch" transform="translate(704 397) scale(.42)" />
                <use href="#larch" transform="translate(967 406) scale(.68)" />
                <use href="#larch" transform="translate(921 426) scale(.29)" />
            </g>
            <g className="glow-beacon">
                <path fill="url(#glow-ray)" opacity=".42" d="M855 182L514 251V289ZM856 182L1058 150V208Z" />
                <ellipse cx="856" cy="182" rx="83" ry="54" fill="url(#glow-amber)" opacity=".43" />
            </g>
            <path fill="#c9f9ff" opacity=".067" d="M547 313L731-47H765L576 343ZM589 368L792-39H804L619 374ZM895 454L1054 105V143L920 445Z" />
        </RoundWindow>
    );
});
