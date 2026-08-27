import {
  getDustLabel,
  getDustText,
  getFineDustLabel,
  getFineDustText,
} from "@/lib/weatherFormat";
import type { OwmAirResponse } from "@/lib/types";

interface Props {
  air: OwmAirResponse;
}

export default function DustCards({ air }: Props) {
  const pm10 = Math.round(air.list[0].components.pm10);
  const pm25 = Math.round(air.list[0].components.pm2_5);

  return (
    <div className="dust-wrap">
      <div className={`dust-card ${getDustText(pm10)}`}>
        <div className="bar" />
        <div>
          <h5>미세먼지</h5>
          <p>{pm10}㎍/㎥</p>
          <p>{getDustLabel(pm10)}</p>
        </div>
      </div>

      <div className={`dust-card ${getFineDustText(pm25)}`}>
        <div className="bar" />
        <div>
          <h5>초미세먼지</h5>
          <p>{pm25}㎍/㎥</p>
          <p>{getFineDustLabel(pm25)}</p>
        </div>
      </div>
    </div>
  );
}
