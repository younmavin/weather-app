import { getTodayComment } from "@/lib/weatherFormat";
import type { WeatherType } from "@/lib/types";

interface Props {
  type: WeatherType;
  pm25?: number;
}

export default function TodayComment({ type, pm25 }: Props) {
  const comment = getTodayComment(type, pm25);

  return (
    <div className="today-comment">
      {comment.split("\n").map((line, i) => (
        <p key={i}>{line}</p>
      ))}
    </div>
  );
}
