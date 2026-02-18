import { useState, useCallback } from "react";
import type {
  CurrentWeatherData,
  ForecastData,
  AirQualityData,
} from "@/types/weather";
import {
  fetchCurrentWeather,
  fetchCurrentByCoords,
  fetchForecast,
  fetchForecastByCoords,
  fetchAirQuality,
} from "@/lib/api";

export interface WeatherState {
  current: CurrentWeatherData | null;
  forecast: ForecastData | null;
  airQuality: AirQualityData | null;
  loading: boolean;
  error: string | null;
}

export interface UseWeatherReturn extends WeatherState {
  searchByCity: (city: string) => Promise<void>;
  searchByCoords: (lat: number, lon: number) => Promise<void>;
  clearError: () => void;
}

export function useWeather(): UseWeatherReturn {
  const [state, setState] = useState<WeatherState>({
    current: null,
    forecast: null,
    airQuality: null,
    loading: false,
    error: null,
  });

  const setLoading = () =>
    setState((s) => ({ ...s, loading: true, error: null }));

  const setError = (error: string) =>
    setState((s) => ({ ...s, loading: false, error }));

  const setData = (
    current: CurrentWeatherData,
    forecast: ForecastData,
    airQuality: AirQualityData
  ) =>
    setState({ current, forecast, airQuality, loading: false, error: null });

  const searchByCity = useCallback(async (city: string) => {
    setLoading();
    try {
      const [current, forecast] = await Promise.all([
        fetchCurrentWeather(city),
        fetchForecast(city),
      ]);
      const airQuality = await fetchAirQuality(
        current.coord.lat,
        current.coord.lon
      );
      setData(current, forecast, airQuality);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch weather data");
    }
  }, []);

  const searchByCoords = useCallback(async (lat: number, lon: number) => {
    setLoading();
    try {
      const [current, forecast] = await Promise.all([
        fetchCurrentByCoords(lat, lon),
        fetchForecastByCoords(lat, lon),
      ]);
      const airQuality = await fetchAirQuality(lat, lon);
      setData(current, forecast, airQuality);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch weather data");
    }
  }, []);

  const clearError = useCallback(() => {
    setState((s) => ({ ...s, error: null }));
  }, []);

  return { ...state, searchByCity, searchByCoords, clearError };
}
