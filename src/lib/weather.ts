const API_KEY = "095c279dde746eb9b3cdac3654e4e836";
const BASE_URL = "http://api.weatherstack.com";

// ─── Weatherstack Response Types ───────────────────────────────────────────

export interface WeatherstackLocation {
  name: string;
  country: string;
  region: string;
  lat: string;
  lon: string;
  timezone_id: string;
  localtime: string;
  localtime_epoch: number;
  utc_offset: string;
}

export interface WeatherstackCurrent {
  observation_time: string;
  temperature: number;
  weather_code: number;
  weather_icons: string[];
  weather_descriptions: string[];
  astro: {
    sunrise: string;
    sunset: string;
    moonrise: string;
    moonset: string;
    moon_phase: string;
    moon_illumination: number;
  };
  air_quality: {
    co: string;
    no2: string;
    o3: string;
    so2: string;
    pm2_5: string;
    pm10: string;
    "us-epa-index": string;
    "gb-defra-index": string;
  };
  wind_speed: number;
  wind_degree: number;
  wind_dir: string;
  pressure: number;
  precip: number;
  humidity: number;
  cloudcover: number;
  feelslike: number;
  uv_index: number;
  visibility: number;
}

export interface WeatherstackResponse {
  request: { type: string; query: string; language: string; unit: string };
  location: WeatherstackLocation;
  current: WeatherstackCurrent;
}

// ─── Fetch Functions ────────────────────────────────────────────────────────

export const fetchCurrentWeather = async (query: string): Promise<WeatherstackResponse> => {
  const res = await fetch(
    `${BASE_URL}/current?access_key=${API_KEY}&query=${encodeURIComponent(query)}&units=m&air_quality=true`
  );
  const data = await res.json();
  if (data.success === false) {
    throw new Error(data.error?.info || "City not found");
  }
  if (!data.current) throw new Error("City not found");
  return data;
};

export const fetchWeatherByCoords = async (lat: number, lon: number): Promise<WeatherstackResponse> => {
  return fetchCurrentWeather(`${lat},${lon}`);
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

export const formatTemp = (temp: number, unit: "C" | "F" = "C") => {
  if (unit === "F") return `${Math.round(temp * 9 / 5 + 32)}°F`;
  return `${Math.round(temp)}°C`;
};

export const getWindDirection = (dir: string) => dir;

export const getAQILabel = (aqi: number) => {
  const labels: Record<number, string> = { 1: "Good", 2: "Moderate", 3: "Unhealthy for Sensitive", 4: "Unhealthy", 5: "Very Unhealthy", 6: "Hazardous" };
  return labels[aqi] || "Unknown";
};

export const getAQIColor = (aqi: number) => {
  const colors: Record<number, string> = {
    1: "text-green-400", 2: "text-yellow-400", 3: "text-orange-400",
    4: "text-red-400", 5: "text-purple-400", 6: "text-red-600",
  };
  return colors[aqi] || "text-foreground";
};

export const getWeatherGradient = (code: number) => {
  if (code === 113) return "from-sky-500 to-blue-700"; // Sunny / Clear
  if ([116, 119, 122].includes(code)) return "from-slate-500 to-slate-700"; // Cloudy
  if ([143, 248, 260].includes(code)) return "from-amber-700 to-amber-900"; // Fog
  if ([176, 185, 263, 266, 281, 284, 293, 296, 299, 302, 305, 308, 353, 356, 359].includes(code))
    return "from-blue-700 to-indigo-900"; // Rain
  if ([200, 386, 389, 392, 395].includes(code)) return "from-slate-700 to-slate-900"; // Thunder
  if ([179, 182, 227, 230, 323, 326, 329, 332, 335, 338, 350, 362, 365, 368, 371, 374, 377].includes(code))
    return "from-slate-300 to-blue-300"; // Snow
  return "from-slate-600 to-slate-800";
};
