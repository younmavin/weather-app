import { formatLocalTime } from "@/lib/sunUtils";

interface Props {
  sunrise: number;
  sunset: number;
  timezone: number;
}

export default function SunTimes({ sunrise, sunset, timezone }: Props) {
  return (
    <div className="sun-times">
      <div className="sun-times__item">
        <SunriseIcon />
        <div>
          <p className="sun-times__label">일출</p>
          <p className="sun-times__time">{formatLocalTime(sunrise, timezone)}</p>
        </div>
      </div>

      <div className="sun-times__divider" />

      <div className="sun-times__item">
        <SunsetIcon />
        <div>
          <p className="sun-times__label">일몰</p>
          <p className="sun-times__time">{formatLocalTime(sunset, timezone)}</p>
        </div>
      </div>
    </div>
  );
}

function SunriseIcon() {
  return (
    <svg width="45" height="45" viewBox="0 0 32 32" fill="none">
      {/* 지평선 */}
      <line x1="4" y1="24" x2="28" y2="24" stroke="#ffb02e" strokeWidth="2" strokeLinecap="round" />
      {/* 해 (반원, 지평선 위로) */}
      <path d="M9 24a7 7 0 0 1 14 0" fill="#ffb02e" />
      {/* 광선 */}
      <g stroke="#ffb02e" strokeWidth="1.6" strokeLinecap="round">
        <line x1="16" y1="6" x2="16" y2="9" />
        <line x1="6.5" y1="14.5" x2="8.7" y2="16.3" />
        <line x1="25.5" y1="14.5" x2="23.3" y2="16.3" />
      </g>
      {/* 위쪽 화살표 (뜨는 방향) */}
      <path d="M16 12v6M13.2 15.2 16 12l2.8 3.2" stroke="#c97a00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function SunsetIcon() {
  return (
    <svg width="45" height="45" viewBox="0 0 32 32" fill="none">
      {/* 지평선 */}
      <line x1="4" y1="24" x2="28" y2="24" stroke="#ff8a5c" strokeWidth="2" strokeLinecap="round" />
      {/* 해 (반원, 지평선 위로) */}
      <path d="M9 24a7 7 0 0 1 14 0" fill="#ff8a5c" />
      {/* 광선 */}
      <g stroke="#ff8a5c" strokeWidth="1.6" strokeLinecap="round">
        <line x1="6.5" y1="14.5" x2="8.7" y2="16.3" />
        <line x1="25.5" y1="14.5" x2="23.3" y2="16.3" />
      </g>
      {/* 아래쪽 화살표 (지는 방향) */}
      <path d="M16 8v6M13.2 10.8 16 14l2.8-3.2" stroke="#c9542e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}