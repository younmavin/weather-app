"use client";

interface Props {
  locationName: string;
  onMenuClick: () => void;
  onAddClick: () => void;
}

export default function AppHeader({ locationName, onMenuClick, onAddClick }: Props) {
  return (
    <header className="app-header">
      <button type="button" className="app-header__icon-btn" onClick={onMenuClick} aria-label="지역 목록">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      <div className="app-header__location">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 22s7-7.5 7-12.5A7 7 0 0 0 5 9.5C5 14.5 12 22 12 22z"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="12" cy="9.5" r="2.5" fill="currentColor" />
        </svg>
        <span>{locationName}</span>
      </div>

      <button type="button" className="app-header__icon-btn" onClick={onAddClick} aria-label="지역 추가">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </header>
  );
}
