import { memo } from 'react';

function Profile({ ginger }: { ginger: boolean }) {
    const id = ginger ? 'amber' : 'pearl';
    const stripe = ginger ? '#932938' : '#373358';
    const coat = `url(#${id}-coat)`;
    const cream = `url(#${id}-cream)`;
    const rim = `url(#${id}-rim)`;
    return (
        <g className={ginger ? 'pane-ginger' : 'pane-grey'}>
            <defs>
                <radialGradient id={id + '-coat'} cx=".94" cy=".39" r=".92">
                    <stop stopColor={ginger ? '#fff0ae' : '#ffebcc'} />
                    <stop offset=".24" stopColor={ginger ? '#f79848' : '#aaa7c5'} />
                    <stop offset=".59" stopColor={ginger ? '#ad4636' : '#595982'} />
                    <stop offset="1" stopColor={ginger ? '#451b35' : '#272344'} />
                </radialGradient>
                <radialGradient id={id + '-cream'} cx=".94" cy=".21" r=".93">
                    <stop stopColor="#fff9de" /><stop offset=".38" stopColor={ginger ? '#ffe0ab' : '#fae3d2'} />
                    <stop offset=".75" stopColor={ginger ? '#e19764' : '#b09eb1'} /><stop offset="1" stopColor={ginger ? '#a74c45' : '#646282'} />
                </radialGradient>
                <linearGradient id={id + '-rim'} x1="1" x2="0" y1=".25" y2=".65">
                    <stop stopColor="#fffacb" /><stop offset=".35" stopColor={ginger ? '#ffbf5d' : '#ffcf94'} />
                    <stop offset="1" stopColor={ginger ? '#e76738' : '#a9c9ff'} stopOpacity=".09" />
                </linearGradient>
                <linearGradient id={id + '-sleeve'} x1=".69" y1=".16" x2=".87" y2=".49">
                    <stop stopColor={ginger ? '#ffbd66' : '#c7b4c9'} />
                    <stop offset=".35" stopColor={ginger ? '#d46b33' : '#8583a7'} />
                    <stop offset="1" stopColor={ginger ? '#792837' : '#403b65'} />
                </linearGradient>
            </defs>
            <path fill={coat} d="M-764 709Q-712 259-473 4L-308-25Q-308 79-233 156L-259 148-210 205-230 197Q-116 359-169 687Z" />
            <path fill={cream} d="M-350 46L-270 35Q-273 106-222 163L-243 157-194 215-217 201Q-135 347-165 639H-302Q-316 271-417 147L-391 160-432 105-397 121Z" />
            <g className="pane-head">
                <path fill={ginger ? '#993735' : '#51415e'} stroke={ginger ? '#ff9f4e' : '#d1acc0'} strokeWidth="4"
                    d="M-362-147Q-316-237-285-250Q-275-242-270-139Z" />
                <path fill={coat} d="M-479-107Q-524-215-505-286Q-484-300-366-183Q-290-186-241-133Q-204-99-209-57Q-210-35-178-13Q-175 1-189 16Q-190 64-247 74Q-289 111-401 101L-388 109Q-461 107-504 58L-533 59-507 38-543 30-520 16-535 12-517-7Q-528-60-479-107Z" />
                <path fill={stripe} opacity=".7" d="M-362-180Q-335-161-342-112Q-328-129-330-165L-311-127Q-306-148-316-175ZM-297-167Q-278-152-280-128L-268-140-263-111-251-140ZM-518-38Q-464-63-411-29L-440-33-425-19Q-479-39-518-11ZM-520 10Q-470-15-411 7Q-469 9-486 30Z" />
                <path fill="#74354d" d="M-459-88Q-496-189-491-259Q-459-242-391-168Z" />
                <path fill="#d47170" d="M-456-104Q-491-190-487-253Q-432-206-398-163L-436-165-417-154-450-154-432-140Z" />
                <path fill="#fba58b" d="M-487-249L-454-180-456-207-411-167-435-173-430-160-453-168-440-141Q-478-170-487-249" />
                <path fill={cream} d="M-396 38Q-338 58-285 11Q-265-10-231-6Q-209-4-185-18Q-167 5-190 19Q-193 63-240 73Q-312 95-396 38Z" />
                <path fill={rim} d="M-479-107Q-525-214-506-287Q-485-303-366-184Q-284-188-232-126Q-201-91-207-57Q-205-33-177-15L-189-11Q-222-43-215-59Q-220-109-250-124L-243-113Q-294-174-357-172L-340-164-380-174Q-491-287-501-277Q-512-201-479-107M-398 103Q-308 105-247 72Q-203 61-188 16Q-188 62-244 78Q-304 114-398 103" />
                <ellipse className="pane-cheek" cx="-311" cy="8" rx="72" ry="35" fill="url(#pane-blush)" />
                <path d="M-214-15Q-206-21-183-18Q-168-17-177-4L-188 6Q-195 7-214-15" fill="#9a4156" />
                <path d="M-209-16Q-174-22-176-11Q-195-15-201-10Z" fill="#ffae99" />
                <path className="pane-mouth" d="M-190 5Q-198 27-228 24Q-244 23-249 15" fill="none" stroke="#632f41" strokeLinecap="round" strokeWidth="4.5" />
                <path className="pane-brow" d="M-300-112Q-283-131-262-119Q-278-123-300-112" fill={stripe} />
                <g transform="translate(-269 -55)">
                    <g className="pane-eye">
                        <path fill="#20162d" d="M-42-23Q-32-19-26-23Q-14-43 9-37Q34-33 31-1Q30 28 8 32Q-24 34-30-13Z" />
                        <ellipse cx="2" cy="1" rx="25" ry="29" fill="url(#pane-iris)" />
                        <ellipse className="pane-pupil" cx="8" cy="-3" rx="18" ry="26" fill="#1d142e" />
                        <circle cx="16" cy="-13" r="24" fill="url(#pane-fire)" />
                        <use href="#pane-star" transform="translate(16 -13) scale(.7)" fill="#fffde8" />
                        <circle cx="-8" cy="11" r="4" fill="#fff6bf" />
                    </g>
                    <path className="pane-smile" d="M-40 1Q-11 31 30 0Q-6 42-40 1Z" fill="#211731" stroke="#241730" strokeWidth="3" strokeLinejoin="round" />
                </g>
                <path d="M-261 22Q-363 5-473 51M-257 30Q-382 36-445 83M-264 38Q-337 55-381 87"
                    fill="none" stroke="#ffeecb" strokeWidth="2.1" strokeLinecap="round" opacity=".83" />
                <path fill="#875468" d="M-255 5a3 3 0 1 0 1 0M-276 13a3 3 0 1 0 1 0M-238 1a2.5 2.5 0 1 0 1 0" />
            </g>
            <g className="pane-paw">
                <path fill={`url(#${id}-sleeve)`}
                    d="M-419 359Q-409 237-303 220C-213 207-174 181-145 103L-148 118-129 87-131 97-112 57-31 81C-46 192-104 305-206 346Q-272 372-284 451Z" />
                <path fill={stripe} opacity=".53"
                    d="M-171 161Q-139 157-108 200Q-137 180-187 183ZM-219 198Q-177 195-162 251Q-187 219-252 210Z" />
                <path fill={rim} d="M-395 281Q-363 228-302 218C-214 205-174 180-145 103L-148 118-129 87-131 97-112 57-105 70Q-133 169-187 201L-181 192Q-217 219-281 228L-270 222Q-345 228-395 281" />
                <path fill={cream} d="M-136 105C-111 72-129 32-103 6Q-91-7-79-6C-66-25-40-26-30-13C-9-13-1 6-7 23Q3 37-6 55Q-1 77-24 88Q-37 108-52 113L-48 103Q-64 122-92 126L-85 118Q-112 123-136 105Z" />
                <path fill={rim} d="M-123 70Q-125 2-79-6Q-58-33-30-13Q-6-12-6 12Q-15-13-36-7Q-57-22-75 1Q-104 2-123 70" />
                <path d="M-79-5Q-87 5-85 16M-30-12Q-50-9-54 11M-7 23Q-18 17-28 25M-6 55Q-14 50-21 55"
                    fill="none" stroke={ginger ? '#a54033' : '#65516c'} strokeOpacity=".53" strokeWidth="3" strokeLinecap="round" />
                <path d="M-104 46L-85 26-90 37-76 29Q-91 46-104 46" fill="#fff8de" opacity=".58" />
                <g className="pane-print">
                    <path d="M6 3Q19 11 13 27Q23 39 12 55Q17 74 5 78Z" fill="#ffe1ce" opacity=".34" />
                    <path d="M-5 4Q-1 15-5 24M-3 32V48M-4 60L-7 72" fill="none" stroke="#fff9cf" strokeWidth="3" strokeLinecap="round" />
                </g>
            </g>
        </g>
    );
}

export default memo(function GlassKitten({ ginger = false }: { ginger?: boolean }) {
    return (
        <g transform={ginger ? undefined : 'scale(-1 1)'}>
            <Profile ginger={ginger} />
        </g>
    );
});
