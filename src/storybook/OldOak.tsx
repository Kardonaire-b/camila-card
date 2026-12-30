import { randomSource } from './landscape';

const random = randomSource(1340);

// A leafy silhouette and its moonlit edge can be reused along several boughs.
function foliage() {
    let edge = '';
    let specks = '';
    for (let i = 0; i < 140; i++) {
        const angle = i * Math.PI / 70;
        const radius = 1 + Math.sin(angle * 7) * .09 + random() * .18;
        const x = Math.round(127 * radius * Math.cos(angle));
        const y = Math.round(69 * radius * Math.sin(angle));
        edge += (i ? 'L' : 'M') + x + ' ' + y;
        if (y > 16) specks += `M${x} ${y}q-8-10-15-5q6 9 15 5m2 3q10-4 14 3q-8 6-14-3`;
    }
    return { edge, specks };
}

const leaves = foliage();
const canopy = [
    [-177, 39, 2.5], [92, 98, 1.13], [189, 32, 1.51], [332, -35, 1.74],
    [579, -41, 1.57], [724, 8, 1.32], [1038, -71, 1.93], [1235, 18, 1.44],
    [1472, 41, 1.83], [1644, 59, 2.14], [1911, 111, 2.35],
];
const trunk = 'M499-1450Q500-680 628-280C638-13 707 105 695 203C689 264 625 314 653 407Q650 516 471 562L599 608L841 597L1072 586L1254 564C1019 512 1083 402 1043 344C971 236 1104 157 1055 62L1230-280L1670-1450Z';

function Crown() {
    return (
        <>
            <g fill="#101d34">
                <path d="M811 285C705 146 567 192 505 98Q422 76 309 129Q190 171 84 119L-32 178L-42 150L43 84L-49-33L66 29Q196 140 306 76Q389 33 513 49L407-62L462-98Q546 43 617 67L759 54Z" />
                <path d="M925 319Q1008 280 1120 215Q1188 185 1218 129Q1376 118 1450 61L1560 125L1690 75L1508 47L1596-61L1420 17Q1311 80 1210 71L1311-63L1211-98L1079 84L970 102Z" />
                <path d="M231 106Q325 218 231 263Q289 222 271 189L315 202L267 170L250 107ZM1190 145Q1271 144 1326 213L1302 168L1408 184L1274 141Z" />
            </g>
            <g fill="#37607a">
                <path d="M272 139Q415 62 505 98Q567 172 695 191Q605 159 533 103L575 113Q442 41 272 139Z" />
                <path d="M1038 249Q1164 207 1218 129Q1403 110 1450 61Q1353 109 1200 112L1171 154L1175 130Z" />
            </g>
            <path fill="#12203a" d="M-520-1400H2150V85Q1576-87 1263 29L943 61L495-13L-520 123Z" />
            {canopy.map(([x, y, s]) => (
                <use key={x} href="#oak-leaves" transform={`translate(${x} ${y}) scale(${s})`} />
            ))}
            {[[167, 139, 1.18], [302, 109, .83], [551, 121, -.69], [1202, 140, 1], [1387, 103, -.89], [1474, 94, 1.51]].map(([x, y, s]) => (
                <use key={x} href="#oak-spray" transform={`translate(${x} ${y}) scale(${s} ${Math.abs(s)})`} />
            ))}
        </>
    );
}

function Bark() {
    return (
        <>
            <path fill="url(#oak-bark)" d={trunk} />
            <g clipPath="url(#oak-wood)">
                <path fill="#0b172c" opacity=".72" d="M670-132C697 71 771 137 704 231C629 348 722 402 659 494Q733 450 703 360C680 286 787 227 754 130ZM801-28Q766 65 812 174C874 291 701 231 737 434C673 496 751 556 618 589Q784 553 766 423C738 242 901 298 837 153ZM944-20C979 137 852 167 948 288Q1061 431 925 501Q1087 460 988 291Q921 158 1028 77ZM1060 196L1012 241Q1049 366 1089 401ZM832 464Q884 503 820 575Q914 534 906 470Z" />
                <path fill="#687695" opacity=".38" d="M643-77L661 32Q767 187 694 274Q769 201 730 110ZM753-55C670 89 831 96 744 264Q810 175 779 103Q747 47 753-55ZM902-66Q957 120 858 269Q927 181 927 107L945 129ZM1068 34Q996 144 998 224Q1061 152 1080 110ZM954 283Q1075 436 955 506Q1027 437 954 283Z" />
                <path stroke="#0d1329" strokeWidth="7" opacity=".78" fill="none" d="M718-95C682 30 770 56 740 180M884-178C792-44 898 83 845 175M891 9C913 167 866 215 814 249Q704 323 732 406M958-44C1022 73 906 163 970 236M1083 70Q933 240 1083 395M663 329C701 282 708 278 714 253M663 451Q676 327 711 367M1004 454Q964 483 1005 541M784 487Q791 513 763 561" />
                <path stroke="#af7871" opacity=".57" strokeWidth="2.5" fill="none" d="M679 464Q694 412 670 367Q660 339 685 306M710 311Q795 151 744 80M816 7Q866 118 831 203M810 241Q934 130 906 13M971 168Q1019 126 1039 49M965 235Q1040 382 1021 426M747 472Q698 408 731 289" />
                <path d="M680 87Q731 199 678 268Q619 343 666 423Q650 508 525 549M1068 168Q990 238 1034 322" stroke="#96d9db" opacity=".58" strokeWidth="9" fill="none" />
                <g fill="none" stroke="#060d21" strokeWidth="2.1" opacity=".57">
                    <path d="M687 302Q695 285 706 275L723 209M718 212Q752 120 703 64M655 304Q683 270 689 228M750 152L761 125 747 62M736 296Q804 196 786 152M783 205Q800 171 806 110M800 318Q865 212 879 165M811 210L835 161 811 92M847 117Q872 52 842-30M951 262Q919 228 942 145M947 132Q993 58 960-24M977 142Q1032 92 1029 19M978 278Q950 205 995 156M999 291L1014 341 1009 382M997 383Q1006 421 982 442" />
                    <path d="M717 347Q728 296 760 273M730 358Q727 395 755 439M678 358Q690 320 706 317M888 244Q914 215 914 160M941 190Q921 246 954 277M993 294Q978 264 975 231M777 148L773 111 788 65" />
                </g>
                <ellipse cx="861" cy="414" rx="231" ry="235" fill="url(#oak-gold)" opacity=".55" />
                <path d="M795 323Q731 379 787 444T760 576M942 298C997 412 928 419 943 479Q1013 579 985 604M774 31C791 100 738 118 782 188M1021 548Q1067 510 1034 414" fill="none" stroke="#312034" strokeWidth="14" />
                <path d="M806 297Q823 278 853 268C903 251 931 281 962 339M789 454Q829 524 787 558M959 448Q957 527 1104 564" fill="none" stroke="#d18452" opacity=".47" strokeWidth="4" />
            </g>
            {[[728, 241, .72], [994, 291, .54], [938, 93, .51], [695, 396, .61], [1019, 463, .76]].map(([x, y, s]) => (
                <use key={x} href="#oak-knot" transform={`translate(${x} ${y}) rotate(14) scale(${s})`} />
            ))}
        </>
    );
}

function Roots() {
    return (
        <>
            <path fill="#07152b" d="M247 599Q458 552 669 491L998 467L1428 613L1293 631L788 599L627 629Z" />
            <path fill="url(#oak-root)" d="M662 370C666 497 542 419 483 514Q453 561 273 561Q307 577 374 572L316 604Q405 561 436 577Q509 578 540 532C574 513 684 569 712 412Q692 452 678 450Z" />
            <path fill="url(#oak-root)" d="M728 362Q730 499 659 513Q606 519 548 591Q507 632 424 621Q542 664 597 618C669 546 729 603 774 490L798 529Q826 514 794 465L755 433Z" />
            <path fill="url(#oak-root)" d="M1036 331Q1027 473 1172 472Q1232 471 1299 540Q1343 575 1449 577L1334 595L1376 616Q1287 595 1246 558Q1197 531 1131 547Q1021 566 985 427L1002 394Z" />
            <path fill="url(#oak-root)" d="M951 420C928 483 1019 460 1065 519Q1151 578 1198 547Q1274 552 1319 657Q1257 584 1189 602Q1012 620 949 540L980 627Q873 576 889 473Z" />
            <path fill="#382338" d="M741 480C776 432 751 424 778 385Q846 519 957 388Q983 496 1094 554Q888 630 714 562Z" />
            <path fill="#392739" d="M704 553Q799 534 795 427Q819 466 887 454Q872 542 935 595L903 585Q824 581 767 612Q787 558 704 553Z" />
            <path fill="#090f23" opacity=".86" d="M455 568C538 550 482 510 638 496Q520 493 500 523ZM575 616C609 596 625 529 725 526C690 549 668 549 575 616ZM870 497Q927 589 995 588Q894 583 870 497ZM1087 540Q1155 591 1201 570Q1268 563 1309 641C1224 545 1163 638 1087 540ZM1089 488C1148 534 1190 471 1272 548Q1210 505 1158 524Z" />
            <g stroke="#bc8058" fill="none" strokeWidth="4" opacity=".72">
                <path d="M736 416Q736 499 668 529Q608 539 566 602M782 456Q821 500 761 549M926 446Q913 545 1089 583M1069 477Q1100 496 1169 494L1224 507" />
                <path d="M815 489Q853 521 809 593M883 473Q903 557 965 603" strokeWidth="2" />
            </g>
            <path fill="#66819a" d="M310 564Q448 560 483 514Q501 465 610 455Q528 480 490 527Q456 563 310 564ZM659 513Q611 530 551 589Q588 571 615 548ZM1140 471Q1214 451 1299 540Q1207 464 1140 471Z" />
        </>
    );
}

export function HollowRim() {
    return (
        <g>
            <path fill="#49202a" d="M796 433Q869 459 933 424Q882 477 807 449Z" />
            <path fill="#8e512e" d="M785 432Q858 470 937 423Q924 457 863 463Q815 468 785 432Z" />
            <path d="M801 434Q854 456 921 432" stroke="#ffdd8b" strokeWidth="4" fill="none" />
        </g>
    );
}

function Hollow() {
    return (
        <g>
            <path d="M787 439C750 392 785 312 845 282C879 264 921 300 943 345Q990 456 880 472Q816 478 787 439Z" fill="#361c28" stroke="#7a4541" strokeWidth="9" />
            <path d="M786 418C756 341 838 279 870 284Q920 290 948 364Q941 320 912 294Q858 243 798 321Q755 387 786 418Z" fill="#d29255" />
            <path fill="url(#hollow)" stroke="#251224" strokeWidth="6" d="M799 427C754 352 858 258 900 313Q958 382 918 429Q859 452 799 427Z" />
            <path d="M792 399Q815 457 921 421L935 409Q910 451 842 445Q798 441 792 399Z" fill="#f3913a" />
            <ellipse cx="862" cy="428" rx="153" ry="77" fill="url(#oak-gold)" className="oak-ember" />
            <path d="M780 399C742 314 863 231 893 272M946 333Q1006 435 899 466" stroke="#e7a655" strokeWidth="2.4" opacity=".7" fill="none" />
        </g>
    );
}

export default function OldOak() {
    return (
        <>
            <defs>
                <linearGradient id="oak-shade" gradientUnits="userSpaceOnUse" x2="0" y1="-328" y2="19">
                    <stop stopColor="#07152b" /><stop offset="1" stopColor="#07152b" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="oak-bark" x2=".96" y2=".16">
                    <stop stopColor="#294f69" /><stop offset=".21" stopColor="#3b4051" />
                    <stop offset=".43" stopColor="#20192f" /><stop offset=".61" stopColor="#533441" />
                    <stop offset=".78" stopColor="#25192d" /><stop offset="1" stopColor="#12223a" />
                </linearGradient>
                <linearGradient id="oak-root" x2=".2" y2="1">
                    <stop stopColor="#322436" /><stop offset=".47" stopColor="#593641" />
                    <stop offset=".82" stopColor="#281d33" /><stop offset="1" stopColor="#10182c" />
                </linearGradient>
                <radialGradient id="hollow" cx=".52" cy="1" r=".87">
                    <stop stopColor="#ffcf69" /><stop offset=".22" stopColor="#d7772b" /><stop offset=".49" stopColor="#6e311b" />
                    <stop offset=".8" stopColor="#260f1b" /><stop offset="1" stopColor="#130e20" />
                </radialGradient>
                <radialGradient id="oak-gold">
                    <stop stopColor="#fff7a0" /><stop offset=".22" stopColor="#ffbf49" stopOpacity=".9" />
                    <stop offset=".56" stopColor="#fe9122" stopOpacity=".42" /><stop offset="1" stopColor="#fb5d13" stopOpacity="0" />
                </radialGradient>
                <clipPath id="oak-wood"><path d={trunk} /></clipPath>
                <g id="oak-knot">
                    <path d="M0-65C-5-32-40-24-20 22Q-3 47-9 76C-6 39 56 5 11-37Z" fill="#221429" />
                    <path d="M-9 22C-53-38 27-56 13 1C6 34-20 13-7-3" stroke="#a6684b" fill="none" strokeWidth="4" />
                </g>
                <g id="oak-leaves">
                    <path fill="#0b1e34" d={leaves.edge} />
                    <path fill="#183949" d={leaves.specks} />
                    <path fill="#071629" d={leaves.edge} transform="translate(0 -14) scale(.85)" />
                </g>
                <g id="oak-spray">
                    <path fill="none" stroke="#0c1e2d" strokeWidth="3" d="M0-27Q-22 12 23 60" />
                    {[0, 11, 21, 31, 43, 55].map((y, i) => (
                        <path key={y} transform={`translate(${y * y / 120 - 6} ${y}) scale(${i % 2 ? -1 : 1} 1)`} d="M0 0Q17-7 22 18Q5 19 0 0Z" fill="#0d2937" />
                    ))}
                </g>
            </defs>
            <Crown />
            <Bark />
            <rect x="-500" y="-1390" width="2630" height="1410" fill="url(#oak-shade)" />
            <Roots />
            <Hollow />
        </>
    );
}
