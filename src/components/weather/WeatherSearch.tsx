import { useState, useRef, useEffect } from "react";
import { Search, MapPin, Loader2, X } from "lucide-react";
import { fetchCurrentWeather, fetchWeatherByCoords, WeatherstackResponse } from "@/lib/weather";

interface WeatherSearchProps {
  onWeatherData: (weather: WeatherstackResponse) => void;
  isLoading: boolean;
  setIsLoading: (v: boolean) => void;
  setError: (e: string | null) => void;
}

export const WeatherSearch = ({ onWeatherData, isLoading, setIsLoading, setError }: WeatherSearchProps) => {
  const [query, setQuery] = useState("");
  const [locating, setLocating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const loadWeather = async (searchQuery: string, displayName?: string) => {
    setIsLoading(true);
    setError(null);
    if (displayName) setQuery(displayName);
    try {
      const weather = await fetchCurrentWeather(searchQuery);
      onWeatherData(weather);
      if (!displayName) setQuery(`${weather.location.name}, ${weather.location.country}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load weather data");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim().length < 2) return;
    loadWeather(query.trim());
  };

  const handleGeolocate = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude: lat, longitude: lon } = pos.coords;
          setIsLoading(true);
          setError(null);
          const weather = await fetchWeatherByCoords(lat, lon);
          onWeatherData(weather);
          setQuery(`${weather.location.name}, ${weather.location.country}`);
        } catch (e) {
          setError(e instanceof Error ? e.message : "Could not fetch weather");
        } finally {
          setLocating(false);
          setIsLoading(false);
        }
      },
      () => {
        setError("Could not get your location");
        setLocating(false);
      }
    );
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a city..."
            className="w-full pl-12 pr-12 py-4 rounded-xl glass-card text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 focus:shadow-glow transition-all duration-300 text-base"
          />
          {query && (
            <button
  type="button"
  onClick={() => setQuery("")}
  aria-label="Clear search"
  className="absolute right-4 top-1/2 ..."
>
  <X className="w-4 h-4" />
</button>


          )}
        </div>
        <button
          type="submit"
          disabled={isLoading || query.trim().length < 2}
          className="flex-shrink-0 px-5 py-4 glass-card rounded-xl text-primary hover:border-primary/50 hover:shadow-glow transition-all duration-300 disabled:opacity-50 font-medium text-sm"
        >
          Search
        </button>
        <button
          type="button"
          onClick={handleGeolocate}
          disabled={locating || isLoading}
          title="Use my location"
          className="flex-shrink-0 p-4 glass-card rounded-xl text-primary hover:border-primary/50 hover:shadow-glow transition-all duration-300 disabled:opacity-50"
        >
          {locating ? <Loader2 className="w-5 h-5 animate-spin" /> : <MapPin className="w-5 h-5" />}
        </button>
      </form>

      {isLoading && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-card px-4 py-3 flex items-center gap-3 animate-scale-in z-50">
          <Loader2 className="w-4 h-4 text-primary animate-spin" />
          <span className="text-muted-foreground text-sm">Fetching weather data...</span>
        </div>
      )}
    </div>
  );
};
