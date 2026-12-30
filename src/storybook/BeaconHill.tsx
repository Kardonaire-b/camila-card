import { memo } from 'react';
import OldBeacon from './OldBeacon';
import { ridge } from './landscape';

const trees = ridge(819, 43, x => 453 + Math.abs(x - 800) * .41, 533, 1067);
const hill = 'M525 543Q619 505 688 452Q739 409 798 415Q861 407 909 453L980 490 1088 542Z';

export default memo(function BeaconHill() {
    return (
        <>
            <defs>
                <linearGradient id="ending-hill" x2=".24" y2="1">
                    <stop stopColor="#6191a2" /><stop offset=".3" stopColor="#2a4e65" />
                    <stop offset=".76" stopColor="#10253f" /><stop offset="1" stopColor="#081731" />
                </linearGradient>
                <linearGradient id="ending-path" x2="0" y2="1">
                    <stop stopColor="#ffc976" /><stop offset=".48" stopColor="#905656" /><stop offset="1" stopColor="#42506b" />
                </linearGradient>
                <linearGradient id="beam-lens" x2="0" y2="1">
                    <stop stopColor="#ffb44f" /><stop offset=".52" stopColor="#fffbc2" /><stop offset="1" stopColor="#da6e35" />
                </linearGradient>
                <clipPath id="ending-isle"><path d="M500 306H1110V502Q996 532 825 531Q650 529 500 508Z" /></clipPath>
                <path id="ending-post" d="M0 0V-14" stroke="#171b33" strokeWidth="4" strokeLinecap="round" />
            </defs>
            <g clipPath="url(#ending-isle)">
                <path d={trees} fill="#17324c" />
                <path d={hill} fill="url(#ending-hill)" stroke="#8ebccc" strokeOpacity=".44" strokeWidth="2" />
                <path fill="#86b7c2" opacity=".66" d="M643 486L691 448 729 426 701 454 696 470 688 461ZM738 427Q822 404 876 429L850 426 825 431 796 426 782 432Z" />
                <path fill="#101f38" opacity=".71" d="M992 517L946 481 881 434 907 471 871 455 880 482 854 469 867 491 898 498ZM688 515L728 453 719 485 759 454 751 476 731 480 756 496Z" />
                <path d="M789 427C851 435 789 441 769 456C721 484 864 484 798 522L822 523C893 475 733 480 787 456C845 437 844 431 805 427Z" fill="url(#ending-path)" />
                <path fill="#ffcf8b" opacity=".64" d="M818 435l9-2-3 3zM794 449l8-2-4 3zM770 463l7-1 2 2h-8ZM794 480l10 1 3 3-13-3Z" />
                <path fill="#172a43" d="M725 453l7-6 16 1 5 5zM844 462l5-9 9-3 13 10zM750 492l7-9 10 3 7 8zM851 503l4-12 14 6 7 7z" />
                <path stroke="#83a4b8" opacity=".56" fill="none" d="M726 452l6-5 9 1m105 10 4-5 8-3m-107 40 6-7 7 3" />
                <path fill="none" stroke="#382031" strokeWidth="2" d="M698 443Q736 435 749 426L783 421M821 421Q843 430 861 423Q871 438 908 441" />
                {[[-102,452],[-51,436],[-17,431],[21,431],[61,433],[108,451]].map(([x,y]) =>
                    <use key={x} href="#ending-post" x={800 + x} y={y} />)}
            </g>
            <g transform="translate(800 190) scale(.51)">
                <OldBeacon restored />
                <g fill="#ffd585">
                    <path d="M-30 196V174a8 8 0 0 1 16 0V196ZM-37 339V316a8 8 0 0 1 16 0V339Z" />
                    <circle cy="388" r="5" />
                </g>
                <path d="M-33 177H-12M-22 164V197M-39 320H-18M-29 307V340" stroke="#3e2534" strokeWidth="2" />
                <ellipse cy="455" rx="90" ry="49" fill="url(#ending-glow)" opacity=".61" />
                <circle cy="388" r="41" fill="url(#ending-glow)" opacity=".78" />
            </g>
            <g fill="#122943">
                {[[603,515,.29],[633,509,.52],[653,517,.36],[681,496,.35],[718,503,.23],[746,520,.15],
                    [876,517,.19],[906,505,.33],[935,508,.39],[959,509,.54],[987,513,.34]].map(([x,y,s],i) =>
                    <use key={x} href={i % 2 ? '#fir' : '#north'} transform={`translate(${x} ${y}) scale(${s})`} />)}
            </g>
            <ellipse cx="800" cy="519" rx="333" ry="32" fill="url(#mist)" opacity=".58" />
            <g transform="translate(810 522)">
                <path fill="#482a37" stroke="#12152b" strokeWidth="2" d="M-15-5H15L21 12V15H-21V12Z" />
                <path stroke="#d39260" strokeWidth="1.5" d="M-15-4H15M-17 1H17M-19 6H19M-21 11H21" />
                <path stroke="#151929" strokeWidth="3" d="M-20 18V2M20 18V2M-15 2V-10M15 2V-10" />
                <path stroke="#ffc977" strokeWidth="2" d="M-22 2h4m36 0h4M-17-10h4m26 0h4" />
            </g>
            <g className="ending-reflection">
                <ellipse cx="810" cy="575" rx="85" ry="113" fill="url(#ending-glow)" opacity=".45" />
                <path className="forest-water" d="M794 540h24m-10 4h24m-56 4h36m-25 6h45m-39 6h15m-4 6h35m-58 7h36m-58 8h33m3 6h44m-63 10h36m-53 9h34m23 8h27m-58 6h29"
                    fill="none" stroke="#ffdf97" strokeWidth="2" strokeLinecap="round" />
            </g>
        </>
    );
});
