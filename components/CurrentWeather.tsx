import { formatWeatherById } from "@/lib/weatherFormat";
import { formatDateLabel } from "@/lib/forecastUtils";
import WeatherIcon from "@/components/icons/WeatherIcon";
import DropletIcon from "@/components/icons/DropletIcon";
import RainIcon from "@/components/icons/RainIcon";
import WindIcon from "@/components/icons/WindIcon";
import type { OwmCurrentResponse } from "@/lib/types";

interface Props {
  addressName: string;
  current: OwmCurrentResponse;
  selectedDate: string;
  maxTemp: number;
  minTemp: number;
  precipitation: number;
}

export default function CurrentWeather({
  addressName,
  current,
  selectedDate,
  maxTemp,
  minTemp,
  precipitation,
}: Props) {
  const {
    main: { temp, humidity, feels_like },
    wind: { speed },
    weather: [{ icon, id }],
  } = current;

  const weatherInfo = formatWeatherById(id);

  return (
    <>
      <div className="current-weather">
        <div className="left">
          <h2>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 22s7-7.5 7-12.5A7 7 0 0 0 5 9.5C5 14.5 12 22 12 22z"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
              <circle cx="12" cy="9.5" r="2.5" fill="currentColor" />
            </svg>
            {addressName}
          </h2>
          <p className="current-date">{formatDateLabel(selectedDate)}</p>
          <div className="temp-wrap">
            <WeatherIcon code={icon} size={56} />
            <div className="temp">{Math.round(temp)}℃</div>
          </div>
        </div>

        <ul className="right">
          <li className="desc">{weatherInfo.text}</li>
          <li>
            최고 {maxTemp}℃ / 최저 {minTemp}℃
          </li>
          <li>체감온도 {Math.round(feels_like)}℃</li>
        </ul>
      </div>

      <div className="current-weather__stats">
        {precipitation > 0 && (
          <>
            <div className="current-weather__stat">
              <RainIcon size={13} />
              강수량 {precipitation}mm
            </div>
            <div className="current-weather__stat-divider" />
          </>
        )}
        <div className="current-weather__stat">
          <DropletIcon size={13} />
          습도 {humidity}%
        </div>
        <div className="current-weather__stat-divider" />
        <div className="current-weather__stat">
          <WindIcon size={13} />
          바람 {speed}m/s
        </div>
      </div>
    </>
  );
}
