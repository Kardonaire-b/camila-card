import { pine } from './landscape';

const crown = pine(17, 26);
const needles = pine(107, 17);

export default function OldPine() {
    return (
        <g transform="translate(-113 0)">
            <defs>
                <g id="old-pine-crown"><path d="M-4 0L0-300 4 0Z" /><path d={crown} /></g>
                <g id="old-pine-needles"><path d="M-4 0L0-300 4 0Z" /><path d={needles} /></g>
            </defs>
            <path fill="#111b2a" d="M-45 6Q-3-9-14-83T4-206L-11-312L6-396L9-304L27-209Q-5-136 14-66Q16-6 49 8L9 2L2 11L-11 2Z" />
            <path fill="#75463c" d="M36 4Q6-7 8-67Q-8-129 19-204Q-1-164 1-95Q-4-46 15-7L4-24L7-5Z" />
            <path fill="none" stroke="#121d2b" strokeWidth="10" strokeLinecap="round"
                d="M8-128Q-27-167-97-172M12-174Q77-200 143-189M18-204Q-17-237-90-246M13-249Q69-287 99-274" />
            <g fill="#0a2432">
                <use href="#old-pine-crown" transform="translate(1 -236) scale(1.55 .7)" />
                {[[76,-194,1],[135,-188,.81],[-68,-171,-.92],[-77,-245,-1],[61,-277,.88]].map(([x,y,s]) => (
                    <g key={x} transform={'translate(' + x + ' ' + y + ') scale(' + s + ' 1)'}>
                        <path d="M-53 8L-19-13L-32-10L-6-24L-18-23L11-38L6-26L40-24L31-20L63-7L50-6L74 6L44 2L59 11L23 6L24 14L2 4L-12 12L-11 5Z" />
                        <use href="#old-pine-needles" transform="translate(-23 -7) rotate(83) scale(.46 .3)" />
                    </g>
                ))}
            </g>
            <path d="M10-162Q52-180 74-181M8-75Q12-35 19-19" stroke="#e3a162" strokeWidth="2" opacity=".44" fill="none" />
        </g>
    );
}
