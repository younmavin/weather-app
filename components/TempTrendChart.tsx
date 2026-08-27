"use client";

import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import type { HourlyForecastItem } from "@/lib/forecastUtils";

interface Props {
  items: HourlyForecastItem[];
}

export default function TempTrendChart({ items }: Props) {
  if (items.length === 0) return null;

  const data = items.map((item) => ({
    time: item.timeLabel.replace("오전 ", "").replace("오후 ", ""),
    temp: item.temp,
  }));

  return (
    <div className="temp-trend">
      <ResponsiveContainer width="100%" height={90}>
        <LineChart data={data} margin={{ top: 10, right: 12, left: 12, bottom: 0 }}>
          <XAxis
            dataKey="time"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "var(--color-text-muted)" }}
          />
          <Tooltip
            formatter={(value) => [`${value}℃`, "기온"]}
            labelFormatter={() => ""}
            contentStyle={{
              borderRadius: 12,
              border: "none",
              fontSize: 12,
              background: "var(--color-card)",
              color: "var(--color-text)",
            }}
          />
          <Line
            type="monotone"
            dataKey="temp"
            stroke="var(--color-accent)"
            strokeWidth={2.5}
            dot={{ r: 3, fill: "var(--color-accent)" }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
