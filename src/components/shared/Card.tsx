import { cn } from "../../lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glow?: "amber" | "red" | "blue" | "green";
}

export function Card({ children, className, glow }: CardProps) {
  return (
    <div
      className={cn(
        "card",
        {
          "glow-amber": glow === "amber",
          "glow-red": glow === "red",
          "glow-blue": glow === "blue",
          "glow-green": glow === "green",
        },
        className
      )}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return <h3 className={cn("card-header", className)}>{children}</h3>;
}
