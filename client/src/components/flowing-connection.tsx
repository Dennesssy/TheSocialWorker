import { motion } from "framer-motion";

interface FlowingConnectionProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  className?: string;
  active?: boolean;
}

export function FlowingConnection({ startX, startY, endX, endY, className, active = true }: FlowingConnectionProps) {
  const midX = startX + (endX - startX) / 2;
  const pathD = `M ${startX} ${startY} Q ${midX} ${startY - 20} ${endX} ${endY}`;
  
  return (
    <motion.svg 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`absolute overflow-visible pointer-events-none ${className}`}
      style={{ 
        left: Math.min(startX, endX) - 50,
        top: Math.min(startY, endY) - 50,
        width: Math.abs(endX - startX) + 100,
        height: Math.abs(endY - startY) + 100
      }}
    >
      <defs>
        <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#3B82F6" stopOpacity="1" />
          <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.8" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <marker
          id="chromeArrowhead"
          markerWidth="12"
          markerHeight="8"
          refX="11"
          refY="4"
          orient="auto"
        >
          <polygon
            points="0 0, 12 4, 0 8"
            fill="url(#connectionGradient)"
            filter="url(#glow)"
          />
        </marker>
      </defs>
      
      {/* Background path for glow effect */}
      <path
        d={pathD}
        stroke="url(#connectionGradient)"
        strokeWidth="4"
        fill="none"
        opacity="0.3"
        filter="url(#glow)"
      />
      
      {/* Main connection path */}
      <motion.path
        d={pathD}
        stroke="url(#connectionGradient)"
        strokeWidth="2"
        fill="none"
        strokeDasharray="10 5"
        className={active ? "flowing-line" : ""}
        markerEnd="url(#chromeArrowhead)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
      
      {/* Animated pulse dot */}
      {active && (
        <motion.circle 
          r="4" 
          fill="#60A5FA"
          filter="url(#glow)"
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <animateMotion
            dur="4s"
            repeatCount="indefinite"
            path={pathD}
          />
        </motion.circle>
      )}
    </motion.svg>
  );
}
