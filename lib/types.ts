// OpenWeatherMap current weather 응답
export interface OwmWeatherCondition {
  id: number;
  icon: string;
  main: string;
  description: string;
}

export interface OwmCurrentResponse {
  main: { temp: number; feels_like: number; humidity: number };
  wind: { speed: number };
  weather: OwmWeatherCondition[];
  sys: { sunrise: number; sunset: number }; // unix seconds (UTC)
  timezone: number; // UTC 대비 오프셋 (초)
}

// OpenWeatherMap 5day/3hour forecast 응답
export interface OwmForecastItem {
  dt_txt: string; // "2026-08-14 12:00:00"
  main: { temp: number; humidity: number };
  wind: { speed: number };
  weather: OwmWeatherCondition[];
  rain?: { "3h": number };
  snow?: { "3h": number };
}

export interface OwmForecastResponse {
  list: OwmForecastItem[];
}

// OpenWeatherMap air pollution 응답
export interface OwmAirResponse {
  list: {
    components: { pm10: number; pm2_5: number };
  }[];
}

// Kakao 주소 검색 응답
export interface KakaoAddressDocument {
  address_name: string;
  x: string; // longitude
  y: string; // latitude
}

export interface KakaoAddressResponse {
  documents: KakaoAddressDocument[];
}

// API 통합 응답 (서버 라우트가 클라이언트로 내려주는 형태)
export interface WeatherApiResponse {
  addressName: string;
  current: OwmCurrentResponse;
  forecast: OwmForecastResponse;
  air: OwmAirResponse;
}

export type WeatherType =
  | "storm"
  | "rain"
  | "snow"
  | "fog"
  | "clear"
  | "cloud"
  | "default";

export interface WeatherInfo {
  text: string;
  type: WeatherType;
}