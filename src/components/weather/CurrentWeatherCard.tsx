import { WeatherstackResponse, formatTemp, getWeatherGradient } from "@/lib/weather";
import { Thermometer, Droplets, Wind, Eye, Gauge } from "lucide-react";

interface Props {
  weather: WeatherstackResponse;
  unit: "C" | "F";
}

export const CurrentWeatherCard = ({ weather, unit }: Props) => {
  const { current, location } = weather;
  const gradient = getWeatherGradient(current.weather_code);

  return (
    <div className="glass-card overflow-hidden animate-fade-in-up">
      <div className={`bg-gradient-to-br ${gradient} p-8 relative`}>
        {/* Decorative orb */}
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2 blur-3xl" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-white/70 text-sm font-medium uppercase tracking-widest">Current Weather</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-white mb-1">
              {location.name}, {location.country}
            </h2>
            <p className="text-white/60 text-sm mb-6">
              {location.region && `${location.region} · `}{location.localtime}
            </p>
            <div className="flex items-end gap-4">
              <span className="temp-display text-8xl font-light text-white leading-none">
                {formatTemp(current.temperature, unit).replace("°C", "").replace("°F", "")}
              </span>
              <div className="pb-3">
                <span className="text-white/70 text-4xl font-light">{unit === "C" ? "°C" : "°F"}</span>
                <p className="text-white/60 text-sm mt-1 capitalize">{current.weather_descriptions[0]}</p>
                <p className="text-white/50 text-xs">
                  Feels like {formatTemp(current.feelslike, unit)}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end">
            {current.weather_icons[0] && (
              <img
                src={current.weather_icons[0]}
                alt={current.weather_descriptions[0]}
                className="w-28 h-28 animate-float drop-shadow-2xl"
              />
            )}
            <p className="text-white/70 text-sm font-medium capitalize mt-2">
              UV Index: {current.uv_index}
            </p>
          </div>
        </div>

        {/* Sunrise / Sunset */}
        <div className="relative z-10 flex gap-6 mt-4">
          <span className="text-white/60 text-sm">🌅 {current.astro.sunrise}</span>
          <span className="text-white/60 text-sm">🌇 {current.astro.sunset}</span>
          <span className="text-white/60 text-sm">🌙 {current.astro.moon_phase}</span>
        </div>
      </div>

      {/* Details row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-border/30">
        {[
          { icon: Droplets, label: "Humidity", value: `${current.humidity}%`, color: "text-blue-400" },
          { icon: Wind, label: "Wind", value: `${current.wind_speed} km/h ${current.wind_dir}`, color: "text-cyan-400" },
          { icon: Eye, label: "Visibility", value: `${current.visibility} km`, color: "text-purple-400" },
          { icon: Gauge, label: "Pressure", value: `${current.pressure} hPa`, color: "text-amber-400" },
        ].map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="flex flex-col items-center justify-center py-5 px-4 hover:bg-secondary/30 transition-colors">
            <Icon className={`w-5 h-5 ${color} mb-2`} />
            <span className="text-foreground font-semibold text-sm">{value}</span>
            <span className="text-muted-foreground text-xs mt-0.5">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
