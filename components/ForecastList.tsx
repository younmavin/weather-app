import type { DailyForecast } from "@/lib/forecastUtils";
import WeatherIcon from "@/components/icons/WeatherIcon";
import DropletIcon from "@/components/icons/DropletIcon";
import RainIcon from "@/components/icons/RainIcon";

interface Props {
  daily: DailyForecast[];
  selectedDate: string;
  onSelect: (date: string) => void;
}

export default function ForecastList({ daily, selectedDate, onSelect }: Props) {
  return (
    <div className="forecast-wrap">
      {daily.map((day) => (
        <div
          key={day.date}
          className={`forecast-card ${day.date === selectedDate ? "active" : ""}`}
          onClick={() => onSelect(day.date)}
        >
          <div className="date-wrap">
            <p className="day">{day.dayName}요일</p>
            <p className="date">{day.date}</p>
          </div>

          <div className="forecast-card__meta">
            <span className="forecast-card__meta-row">
              <DropletIcon size={13} />
              {day.humidity}%
            </span>
            {day.totalPrecipitation > 0 && (
              <span className="forecast-card__meta-row forecast-card__meta-row--precip">
                <RainIcon size={13} />
                {day.totalPrecipitation}mm
              </span>
            )}
          </div>

          <div className="forecast-card__icons">
            <WeatherIcon code={day.morningIcon} size={28} />
            <WeatherIcon code={day.afternoonIcon} size={28} />
          </div>

         <div className="forecast-card__temp">
            <span className="max">{day.maxTemp}℃</span>
            <span className="forecast-card__temp-divider" />
            <span className="min">{day.minTemp}℃</span>
          </div>
        </div>
      ))}
    </div>
  );
}
