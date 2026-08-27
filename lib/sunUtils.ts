/**
 * unix timestamp(초)를 해당 지역의 타임존 오프셋(초) 기준 "HH:mm"으로 변환
 * 브라우저 로컬 타임존이 아니라 조회한 지역의 타임존으로 표시하기 위함
 */
export function formatLocalTime(unixSeconds: number, timezoneOffsetSeconds: number): string {
  const localMs = (unixSeconds + timezoneOffsetSeconds) * 1000;
  const date = new Date(localMs);

  const hh = String(date.getUTCHours()).padStart(2, "0");
  const mm = String(date.getUTCMinutes()).padStart(2, "0");

  return `${hh}:${mm}`;
}