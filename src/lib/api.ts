import type {
  CurrentWeatherData,
  ForecastData,
  AirQualityData,
  HistoricalData,
  GeoSuggestion,
} from "@/types/weather";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY as string;
const BASE = "https://api.openweathermap.org/data/2.5";
const GEO = "https://api.openweathermap.org/geo/1.0";

async function apiFetch<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { message?: string }).message ?? `Request failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

// ─── Current Weather ──────────────────────────────────────────────────────

export const fetchCurrentWeather = (city: string): Promise<CurrentWeatherData> =>
  apiFetch(`${BASE}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);

export const fetchCurrentByCoords = (lat: number, lon: number): Promise<CurrentWeatherData> =>
  apiFetch(`${BASE}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);

// ─── Forecast ─────────────────────────────────────────────────────────────

export const fetchForecast = (city: string): Promise<ForecastData> =>
  apiFetch(`${BASE}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);

export const fetchForecastByCoords = (lat: number, lon: number): Promise<ForecastData> =>
  apiFetch(`${BASE}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);

// ─── Air Quality ─────────────────────────────────────────────────────────

export const fetchAirQuality = (lat: number, lon: number): Promise<AirQualityData> =>
  apiFetch(`${BASE}/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`);

// ─── Historical (OneCall 3.0) ────────────────────────────────────────────

export const fetchHistoricalWeather = (
  lat: number,
  lon: number,
  daysBack: number
): Promise<HistoricalData> => {
  const dt = Math.floor(Date.now() / 1000) - daysBack * 86400;
  return apiFetch(
    `${BASE}/onecall/timemachine?lat=${lat}&lon=${lon}&dt=${dt}&appid=${API_KEY}&units=metric`
  );
};

// ─── Geo Autocomplete ────────────────────────────────────────────────────

export const fetchGeoSuggestions = async (query: string): Promise<GeoSuggestion[]> => {
  try {
    return await apiFetch<GeoSuggestion[]>(
      `${GEO}/direct?q=${encodeURIComponent(query)}&limit=5&appid=${API_KEY}`
    );
  } catch {
    return [];
  }
};
