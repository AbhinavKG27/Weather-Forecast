import { WeatherstackResponse, formatTemp } from "@/lib/weather";
import { Wind, Droplets, Gauge, Thermometer, Cloud, Eye } from "lucide-react";

interface Props {
  weather: WeatherstackResponse;
  unit: "C" | "F";
}

const DetailTile = ({
  icon: Icon,
  label,
  value,
  sub,
  iconClass,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
  iconClass: string;
}) => (
  <div className="glass-card p-5 flex flex-col gap-3 hover:border-primary/20 transition-all duration-300 group">
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground text-xs font-medium uppercase tracking-wider">{label}</span>
      <Icon className={`w-4 h-4 ${iconClass} group-hover:scale-110 transition-transform`} />
    </div>
    <p className="font-display font-bold text-2xl text-foreground">{value}</p>
    {sub && <p className="text-muted-foreground text-xs">{sub}</p>}
  </div>
);

const WindCompass = ({ deg, speed, dir }: { deg: number; speed: number; dir: string }) => (
  <div className="glass-card p-5 flex flex-col gap-3">
    <span className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Wind Direction</span>
    <div className="flex items-center gap-4">
      <div className="relative w-16 h-16 flex-shrink-0">
        <div className="w-full h-full rounded-full border-2 border-border flex items-center justify-center bg-secondary/30">
          <div
            className="w-1 h-7 bg-primary rounded-full origin-bottom"
            style={{ transform: `rotate(${deg}deg)`, transformOrigin: "bottom center", marginBottom: "-4px" }}
          />
        </div>
        {["N", "E", "S", "W"].map((d, i) => (
          <span
            key={d}
            className="absolute text-xs font-bold text-muted-foreground"
            style={{
              top: i === 0 ? "-2px" : i === 2 ? "auto" : "50%",
              bottom: i === 2 ? "-2px" : "auto",
              left: i === 3 ? "-4px" : i === 1 ? "auto" : "50%",
              right: i === 1 ? "-4px" : "auto",
              transform: (i === 0 || i === 2) ? "translateX(-50%)" : "translateY(-50%)",
            }}
          >
            {d}
          </span>
        ))}
      </div>
      <div>
        <p className="font-display font-bold text-2xl text-foreground">{dir}</p>
        <p className="text-muted-foreground text-xs">{deg}° · {speed} km/h</p>
      </div>
    </div>
  </div>
);

export const WeatherDetails = ({ weather, unit }: Props) => {
  const c = weather.current;
  return (
    <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
      <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
        <span className="w-1.5 h-5 rounded-full inline-block" style={{ background: "hsl(var(--primary))" }} />
        Weather Details
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <DetailTile
          icon={Thermometer}
          label="Feels Like"
          value={formatTemp(c.feelslike, unit)}
          sub={c.feelslike > c.temperature ? "Warmer than actual" : "Cooler than actual"}
          iconClass="text-orange-400"
        />
        <DetailTile
          icon={Droplets}
          label="Humidity"
          value={`${c.humidity}%`}
          sub={c.humidity > 70 ? "High humidity" : c.humidity < 30 ? "Low humidity" : "Comfortable"}
          iconClass="text-blue-400"
        />
        <DetailTile
          icon={Eye}
          label="Visibility"
          value={`${c.visibility} km`}
          sub={c.visibility > 8 ? "Clear visibility" : c.visibility > 4 ? "Moderate" : "Poor visibility"}
          iconClass="text-purple-400"
        />
        <DetailTile
          icon={Gauge}
          label="Pressure"
          value={`${c.pressure} hPa`}
          sub={c.pressure > 1013 ? "High pressure" : "Low pressure"}
          iconClass="text-amber-400"
        />
        <DetailTile
          icon={Cloud}
          label="Cloud Cover"
          value={`${c.cloudcover}%`}
          sub={c.cloudcover < 20 ? "Clear skies" : c.cloudcover < 60 ? "Partly cloudy" : "Overcast"}
          iconClass="text-slate-400"
        />
        <DetailTile
          icon={Wind}
          label="Wind Speed"
          value={`${c.wind_speed} km/h`}
          sub={`${c.wind_dir} direction`}
          iconClass="text-cyan-400"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
        <WindCompass deg={c.wind_degree} speed={c.wind_speed} dir={c.wind_dir} />
        <div className="glass-card p-5 flex flex-col gap-3">
          <span className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Astronomy</span>
          <div className="space-y-2">
            {[
              { label: "Sunrise", value: c.astro.sunrise },
              { label: "Sunset", value: c.astro.sunset },
              { label: "Moonrise", value: c.astro.moonrise },
              { label: "Moonset", value: c.astro.moonset },
              { label: "Moon Phase", value: c.astro.moon_phase },
              { label: "Moon Illumination", value: `${c.astro.moon_illumination}%` },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{label}</span>
                <span className="text-foreground font-semibold">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
