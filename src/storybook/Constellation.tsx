const starMap = [[0, 62], [24, 1], [55, 32], [99, 29], [127, 0], [149, 60],
    [121, 96], [76, 110], [29, 96]];

export function Constellation() {
    return (
        <g>
            <path className="study-trace" d={`M${starMap.join(' ')}Z`} fill="none"
                stroke="currentColor" strokeWidth="1.55" pathLength="1" />
            <path className="study-trace" d="M-16 58L29 71M-12 80L29 78M119 69L165 56M119 77L161 82"
                pathLength="1" stroke="currentColor" opacity=".86" fill="none" strokeWidth="1.3" />
            {starMap.map(([x, y], i) => (
                <g key={x} className={i === 8 ? 'ninth-star' : undefined} transform={`translate(${x} ${y})`}>
                    <circle className="study-star-halo" r="15" fill="url(#starlamp)" />
                    <path d="M0-7Q.8-.7 6 0Q.7.6 0 7Q-.7.7-6 0Q-.7-.8 0-7" fill="currentColor" />
                    <circle fill="currentColor" r={i % 3 ? 1.8 : 2.5} />
                </g>
            ))}
        </g>
    );
}
