interface Props {
  size?: number;
}

/**
 * 강수량 표시용 아이콘 (구름 + 빗방울)
 * 습도용 DropletIcon과 톤은 같지만 형태로 구분
 */
export default function RainIcon({ size = 13 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M6.5 12.5a4 4 0 0 1 .3-7.98A5.5 5.5 0 0 1 17.2 7.1 3.8 3.8 0 0 1 16.5 14.6H7a4 4 0 0 1-.5-2.1z"
        stroke="#8ea6c2"
        strokeWidth="1.8"
        fill="none"
        strokeLinejoin="round"
      />
      <g stroke="#8ea6c2" strokeWidth="1.8" strokeLinecap="round">
        <line x1="9" y1="17.5" x2="8" y2="19.5" />
        <line x1="13" y1="17.5" x2="12" y2="19.5" />
        <line x1="17" y1="17.5" x2="16" y2="19.5" />
      </g>
    </svg>
  );
}