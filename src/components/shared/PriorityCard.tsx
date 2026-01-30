import { cn } from "../../lib/utils";
import { StatusBadge } from "./StatusBadge";

interface PriorityCardProps {
  status: "amber" | "red" | "blue" | "green";
  title: string;
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function PriorityCard({
  status,
  title,
  label,
  icon,
  onClick,
  className,
}: PriorityCardProps) {
  return (
    <div
      className={cn(
        "priority-card",
        {
          "priority-card-amber": status === "amber",
          "priority-card-red": status === "red",
          "priority-card-blue": status === "blue",
          "priority-card-green": status === "green",
        },
        className
      )}
      onClick={onClick}
    >
      {icon && (
        <div
          className={cn("w-10 h-10 rounded-lg flex items-center justify-center", {
            "bg-amber-500/20": status === "amber",
            "bg-red-500/20": status === "red",
            "bg-blue-500/20": status === "blue",
            "bg-green-500/20": status === "green",
          })}
        >
          {icon}
        </div>
      )}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="font-medium text-white">{title}</span>
          <StatusBadge status={status}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </StatusBadge>
        </div>
        <p className="text-sm text-slate-400">{label}</p>
      </div>
    </div>
  );
}
