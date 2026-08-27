/* eslint-disable react-hooks/refs -- useDragScroll의 ref는 이벤트 핸들러 내부에서만 접근되는 정상 패턴 */
"use client";

import { useState } from "react";
import type { HourlyForecastItem } from "@/lib/forecastUtils";
import WeatherIcon from "@/components/icons/WeatherIcon";
import DropletIcon from "@/components/icons/DropletIcon";
import RainIcon from "@/components/icons/RainIcon";
import WindIcon from "@/components/icons/WindIcon";
import { useDragScroll } from "@/lib/useDragScroll";

interface Props {
  items: HourlyForecastItem[];
}

const COLLAPSED_COUNT = 5;

export default function HourlyForecast({ items }: Props) {
  const [expanded, setExpanded] = useState(false);
  const drag = useDragScroll<HTMLDivElement>();

  const visible = expanded ? items : items.slice(0, COLLAPSED_COUNT);
  const hasMore = items.length > COLLAPSED_COUNT;

  return (
    <>
      <div
        className="hourly-wrap"
        ref={drag.ref}
        onPointerDown={drag.onPointerDown}
        onPointerMove={drag.onPointerMove}
        onPointerUp={drag.onPointerUp}
        onPointerCancel={drag.onPointerUp}
        onClickCapture={drag.onClickCapture}
      >
        {visible.map((item) => (
          <div className="hour-card" key={item.key}>
            <p>{item.timeLabel}</p>
            <WeatherIcon code={item.icon} size={40} />
            <ul>
              <li>{item.temp}℃</li>
              <li>
                <DropletIcon size={11} />
                {item.humidity}%
              </li>
              <li>
                <WindIcon size={11} />
                {item.windSpeed}m/s
              </li>
              {item.precipitation > 0 && (
                <li className="hour-card__precip">
                  <RainIcon size={11} />
                  {item.precipitation}mm
                </li>
              )}
            </ul>
          </div>
        ))}
      </div>

      {hasMore && (
        <button
          type="button"
          className="btn-more"
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? "접기" : "접기"}
        </button>
      )}
    </>
  );
}
