import { NextRequest, NextResponse } from "next/server";
import type {
  OwmCurrentResponse,
  OwmForecastResponse,
  OwmAirResponse,
} from "@/lib/types";

export async function GET(req: NextRequest) {
  const lat = req.nextUrl.searchParams.get("lat");
  const lon = req.nextUrl.searchParams.get("lon");

  if (!lat || !lon) {
    return NextResponse.json({ error: "lat, lon 파라미터가 필요합니다" }, { status: 400 });
  }

  const weatherKey = process.env.WEATHER_KEY;
  if (!weatherKey) {
    return NextResponse.json(
      { error: "WEATHER_KEY 환경변수가 설정되지 않았습니다" },
      { status: 500 }
    );
  }

  try {
    const [currentRes, forecastRes, airRes] = await Promise.all([
      fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${weatherKey}&units=metric`
      ),
      fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${weatherKey}&units=metric`
      ),
      fetch(
        `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${weatherKey}`
      ),
    ]);

    if (!currentRes.ok || !forecastRes.ok || !airRes.ok) {
      return NextResponse.json({ error: "날씨 데이터를 가져오지 못했습니다" }, { status: 502 });
    }

    const current: OwmCurrentResponse = await currentRes.json();
    const forecast: OwmForecastResponse = await forecastRes.json();
    const air: OwmAirResponse = await airRes.json();

    return NextResponse.json({ current, forecast, air });
  } catch {
    return NextResponse.json({ error: "날씨 데이터를 가져오는 중 오류가 발생했습니다" }, { status: 500 });
  }
}
