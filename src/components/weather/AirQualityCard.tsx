import { WeatherstackResponse, getAQILabel, getAQIColor } from "@/lib/weather";
import { Leaf } from "lucide-react";

interface Props {
  weather: WeatherstackResponse;
}

const PollutantBar = ({ label, value, max, unit }: { label: string; value: number; max: number; unit: string }) => {
  const pct = Math.min((value / max) * 100, 100);
  const color = pct < 33 ? "bg-green-400" : pct < 66 ? "bg-yellow-400" : "bg-red-400";
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-muted-foreground font-medium">{label}</span>
        <span className="text-foreground">{value.toFixed(1)} {unit}</span>
      </div>
      <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-700 ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
};

export const AirQualityCard = ({ weather }: Props) => {
  const aq = weather.current.air_quality;

  if (!aq) return null;

  const aqi = parseInt(aq["us-epa-index"]) || 1;
  const aqiLabel = getAQILabel(aqi);
  const aqiColor = getAQIColor(aqi);
  const aqiPct = (aqi / 6) * 100;

  return (
    <div className="glass-card p-5 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
      <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
        <Leaf className="w-4 h-4 text-green-400" />
        Air Quality Index
      </h3>

      <div className="flex items-center gap-6 mb-5">
        <div className="relative w-20 h-20 flex-shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="hsl(var(--secondary))" strokeWidth="3" />
            <circle
              cx="18" cy="18" r="15.9" fill="none"
              stroke={aqi <= 2 ? "#4ade80" : aqi <= 3 ? "#facc15" : aqi <= 4 ? "#f97316" : "#ef4444"}
              strokeWidth="3"
              strokeDasharray={`${aqiPct} 100`}
              strokeLinecap="round"
              style={{ transition: "stroke-dasharray 0.8s ease" }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-xl font-bold font-display ${aqiColor}`}>{aqi}</span>
          </div>
        </div>
        <div>
          <p className={`font-display font-bold text-xl ${aqiColor}`}>{aqiLabel}</p>
          <p className="text-muted-foreground text-sm mt-1">US EPA Air Quality Index</p>
          <p className="text-muted-foreground text-xs mt-0.5">Scale: 1 (Good) – 6 (Hazardous)</p>
        </div>
      </div>

      <div className="space-y-3">
        <PollutantBar label="PM2.5 (Fine particles)" value={parseFloat(aq.pm2_5)} max={75} unit="μg/m³" />
        <PollutantBar label="PM10 (Coarse particles)" value={parseFloat(aq.pm10)} max={150} unit="μg/m³" />
        <PollutantBar label="NO₂ (Nitrogen dioxide)" value={parseFloat(aq.no2)} max={200} unit="μg/m³" />
        <PollutantBar label="O₃ (Ozone)" value={parseFloat(aq.o3)} max={180} unit="μg/m³" />
        <PollutantBar label="CO (Carbon monoxide)" value={parseFloat(aq.co)} max={15400} unit="μg/m³" />
        <PollutantBar label="SO₂ (Sulfur dioxide)" value={parseFloat(aq.so2)} max={350} unit="μg/m³" />
      </div>
    </div>
  );
};
