import type { OwmForecastItem } from "./types";

export interface DailyForecast {
  date: string; // "2026-08-14"
  dayName: string;
  humidity: number;
  morningIcon: string;
  afternoonIcon: string;
  maxTemp: number;
  minTemp: number;
  totalPrecipitation: number; // mm, 하루 합산
}

export interface HourlyForecastItem {
  key: string; // dt_txt 그대로 (고유값)
  timeLabel: string; // "오후 3시"
  icon: string;
  temp: number;
  humidity: number;
  windSpeed: number;
  precipitation: number; // mm (해당 3시간 구간)
}

function getPrecipitation(item: OwmForecastItem): number {
  const rain = item.rain?.["3h"] ?? 0;
  const snow = item.snow?.["3h"] ?? 0;
  return Math.round((rain + snow) * 10) / 10;
}

const WEEK = ["일", "월", "화", "수", "목", "금", "토"];

/**
 * forecast.list(3시간 단위 5일치)를 날짜별로 묶어서
 * 카드에 필요한 정보(오전/오후 아이콘, 최고/최저, 습도)로 가공
 */
export function buildDailyForecast(list: OwmForecastItem[]): DailyForecast[] {
  const dailyItems = list.filter((item) => item.dt_txt.includes("12:00:00"));

  return dailyItems.map((item) => {
    const date = item.dt_txt.split(" ")[0];
    const sameDay = list.filter((v) => v.dt_txt.startsWith(date));

    const morning = sameDay.find((v) => v.dt_txt.includes("09:00:00")) ?? sameDay[0];
    const afternoon =
      sameDay.find((v) => v.dt_txt.includes("15:00:00")) ?? sameDay[sameDay.length - 1];

    const temps = sameDay.map((v) => v.main.temp);
    const maxTemp = Math.max(...temps);
    const minTemp = Math.min(...temps);

    const totalPrecipitation =
      Math.round(sameDay.reduce((sum, v) => sum + getPrecipitation(v), 0) * 10) / 10;

    const dayName = WEEK[new Date(date).getDay()];

    return {
      date,
      dayName,
      humidity: afternoon.main.humidity,
      morningIcon: morning.weather[0].icon,
      afternoonIcon: afternoon.weather[0].icon,
      maxTemp: Math.round(maxTemp),
      minTemp: Math.round(minTemp),
      totalPrecipitation,
    };
  });
}

/**
 * 선택된 날짜(date)에 해당하는 시간대별 예보를 카드용으로 가공
 * 오늘 날짜인 경우 이미 지난 시간은 제외
 */
export function buildHourlyForecast(
  list: OwmForecastItem[],
  date: string
): HourlyForecastItem[] {
  const now = new Date();

  const selected = list.filter((item) => {
    const itemDate = new Date(item.dt_txt);
    return item.dt_txt.startsWith(date) && itemDate >= now;
  });

  return selected.map((item) => {
    const hour = Number(item.dt_txt.split(" ")[1].slice(0, 2));
    const timeLabel =
      hour < 12 ? `오전 ${hour || 12}시` : `오후 ${hour === 12 ? 12 : hour - 12}시`;

    return {
      key: item.dt_txt,
      timeLabel,
      icon: item.weather[0].icon,
      temp: Math.round(item.main.temp),
      humidity: item.main.humidity,
      windSpeed: item.wind.speed,
      precipitation: getPrecipitation(item),
    };
  });
}

/**
 * 특정 날짜의 12시 예보 아이템 찾기 (현재 날씨 카드 갱신용)
 */
export function findNoonItem(
  list: OwmForecastItem[],
  date: string
): OwmForecastItem | undefined {
  return list.find((v) => v.dt_txt.startsWith(date) && v.dt_txt.includes("12:00:00"));
}

export function formatDateLabel(date: string): string {
  const target = new Date(date);
  return `${target.getMonth() + 1}월 ${target.getDate()}일 ${WEEK[target.getDay()]}요일`;
}