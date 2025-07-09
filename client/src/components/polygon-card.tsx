import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface PolygonCardProps {
  children: React.ReactNode;
  className?: string;
  shimmer?: boolean;
  onClick?: () => void;
  animate?: boolean;
}

export function PolygonCard({ children, className, shimmer = false, onClick, animate = false }: PolygonCardProps) {
  const cardContent = (
    <div 
      className={cn(
        "polygon-card relative transition-all duration-300 hover:shadow-2xl",
        shimmer && "shimmer-effect",
        onClick && "cursor-pointer hover:scale-[1.01]",
        className
      )}
      onClick={onClick}
    >
      <div className="relative z-10 p-6">
        {children}
      </div>
    </div>
  );

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        whileHover={{ scale: 1.01 }}
        className="w-full"
      >
        {cardContent}
      </motion.div>
    );
  }

  return cardContent;
}

interface HexagonIconProps {
  children: React.ReactNode;
  className?: string;
  color?: "blue" | "cyan" | "purple" | "green" | "chrome";
  glow?: boolean;
}

export function HexagonIcon({ children, className, color = "blue", glow = false }: HexagonIconProps) {
  const colorClasses = {
    blue: "bg-gradient-to-br from-blue-500 to-blue-600",
    cyan: "bg-gradient-to-br from-cyan-500 to-cyan-600", 
    purple: "bg-gradient-to-br from-purple-500 to-purple-600",
    green: "bg-gradient-to-br from-green-500 to-green-600",
    chrome: ""
  };

  return (
    <div className={cn(
      "hexagon flex items-center justify-center relative",
      color !== "chrome" && colorClasses[color],
      glow && "animate-pulse-glow",
      className
    )}>
      {children}
      {glow && (
        <div className="absolute inset-0 hexagon bg-current opacity-20 blur-md animate-pulse" />
      )}
    </div>
  );
}

interface ChromeButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "accent";
}

export function ChromeButton({ children, className, onClick, disabled, variant = "primary" }: ChromeButtonProps) {
  const variantClasses = {
    primary: "text-gray-800",
    secondary: "text-gray-100",
    accent: "text-white bg-gradient-to-r from-blue-500 to-cyan-500"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "chrome-button polygon-clip px-6 py-3 font-medium transition-all duration-200",
        variantClasses[variant],
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
}
