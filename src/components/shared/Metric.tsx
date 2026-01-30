import { cn } from "../../lib/utils";

interface MetricProps {
  value: string | number;
  label: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  size?: "sm" | "md" | "lg";
  color?: "default" | "amber" | "red" | "blue" | "green";
  className?: string;
}

export function Metric({
  value,
  label,
  trend,
  trendValue,
  size = "md",
  color = "default",
  className,
}: MetricProps) {
  const sizeClasses = {
    sm: "text-xl",
    md: "text-3xl",
    lg: "text-5xl",
  };

  const colorClasses = {
    default: "text-white",
    amber: "text-amber-400",
    red: "text-red-400",
    blue: "text-blue-400",
    green: "text-green-400",
  };

  return (
    <div className={cn("flex flex-col", className)}>
      <div className="flex items-baseline gap-2">
        <span className={cn("font-bold", sizeClasses[size], colorClasses[color])}>
          {value}
        </span>
        {trend && trendValue && (
          <span
            className={cn("text-sm font-medium", {
              "text-green-400": trend === "up",
              "text-red-400": trend === "down",
              "text-slate-400": trend === "neutral",
            })}
          >
            {trend === "up" ? "+" : trend === "down" ? "" : ""}
            {trendValue}
          </span>
        )}
      </div>
      <span className="text-sm text-slate-400 mt-1">{label}</span>
    </div>
  );
}
