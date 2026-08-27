import type { WeatherInfo, WeatherType } from "./types";

export function formatWeatherById(id: number): WeatherInfo {
  if (id >= 200 && id < 300) return { text: "천둥", type: "storm" };
  if (id >= 300 && id < 400) return { text: "이슬비", type: "rain" };
  if (id >= 500 && id < 600) return { text: "비", type: "rain" };
  if (id >= 600 && id < 700) return { text: "눈", type: "snow" };
  if (id >= 700 && id < 800) return { text: "안개", type: "fog" };
  if (id === 800) return { text: "맑음", type: "clear" };
  if (id > 800) return { text: "구름", type: "cloud" };
  return { text: "날씨", type: "default" };
}

export function getDustText(value: number): string {
  if (value <= 30) return "good";
  if (value <= 80) return "normal";
  if (value <= 150) return "bad";
  return "worst";
}

export function getDustLabel(value: number): string {
  if (value <= 30) return "좋음";
  if (value <= 80) return "보통";
  if (value <= 150) return "나쁨";
  return "매우나쁨";
}

export function getFineDustText(value: number): string {
  if (value <= 15) return "good";
  if (value <= 35) return "normal";
  if (value <= 75) return "bad";
  return "worst";
}

export function getFineDustLabel(value: number): string {
  if (value <= 15) return "좋음";
  if (value <= 35) return "보통";
  if (value <= 75) return "나쁨";
  return "매우나쁨";
}

export function getTodayComment(type: WeatherType, pm25?: number): string {
  const base = getBaseComment(type);
  const dustNote = getDustNote(pm25);
  return dustNote ? `${base}\n${dustNote}` : base;
}

function getBaseComment(type: WeatherType): string {
  switch (type) {
    case "clear":
      return "맑은 하늘이 이어져요. 가볍게 산책하기 좋은 날씨예요.";
    case "rain":
      return "비 예보가 있어요. 외출 시 우산 챙기는 걸 추천해요.";
    case "snow":
      return "눈이 예상돼요. 길이 미끄러울 수 있으니 조심하세요.";
    case "storm":
      return "천둥 번개 가능성이 있어요. 야외 활동은 주의해 주세요.";
    case "fog":
      return "안개가 짙은 날이에요. 운전 시 시야를 조심하세요.";
    default:
      return "구름이 많은 날씨예요. 일교차를 체크해 보세요.";
  }
}

function getDustNote(pm25?: number): string | null {
  if (pm25 === undefined) return null;
  if (pm25 <= 15) return null; // 좋음이면 굳이 언급 안 함
  if (pm25 <= 35) return "공기가 약간 탁해요. 환기는 짧게 하는 게 좋아요.";
  return "공기가 탁한 편이에요. 외출 시 마스크 착용을 권해요.";
}

const WEEK = ["일", "월", "화", "수", "목", "금", "토"];

export function getDayName(date: Date): string {
  return WEEK[date.getDay()];
}
