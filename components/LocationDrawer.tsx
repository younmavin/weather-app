"use client";

import type { SavedLocation } from "@/lib/locations";
import type { Theme } from "@/lib/theme";

interface Props {
  open: boolean;
  locations: SavedLocation[];
  activeId: string | null;
  theme: Theme;
  onClose: () => void;
  onSelect: (location: SavedLocation) => void;
  onRemove: (id: string) => void;
  onUseCurrentLocation: () => void;
  onToggleTheme: () => void;
}

export default function LocationDrawer({
  open,
  locations,
  activeId,
  theme,
  onClose,
  onSelect,
  onRemove,
  onUseCurrentLocation,
  onToggleTheme,
}: Props) {
  return (
    <>
      <div className={`drawer-backdrop ${open ? "drawer-backdrop--open" : ""}`} onClick={onClose} />

      <aside className={`drawer ${open ? "drawer--open" : ""}`}>
        <div className="drawer__header">
          <h3>내 지역</h3>
          <button type="button" className="drawer__close" onClick={onClose} aria-label="닫기">
            ✕
          </button>
        </div>

        <button type="button" className="drawer__current-btn" onClick={onUseCurrentLocation}>
          📍 현재 위치로 보기
        </button>

        <ul className="drawer__list">
          {locations.length === 0 && (
            <li className="drawer__empty">저장된 지역이 없어요. 상단 + 버튼으로 추가해 보세요.</li>
          )}

          {locations.map((loc) => (
            <li key={loc.id} className={`drawer__item ${loc.id === activeId ? "drawer__item--active" : ""}`}>
              <button type="button" className="drawer__item-btn" onClick={() => onSelect(loc)}>
                {loc.name}
              </button>
              <button
                type="button"
                className="drawer__remove-btn"
                onClick={() => onRemove(loc.id)}
                aria-label={`${loc.name} 삭제`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        <button type="button" className="drawer__theme-btn" onClick={onToggleTheme}>
          {theme === "dark" ? "☀️ 라이트 모드" : "🌙 다크 모드"}
        </button>
      </aside>
    </>
  );
}
