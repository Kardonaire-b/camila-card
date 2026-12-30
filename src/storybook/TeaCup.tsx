export function TeaPaint() {
    return (
        <>
            <linearGradient id="porcelain-blue">
                <stop stopColor="#bf986b" /><stop offset=".16" stopColor="#5d7985" />
                <stop offset=".68" stopColor="#1b354b" /><stop offset="1" stopColor="#132036" />
            </linearGradient>
            <linearGradient id="vapour-tea" x2="0" y2="1">
                <stop stopColor="#ffedc7" stopOpacity="0" /><stop offset=".8" stopColor="#ffdfc7" stopOpacity=".26" />
                <stop offset="1" stopColor="#ffcb94" stopOpacity="0" />
            </linearGradient>
        </>
    );
}

export function TeaCup({ empty = false }: { empty?: boolean }) {
    return (
        <>
            <ellipse cy="8" rx="115" ry="21" fill="#261425" />
            <ellipse cy="1" rx="101" ry="20" fill={empty ? '#a55166' : '#334055'} stroke="#b67a47" strokeWidth="4" />
            <path fill="none" stroke={empty ? '#993953' : '#29374c'} strokeWidth="17" d="M42-19C141-22 120-114 69-78" />
            <path stroke="#b98a59" fill="none" strokeWidth="3" d="M78-76C115-102 135-33 49-20" />
            <path fill={empty ? 'url(#porcelain-rose)' : 'url(#porcelain-blue)'} d="M-79-89Q-75-23-39-12L-36 0Q0 13 36 0L38-12Q79-26 79-89Z" />
            <path fill="none" stroke="#e0aa64" strokeWidth="3" d="M-78-77Q0-54 77-77M-39-12Q0-3 38-12" />
            <ellipse cy="-89" rx="79" ry="15" fill={empty ? 'url(#cups-inside)' : '#341926'} stroke="#eeb975" strokeWidth="4" />
            {empty ? (
                <g>
                    <path fill="#ffe2b7" opacity=".76" d="M-47-80Q-4-95 47-80Q1-69-47-80Z" />
                    <path fill="#ffda91" d="M6-59A18 18 0 1 0 19-31Q-7-31 6-59" />
                    <use href="#brass-star" transform="translate(16 -49) scale(.36)" />
                </g>
            ) : (
                <>
                    <path d="M-60-86Q-35-96 21-94Q-28-91-51-83Z" fill="#ab4930" />
                    <use href="#brass-star" transform="translate(-12 -42) scale(.7)" />
                    <g stroke="url(#vapour-tea)" fill="none" strokeLinecap="round">
                        <path className="study-steam" strokeWidth="9" d="M-24-94C19-135-86-139-20-203S-26-240-34-267" />
                        <path className="study-steam" strokeWidth="5" d="M12-97C52-124-46-158 13-184Q56-208 12-249" />
                    </g>
                </>
            )}
        </>
    );
}
