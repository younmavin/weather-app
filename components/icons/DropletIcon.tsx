interface DropletProps {
  size?: number;
  filled?: boolean;
}

/**
 * 습도(outline)/강수량(filled) 표시용 물방울 아이콘
 * 톤을 하나로 통일하기 위해 OWM 회색 아이콘, 이모지 대신 사용
 */
export default function DropletIcon({ size = 13, filled = false }: DropletProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2.5c3.5 4.2 7 8.4 7 12.5a7 7 0 1 1-14 0c0-4.1 3.5-8.3 7-12.5z"
        stroke={filled ? "none" : "#8ea6c2"}
        strokeWidth="2"
        fill={filled ? "#4a90d9" : "none"}
      />
    </svg>
  );
}