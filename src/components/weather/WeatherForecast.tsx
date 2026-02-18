import { WeatherstackResponse, formatTemp } from "@/lib/weather";
import { Droplets, Wind, Thermometer, Cloud } from "lucide-react";

interface Props {
  weather: WeatherstackResponse;
  unit: "C" | "F";
}

// Since Weatherstack free plan doesn't include forecast,
// we display enriched current conditions in a visually appealing layout.
export const WeatherForecast = ({ weather, unit }: Props) => {
  const c = weather.current;
  const loc = weather.location;

  const stats = [
    { label: "Temperature", value: formatTemp(c.temperature, unit), icon: Thermometer, color: "text-orange-400", bg: "bg-orange-400/10" },
    { label: "Feels Like", value: formatTemp(c.feelslike, unit), icon: Thermometer, color: "text-red-400", bg: "bg-red-400/10" },
    { label: "Humidity", value: `${c.humidity}%`, icon: Droplets, color: "text-blue-400", bg: "bg-blue-400/10" },
    { label: "Wind Speed", value: `${c.wind_speed} km/h`, icon: Wind, color: "text-cyan-400", bg: "bg-cyan-400/10" },
    { label: "Cloud Cover", value: `${c.cloudcover}%`, icon: Cloud, color: "text-slate-400", bg: "bg-slate-400/10" },
    { label: "Precipitation", value: `${c.precip} mm`, icon: Droplets, color: "text-indigo-400", bg: "bg-indigo-400/10" },
  ];

  return (
    <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
      {/* Observation info */}
      <div className="glass-card p-5">
        <h3 className="font-display font-semibold text-foreground mb-1 flex items-center gap-2">
          <span className="w-1.5 h-5 rounded-full bg-primary inline-block" />
          Current Conditions
        </h3>
        <p className="text-muted-foreground text-xs mb-4">
          Observed at {c.observation_time} UTC · {loc.name}, {loc.country}
        </p>

        {/* Weather icon + description */}
        <div className="flex items-center gap-4 mb-5">
          {c.weather_icons[0] && (
            <img src={c.weather_icons[0]} alt={c.weather_descriptions[0]} className="w-16 h-16" />
          )}
          <div>
            <p className="text-foreground font-semibold text-lg">{c.weather_descriptions[0]}</p>
            <p className="text-muted-foreground text-sm">UV Index: {c.uv_index} · Visibility: {c.visibility} km</p>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {stats.map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className={`rounded-xl p-3 ${bg} flex items-center gap-3`}>
              <Icon className={`w-5 h-5 ${color} flex-shrink-0`} />
              <div>
                <p className="text-foreground font-semibold text-sm">{value}</p>
                <p className="text-muted-foreground text-xs">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upgrade notice */}
      <div className="glass-card p-4 border-amber-500/20 bg-amber-500/5 flex items-start gap-3">
        <span className="text-xl flex-shrink-0">📅</span>
        <div>
          <p className="text-foreground font-semibold text-sm">Multi-day Forecast</p>
          <p className="text-muted-foreground text-xs mt-0.5">
            Weather forecasts require a Weatherstack Standard plan or higher. Upgrade at weatherstack.com to unlock 7-day and 14-day forecasts.
          </p>
        </div>
      </div>
    </div>
  );
};
