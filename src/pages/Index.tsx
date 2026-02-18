import { useState } from "react";
import { WeatherstackResponse } from "@/lib/weather";
import { WeatherSearch } from "@/components/weather/WeatherSearch";
import { CurrentWeatherCard } from "@/components/weather/CurrentWeatherCard";
import { WeatherForecast } from "@/components/weather/WeatherForecast";
import { WeatherDetails } from "@/components/weather/WeatherDetails";
import { AirQualityCard } from "@/components/weather/AirQualityCard";
import { WeatherHistory } from "@/components/weather/WeatherHistory";
import { Cloud, Wind, Thermometer, BarChart2 } from "lucide-react";

type Tab = "overview" | "details" | "summary" | "air";

const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Overview", icon: Cloud },
  { id: "details", label: "Details", icon: Wind },
  { id: "summary", label: "Summary", icon: BarChart2 },
  { id: "air", label: "Air Quality", icon: Thermometer },
];

const LandingHero = () => (
  <div className="flex flex-col items-center text-center py-24 animate-fade-in-up">
    <div className="w-24 h-24 rounded-full glass-card flex items-center justify-center mb-6 animate-float">
      <span className="text-5xl">🌤️</span>
    </div>
    <h1 className="font-display font-bold text-5xl md:text-6xl text-foreground mb-4 leading-tight">
      Weather <span className="text-gradient-primary">Anywhere</span>
    </h1>
    <p className="text-muted-foreground text-xl max-w-md leading-relaxed mb-2">
      Real-time weather data, air quality, astronomy, and more.
    </p>
    <p className="text-muted-foreground text-sm">Search for any city or use your location to get started</p>

    <div className="mt-12 grid grid-cols-3 gap-8 text-center">
      {[
        { emoji: "🌡️", label: "Live Temps" },
        { emoji: "🌬️", label: "Wind & Rain" },
        { emoji: "🍃", label: "Air Quality" },
      ].map(({ emoji, label }) => (
        <div key={label} className="flex flex-col items-center gap-2">
          <span className="text-3xl">{emoji}</span>
          <span className="text-muted-foreground text-xs font-medium">{label}</span>
        </div>
      ))}
    </div>
  </div>
);

const Index = () => {
  const [weather, setWeather] = useState<WeatherstackResponse | null>(null);
  const [unit, setUnit] = useState<"C" | "F">("C");
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleWeatherData = (w: WeatherstackResponse) => {
    setWeather(w);
    setActiveTab("overview");
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--gradient-sky)" }}>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/30 backdrop-blur-xl" style={{ background: "hsl(var(--background) / 0.7)" }}>
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">⛅</span>
            <span className="font-display font-bold text-foreground text-xl">SkyWatch</span>
          </div>

          <div className="flex items-center gap-2">
            {(["C", "F"] as const).map((u) => (
              <button
                key={u}
                onClick={() => setUnit(u)}
                className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  unit === u
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                °{u}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pb-16">
        {/* Search */}
        <div className="py-6">
          <WeatherSearch
            onWeatherData={handleWeatherData}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
            setError={setError}
          />
        </div>

        {/* Error */}
        {error && !isLoading && (
          <div className="glass-card p-4 border-red-500/30 bg-red-500/10 text-red-400 text-sm mb-6 flex items-center gap-3 animate-scale-in">
            <span>⚠️</span>
            {error}
            <button onClick={() => setError(null)} className="ml-auto text-red-400/60 hover:text-red-400">✕</button>
          </div>
        )}

        {/* No data state */}
        {!weather && !isLoading && <LandingHero />}

        {/* Weather data */}
        {weather && !isLoading && (
          <div className="space-y-6">
            {/* Tab navigation */}
            <div className="flex gap-1 glass-card p-1 w-fit">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeTab === id
                      ? "bg-primary text-primary-foreground shadow-glow"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:block">{label}</span>
                </button>
              ))}
            </div>

            {/* Tab content */}
            {activeTab === "overview" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 space-y-5">
                  <CurrentWeatherCard weather={weather} unit={unit} />
                  <WeatherForecast weather={weather} unit={unit} />
                </div>
                <div className="space-y-5">
                  <AirQualityCard weather={weather} />
                </div>
              </div>
            )}

            {activeTab === "details" && (
              <WeatherDetails weather={weather} unit={unit} />
            )}

            {activeTab === "summary" && (
              <WeatherHistory weather={weather} unit={unit} />
            )}

            {activeTab === "air" && (
              <div className="max-w-lg">
                <AirQualityCard weather={weather} />
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/20 py-6 text-center text-muted-foreground text-xs">
        <p>Powered by Weatherstack API · SkyWatch Weather Platform</p>
      </footer>
    </div>
  );
};

export default Index;
