import { memo } from 'react';
import BeamValley from './BeamValley';
import { Constellation } from './Constellation';

function Ironwork() {
    return (
        <g>
            <path d="M725-900H2080V168H725Z" fill="#150f21" />
            <path d="M381-392Q687-355 736-32M383-31Q430-369 711-392M12-390Q318-377 389-122"
                fill="none" stroke="#171329" strokeWidth="20" />
            <path d="M381-385Q675-344 731-30M390-31Q432-368 712-385M12-383Q318-371 382-119"
                fill="none" stroke="#c37c4b" strokeWidth="3" />
            <path d="M436-397L323 39H337L480-397ZM507-397L358 45H408L530-397ZM636-397L536 42H560L684-397Z"
                fill="#fff1d1" opacity=".09" />
            {[396, 738].map(x => (
                <g key={x} transform={`translate(${x} 0)`}>
                    <path d="M-24-442H24V93H-24Z" fill="#171328" stroke="#090d22" strokeWidth="6" />
                    <path d="M-20-439V68M13-434V63" stroke="#875244" strokeWidth="6" />
                    <path d="M-22-442V64" stroke="#ffbe6d" strokeWidth="2" />
                    {[-319, -54, 28].map(y => (
                        <g className="cups-brass" key={y} transform={`translate(0 ${y})`}>
                            <rect x="-30" y="-27" width="60" height="54" rx="6" fill="url(#cups-brass)" stroke="#231125" strokeWidth="4" />
                            <path d="M-28-20H28M-28 19H28" stroke="#ffc568" strokeWidth="2" />
                            <circle r="9" fill="url(#cups-brass)" stroke="#451f26" strokeWidth="2" />
                        </g>
                    ))}
                </g>
            ))}
            <path d="M389-349Q531-231 736-351" fill="none" stroke="#d4945d" strokeWidth="2.6" />
            {[[-151, 71], [-64, 35], [30, 91], [107, 56]].map(([x, h], i) => (
                <g key={x} transform={`translate(${x + 580} ${-290 - ((x + 20) ** 2) / 500})`}>
                    <g className="study-charm" style={{ animationDelay: -i * 1.92 + 's' }}>
                        <path d={`M0 0V${h}`} stroke="#f1b279" strokeWidth="2" />
                        <use href="#brass-star" transform={`translate(0 ${h}) scale(${i % 2 ? .55 : .88})`} />
                    </g>
                </g>
            ))}
        </g>
    );
}

export default memo(function LighthouseWindow() {
    return (
        <>
            <defs>
                <linearGradient id="cups-brass">
                    <stop stopColor="#4e2433" /><stop offset=".18" stopColor="#bf7446" />
                    <stop offset=".32" stopColor="#ffe9a4" /><stop offset=".57" stopColor="#b75b2e" />
                    <stop offset=".81" stopColor="#4e2330" /><stop offset="1" stopColor="#e28d4f" />
                </linearGradient>
                <radialGradient id="beam-glow">
                    <stop stopColor="#fffbd3" /><stop offset=".22" stopColor="#ffd877" stopOpacity=".84" />
                    <stop offset=".52" stopColor="#ff9838" stopOpacity=".52" /><stop offset="1" stopColor="#ff6e2a" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="starlamp" href="#beam-glow" />
                <linearGradient id="cups-ray">
                    <stop stopColor="#fff7c7" stopOpacity=".5" /><stop offset="1" stopColor="#ffb343" stopOpacity="0" />
                </linearGradient>
                <g id="brass-star">
                    <path fill="url(#cups-brass)" stroke="#ffcf83" d="M0-19L5-6 20-6 9 3 13 18 0 9-13 18-9 3-20-6-5-6Z" />
                    <path fill="#fff1bc" opacity=".7" d="M0-19V0L-5-6ZM0 0L9 3 13 18ZM0 0L-9 3-20-6Z" />
                </g>
            </defs>
            <g transform="translate(-104 -43) scale(.81)">
                <BeamValley width={1580} sweep={0} />
            </g>
            <g fill="#132747">
                {[[-641,-46,.79],[-587,14,.59],[-493,-27,.45],[-398,72,.67],[-261,81,.58],[-198,89,.39],
                    [-155,88,.34],[-107,68,.46],[-63,79,.33],[22,79,.36],[63,68,.71],[153,74,1.19],
                    [252,75,1.21],[334,58,.67],[391,42,.88],[462,61,.51],[517,66,.82],[612,82,.52],[667,64,.84]].map(([x,y,s]) =>
                    <use key={x} href="#beam-fir" transform={`translate(${x} ${y}) scale(${s})`} />)}
                <path d="M-750-63Q-463-31-364 6L-37 76 163 31 492 13 743-25V99H-750Z" />
            </g>
            <g className="cups-cats" color="#fff3ba">
                <g transform="translate(-264 -282) rotate(-8) scale(.89)"><Constellation /></g>
                <g transform="translate(-55 -301) rotate(9) scale(.81)"><Constellation /></g>
            </g>
            <ellipse cx="48" cy="21" rx="697" ry="112" fill="url(#beam-mist)" opacity=".39" />
            <Ironwork />
            <g transform="scale(-1 1)"><Ironwork /></g>
            <path d="M-2000-2500H2000V-479Q0-283-2000-479Z" fill="#130e21" />
            <path d="M-1200-417Q0-346 1200-417" fill="none" stroke="#c17849" strokeWidth="6" />
            <path d="M-1200-452Q0-360 1200-452" stroke="#6d3c35" strokeWidth="12" fill="none" />
            <path className="cups-ray" fill="url(#cups-ray)" d="M-801 12L784-302V-197L-801 22ZM-787 38L604-133V-2L-787 55Z" />
            <ellipse cx="-684" cy="4" rx="699" ry="544" fill="url(#beam-glow)" opacity=".32" />
        </>
    );
});
