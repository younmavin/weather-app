"use client";

import type { Theme } from "@/lib/theme";

interface Props {
  theme: Theme;
  refreshing: boolean;
  onRefresh: () => void;
  onToggleTheme: () => void;
  onOpenLocations: () => void;
  onScrollTop: () => void;
  onSearchClick: () => void;
}

export default function BottomNav({
  theme,
  refreshing,
  onRefresh,
  onToggleTheme,
  onOpenLocations,
  onScrollTop,
  onSearchClick,
}: Props) {
  return (
    <nav className="bottom-nav">
      <button type="button" className="bottom-nav__btn" onClick={onOpenLocations} aria-label="내 지역">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 22s7-7.5 7-12.5A7 7 0 0 0 5 9.5C5 14.5 12 22 12 22z"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="12" cy="9.5" r="2.5" fill="currentColor" />
        </svg>
        <span>지역</span>
      </button>

      <button type="button" className="bottom-nav__btn" onClick={onSearchClick} aria-label="지역 검색">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span>검색</span>
      </button>

      {/* <button
        type="button"
        className={`bottom-nav__btn ${refreshing ? "bottom-nav__btn--spin" : ""}`}
        onClick={onRefresh}
        aria-label="새로고침"
      >
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M18 4v5h-5M6 20v-5h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>새로고침</span>
      </button> */}

      <button type="button" className="bottom-nav__btn" onClick={onToggleTheme} aria-label="테마 전환">
        {theme === "dark" ? (
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="2" />
            <path
              d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
            <path
              d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        )}
        <span>{theme === "dark" ? "라이트" : "다크"}</span>
      </button>

       <button type="button" className="bottom-nav__btn" onClick={onScrollTop} aria-label="맨 위로">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
          <path d="M12 20V6M6 11l6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>맨위로</span>
      </button>
    </nav>
  );
}