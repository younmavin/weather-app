export type IconKind =
  | "sun"
  | "moon"
  | "cloud-sun"
  | "cloud-moon"
  | "cloud"
  | "cloud-dark"
  | "rain"
  | "snow"
  | "storm"
  | "fog";

/**
 * OpenWeatherMap 아이콘 코드(예: "01d", "10n")를 자체 아이콘 종류로 매핑
 */
export function owmCodeToIconKind(code: string): IconKind {
  const isNight = code.endsWith("n");
  const base = code.slice(0, 2);

  switch (base) {
    case "01":
      return isNight ? "moon" : "sun";
    case "02":
      return isNight ? "cloud-moon" : "cloud-sun";
    case "03":
      return "cloud";
    case "04":
      return "cloud-dark";
    case "09":
    case "10":
      return "rain";
    case "11":
      return "storm";
    case "13":
      return "snow";
    case "50":
      return "fog";
    default:
      return "sun";
  }
}

interface Props {
  code: string; // OWM icon code, e.g. "01d"
  size?: number;
}

export default function WeatherIcon({ code, size = 48 }: Props) {
  const kind = owmCodeToIconKind(code);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {renderIcon(kind)}
    </svg>
  );
}

function renderIcon(kind: IconKind) {
  switch (kind) {
    case "sun":
      return <Sun />;
    case "moon":
      return <Moon />;
    case "cloud-sun":
      return (
        <>
          <g transform="translate(-6,-6) scale(0.55)">
            <Sun />
          </g>
          <Cloud fill="#7fb8f0" />
        </>
      );
    case "cloud-moon":
      return (
        <>
          <g transform="translate(-6,-6) scale(0.55)">
            <Moon />
          </g>
          <Cloud fill="#7fb8f0" />
        </>
      );
    case "cloud":
      return <Cloud fill="#7fb8f0" />;
    case "cloud-dark":
      return <Cloud fill="#9aa5b1" />;
    case "rain":
      return (
        <>
          <Cloud fill="#8ea6c2" y={-4} />
          <RainDrops />
        </>
      );
    case "snow":
      return (
        <>
          <Cloud fill="#a9c3dd" y={-4} />
          <SnowFlakes />
        </>
      );
    case "storm":
      return (
        <>
          <Cloud fill="#6b7686" y={-4} />
          <Bolt />
        </>
      );
    case "fog":
      return <FogLines />;
    default:
      return <Sun />;
  }
}

function Sun() {
  return (
    <g>
      <circle cx="32" cy="32" r="14" fill="#ffb02e" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1="32"
          y1="8"
          x2="32"
          y2="14"
          stroke="#ffb02e"
          strokeWidth="3"
          strokeLinecap="round"
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
    </g>
  );
}

function Moon() {
  return (
    <path
      d="M40 14a18 18 0 1 0 10 32 14 14 0 0 1-10-32z"
      fill="#ffd25a"
    />
  );
}

function Cloud({ fill, y = 0 }: { fill: string; y?: number }) {
  return (
    <g transform={`translate(0, ${y})`}>
      <path
        d="M20 42a10 10 0 0 1-2-19.8 13 13 0 0 1 25-4A11 11 0 0 1 46 42H20z"
        fill={fill}
      />
    </g>
  );
}

function RainDrops() {
  return (
    <g stroke="#4a90d9" strokeWidth="3" strokeLinecap="round">
      <line x1="24" y1="46" x2="21" y2="54" />
      <line x1="34" y1="46" x2="31" y2="54" />
      <line x1="44" y1="46" x2="41" y2="54" />
    </g>
  );
}

function SnowFlakes() {
  return (
    <g fill="#bfe1ff">
      <circle cx="24" cy="50" r="2.5" />
      <circle cx="34" cy="54" r="2.5" />
      <circle cx="44" cy="50" r="2.5" />
    </g>
  );
}

function Bolt() {
  return <path d="M34 42 L26 54 L32 54 L29 62 L40 47 L33 47 Z" fill="#ffd25a" />;
}

function FogLines() {
  return (
    <g stroke="#a7b3bf" strokeWidth="4" strokeLinecap="round">
      <line x1="12" y1="24" x2="52" y2="24" />
      <line x1="8" y1="34" x2="56" y2="34" />
      <line x1="14" y1="44" x2="50" y2="44" />
    </g>
  );
}
