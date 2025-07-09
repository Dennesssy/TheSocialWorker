import { cn } from "@/lib/utils";

interface PolygonCardProps {
  children: React.ReactNode;
  className?: string;
  shimmer?: boolean;
  onClick?: () => void;
}

export function PolygonCard({ children, className, shimmer = false, onClick }: PolygonCardProps) {
  return (
    <div 
      className={cn(
        "polygon-card relative transition-all duration-300",
        shimmer && "shimmer-effect hover:scale-105",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      <div className="relative z-10 p-6">
        {children}
      </div>
    </div>
  );
}

interface HexagonIconProps {
  children: React.ReactNode;
  className?: string;
  color?: "purple" | "green" | "blue" | "teal" | "emerald";
}

export function HexagonIcon({ children, className, color = "teal" }: HexagonIconProps) {
  const colorClasses = {
    purple: "bg-purple-600",
    green: "bg-green-600", 
    blue: "bg-blue-600",
    teal: "bg-teal-metal",
    emerald: "bg-emerald-600"
  };

  return (
    <div className={cn("hexagon flex items-center justify-center", colorClasses[color], className)}>
      {children}
    </div>
  );
}
