import { WeatherstackResponse, formatTemp } from "@/lib/weather";
import { Droplets, Wind, Thermometer, Cloud, Eye, Gauge } from "lucide-react";

interface Props {
  weather: WeatherstackResponse;
  unit: "C" | "F";
}

export const WeatherHistory = ({ weather, unit }: Props) => {
  const c = weather.current;
  const loc = weather.location;

  const metrics = [
    {
      icon: Thermometer,
      label: "Temperature",
      value: formatTemp(c.temperature, unit),
      sub: `Feels like ${formatTemp(c.feelslike, unit)}`,
      color: "text-orange-400",
    },
    {
      icon: Droplets,
      label: "Humidity",
      value: `${c.humidity}%`,
      sub: c.humidity > 70 ? "High humidity" : c.humidity < 30 ? "Low humidity" : "Comfortable",
      color: "text-blue-400",
    },
    {
      icon: Wind,
      label: "Wind",
      value: `${c.wind_speed} km/h`,
      sub: `Direction: ${c.wind_dir} (${c.wind_degree}°)`,
      color: "text-cyan-400",
    },
    {
      icon: Eye,
      label: "Visibility",
      value: `${c.visibility} km`,
      sub: c.visibility > 8 ? "Clear" : "Reduced visibility",
      color: "text-purple-400",
    },
    {
      icon: Cloud,
      label: "Cloud Cover",
      value: `${c.cloudcover}%`,
      sub: c.cloudcover < 20 ? "Clear skies" : c.cloudcover < 60 ? "Partly cloudy" : "Overcast",
      color: "text-slate-400",
    },
    {
      icon: Gauge,
      label: "Pressure",
      value: `${c.pressure} hPa`,
      sub: c.pressure > 1013 ? "High pressure" : "Low pressure",
      color: "text-amber-400",
    },
  ];

  return (
    <div className="glass-card p-5 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
      <h3 className="font-display font-semibold text-foreground mb-1 flex items-center gap-2">
        <span className="w-1.5 h-5 rounded-full bg-purple-400 inline-block" />
        Weather Summary
      </h3>
      <p className="text-muted-foreground text-xs mb-5">
        Live observation from {loc.name}, {loc.country} · {c.observation_time} UTC
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-5">
        {metrics.map(({ icon: Icon, label, value, sub, color }) => (
          <div key={label} className="bg-secondary/30 rounded-xl p-4">
            <Icon className={`w-4 h-4 ${color} mb-2`} />
            <p className="text-foreground font-semibold text-sm">{value}</p>
            <p className="text-muted-foreground text-xs mt-0.5">{label}</p>
            {sub && <p className="text-muted-foreground text-xs mt-1 italic">{sub}</p>}
          </div>
        ))}
      </div>

      {/* Astronomy */}
      <div className="border-t border-border/30 pt-4">
        <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider mb-3">Astronomy</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { emoji: "🌅", label: "Sunrise", value: c.astro.sunrise },
            { emoji: "🌇", label: "Sunset", value: c.astro.sunset },
            { emoji: "🌕", label: "Moon Phase", value: c.astro.moon_phase },
            { emoji: "💡", label: "Illumination", value: `${c.astro.moon_illumination}%` },
          ].map(({ emoji, label, value }) => (
            <div key={label} className="text-center">
              <span className="text-2xl">{emoji}</span>
              <p className="text-foreground font-semibold text-sm mt-1">{value}</p>
              <p className="text-muted-foreground text-xs">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 glass-card p-4 border-amber-500/20 bg-amber-500/5 flex items-start gap-3">
        <span className="text-xl flex-shrink-0">📜</span>
        <div>
          <p className="text-foreground font-semibold text-sm">Historical Weather</p>
          <p className="text-muted-foreground text-xs mt-0.5">
            Access to historical weather data requires a Weatherstack paid plan. Upgrade at weatherstack.com to unlock full history.
          </p>
        </div>
      </div>
    </div>
  );
};
