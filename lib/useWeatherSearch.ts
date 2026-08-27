"use client";

import { useCallback, useState } from "react";
import { formatWeatherById } from "./weatherFormat";
import { buildDailyForecast, findNoonItem, type DailyForecast } from "./forecastUtils";
import { saveHistory, saveLastCity } from "./history";
import type {
  KakaoAddressDocument,
  OwmCurrentResponse,
  OwmForecastResponse,
  OwmAirResponse,
  WeatherType,
} from "./types";

interface WeatherState {
  addressName: string;
  lat: number;
  lon: number;
  current: OwmCurrentResponse;
  forecast: OwmForecastResponse;
  air: OwmAirResponse;
  daily: DailyForecast[];
  selectedDate: string;
  weatherType: WeatherType;
}

interface UseWeatherSearchResult {
  state: WeatherState | null;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  search: (keyword: string) => Promise<void>;
  loadByCoords: (lat: number, lon: number, name?: string) => Promise<void>;
  refresh: () => Promise<void>;
  selectDate: (date: string) => void;
}

async function fetchWeatherByCoords(lat: number, lon: number) {
  const res = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "날씨 정보를 가져오지 못했습니다");
  return data as { current: OwmCurrentResponse; forecast: OwmForecastResponse; air: OwmAirResponse };
}

export function useWeatherSearch(): UseWeatherSearchResult {
  const [state, setState] = useState<WeatherState | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const applyWeather = useCallback(
    (
      lat: number,
      lon: number,
      addressName: string,
      weather: {
        current: OwmCurrentResponse;
        forecast: OwmForecastResponse;
        air: OwmAirResponse;
      },
      preserveDate?: string
    ) => {
      const { current, forecast, air } = weather;
      const daily = buildDailyForecast(forecast.list);
      const stillValid = preserveDate && daily.some((d) => d.date === preserveDate);
      const selectedDate = stillValid ? preserveDate! : daily[0]?.date ?? "";
      const noonItem = findNoonItem(forecast.list, selectedDate);
      const weatherType = formatWeatherById(
        (noonItem ?? { weather: current.weather })?.weather[0].id
      ).type;

      setState({
        addressName,
        lat,
        lon,
        current,
        forecast,
        air,
        daily,
        selectedDate,
        weatherType,
      });
    },
    []
  );

  const loadByCoords = useCallback(
    async (lat: number, lon: number, name?: string) => {
      setLoading(true);
      setError(null);
      try {
        const weather = await fetchWeatherByCoords(lat, lon);
        applyWeather(lat, lon, name ?? "선택한 위치", weather);
      } catch (err) {
        setError(err instanceof Error ? err.message : "에러가 발생했습니다");
        setState(null);
      } finally {
        setLoading(false);
      }
    },
    [applyWeather]
  );

  const search = useCallback(
    async (keyword: string) => {
      const trimmed = keyword.trim();
      if (!trimmed) return;

      setLoading(true);
      setError(null);

      try {
        const geoRes = await fetch(`/api/geocode?query=${encodeURIComponent(trimmed)}`);
        const geoData = await geoRes.json();

        if (!geoRes.ok) {
          setError(geoData.error ?? "검색 결과가 없습니다");
          setState(null);
          return;
        }

        const { x: lon, y: lat, address_name }: KakaoAddressDocument = geoData;

        const weather = await fetchWeatherByCoords(Number(lat), Number(lon));

        saveHistory(trimmed);
        saveLastCity(trimmed);

        applyWeather(Number(lat), Number(lon), address_name, weather);
      } catch {
        setError("에러가 발생했습니다");
        setState(null);
      } finally {
        setLoading(false);
      }
    },
    [applyWeather]
  );

  const refresh = useCallback(async () => {
    if (!state) return;

    setRefreshing(true);
    setError(null);
    try {
      const weather = await fetchWeatherByCoords(state.lat, state.lon);
      applyWeather(state.lat, state.lon, state.addressName, weather, state.selectedDate);
    } catch (err) {
      setError(err instanceof Error ? err.message : "새로고침에 실패했습니다");
    } finally {
      setRefreshing(false);
    }
  }, [state, applyWeather]);

  const selectDate = useCallback(
    (date: string) => {
      if (!state) return;
      const noonItem = findNoonItem(state.forecast.list, date);
      const weatherType = noonItem
        ? formatWeatherById(noonItem.weather[0].id).type
        : state.weatherType;
      setState({ ...state, selectedDate: date, weatherType });
    },
    [state]
  );

  return { state, loading, refreshing, error, search, loadByCoords, refresh, selectDate };
}