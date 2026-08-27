"use client";

import { useEffect, useRef, useState } from "react";
import { useWeatherSearch } from "@/lib/useWeatherSearch";
import { buildHourlyForecast } from "@/lib/forecastUtils";
import {
  getSavedLocations,
  addSavedLocation,
  removeSavedLocation,
  getActiveLocationId,
  setActiveLocationId,
  makeId,
  type SavedLocation,
} from "@/lib/locations";
import {
  getStoredTheme,
  setStoredTheme,
  getSystemTheme,
  type Theme,
} from "@/lib/theme";
import AppHeader from "@/components/AppHeader";
import LocationDrawer from "@/components/LocationDrawer";
import SearchModal from "@/components/SearchModal";
import BottomNav from "@/components/BottomNav";
import CurrentWeather from "@/components/CurrentWeather";
import SunTimes from "@/components/SunTimes";
import TodayComment from "@/components/TodayComment";
import TempTrendChart from "@/components/TempTrendChart";
import HourlyForecast from "@/components/HourlyForecast";
import DustCards from "@/components/DustCards";
import ForecastList from "@/components/ForecastList";

export default function Home() {
  const {
    state,
    loading,
    refreshing,
    error,
    search,
    loadByCoords,
    refresh,
    selectDate,
  } = useWeatherSearch();

  const [locations, setLocations] = useState<SavedLocation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(
    () => getStoredTheme() ?? getSystemTheme(),
  );

  const pendingAddRef = useRef(false);

  // 초기 로드: 저장된 지역 -> geolocation -> 검색 대기 (localStorage/geolocation 마운트시 1회 동기화)
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const saved = getSavedLocations();
    setLocations(saved);

    const active = getActiveLocationId();

    const activeLocation = saved.find((l) => l.id === active);
    if (activeLocation) {
      setActiveId(activeLocation.id);
      loadByCoords(activeLocation.lat, activeLocation.lon, activeLocation.name);
      return;
    }

    if (saved.length > 0) {
      setActiveId(saved[0].id);
      loadByCoords(saved[0].lat, saved[0].lon, saved[0].name);
      return;
    }

    // 저장된 지역이 없으면 geolocation 시도
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const res = await fetch(
              `/api/reverse-geocode?lat=${latitude}&lon=${longitude}`,
            );
            const data = await res.json();
            const name = res.ok ? data.addressName : "내 위치";
            loadByCoords(latitude, longitude, name);
          } catch {
            loadByCoords(latitude, longitude, "내 위치");
          }
        },
        () => {
          // 위치 거부시 그냥 검색 대기 상태로 둠
        },
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // 다크모드 적용
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // 검색으로 새 지역 로드 성공시 자동 저장
  useEffect(() => {
    if (!pendingAddRef.current || !state) return;
    pendingAddRef.current = false;

    const saved = addSavedLocation(state.addressName, state.lat, state.lon);
    setLocations(getSavedLocations());
    setActiveId(saved.id);
    setActiveLocationId(saved.id);
  }, [state]);

  function handleSearch(keyword: string) {
    pendingAddRef.current = true;
    search(keyword);
  }

  function handleSelectLocation(loc: SavedLocation) {
    setActiveId(loc.id);
    setActiveLocationId(loc.id);
    loadByCoords(loc.lat, loc.lon, loc.name);
    setDrawerOpen(false);
  }

  function handleRemoveLocation(id: string) {
    removeSavedLocation(id);
    const remaining = getSavedLocations();
    setLocations(remaining);

    if (id === activeId) {
      if (remaining.length > 0) {
        handleSelectLocation(remaining[0]);
      } else {
        setActiveId(null);
      }
    }
  }

  function handleUseCurrentLocation() {
    setDrawerOpen(false);
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;
      try {
        const res = await fetch(
          `/api/reverse-geocode?lat=${latitude}&lon=${longitude}`,
        );
        const data = await res.json();
        const name = res.ok ? data.addressName : "내 위치";
        setActiveId(makeId(latitude, longitude));
        loadByCoords(latitude, longitude, name);
      } catch {
        loadByCoords(latitude, longitude, "내 위치");
      }
    });
  }

  function handleToggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    setStoredTheme(next);
  }

  function handleScrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const selectedDay = state?.daily.find((d) => d.date === state.selectedDate);
  const hourly = state
    ? buildHourlyForecast(state.forecast.list, state.selectedDate)
    : [];
  const pm25 = state
    ? Math.round(state.air.list[0].components.pm2_5)
    : undefined;

  return (
    <div className="app">
      <AppHeader
        locationName={state?.addressName ?? "지역을 검색해 주세요"}
        onMenuClick={() => setDrawerOpen(true)}
        onAddClick={() => setSearchOpen(true)}
      />

      <LocationDrawer
        open={drawerOpen}
        locations={locations}
        activeId={activeId}
        theme={theme}
        onClose={() => setDrawerOpen(false)}
        onSelect={handleSelectLocation}
        onRemove={handleRemoveLocation}
        onUseCurrentLocation={handleUseCurrentLocation}
        onToggleTheme={handleToggleTheme}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSearch={handleSearch}
      />

      <div id="weather">
        {loading && <p className="status-text">로딩중...</p>}
        {!loading && error && <p className="status-text">{error}</p>}
        {!loading && !error && !state && (
          <p className="status-text">상단 + 버튼으로 지역을 검색해 주세요.</p>
        )}

        {!loading && !error && state && selectedDay && (
          <>
            <div className="today-wrap">
              <CurrentWeather
                addressName={state.addressName}
                current={state.current}
                selectedDate={state.selectedDate}
                maxTemp={selectedDay.maxTemp}
                minTemp={selectedDay.minTemp}
                precipitation={selectedDay.totalPrecipitation}
              />
              <TodayComment type={state.weatherType} pm25={pm25} />
              <SunTimes
                sunrise={state.current.sys.sunrise}
                sunset={state.current.sys.sunset}
                timezone={state.current.timezone}
              />
              <TempTrendChart items={hourly} />
              <HourlyForecast items={hourly} />
            </div>

            <DustCards air={state.air} />

            <ForecastList
              daily={state.daily}
              selectedDate={state.selectedDate}
              onSelect={selectDate}
            />
          </>
        )}
      </div>

      <BottomNav
        theme={theme}
        refreshing={refreshing}
        onRefresh={refresh}
        onToggleTheme={handleToggleTheme}
        onOpenLocations={() => setDrawerOpen(true)}
        onScrollTop={handleScrollTop}
        onSearchClick={() => setSearchOpen(true)}
      />
    </div>
  );
}
