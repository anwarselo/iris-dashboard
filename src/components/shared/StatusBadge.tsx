import { cn } from "../../lib/utils";

interface StatusBadgeProps {
  status: "amber" | "red" | "blue" | "green";
  children: React.ReactNode;
  className?: string;
}

export function StatusBadge({ status, children, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "status-badge",
        {
          "status-amber": status === "amber",
          "status-red": status === "red",
          "status-blue": status === "blue",
          "status-green": status === "green",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
