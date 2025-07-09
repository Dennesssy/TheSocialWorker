interface FlowingConnectionProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  className?: string;
}

export function FlowingConnection({ startX, startY, endX, endY, className }: FlowingConnectionProps) {
  const midX = startX + (endX - startX) / 2;
  const pathD = `M ${startX} ${startY} Q ${midX} ${startY - 20} ${endX} ${endY}`;
  
  return (
    <svg 
      className={`absolute overflow-visible pointer-events-none ${className}`}
      style={{ 
        left: Math.min(startX, endX) - 50,
        top: Math.min(startY, endY) - 50,
        width: Math.abs(endX - startX) + 100,
        height: Math.abs(endY - startY) + 100
      }}
    >
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="7"
          refX="9"
          refY="3.5"
          orient="auto"
        >
          <polygon
            points="0 0, 10 3.5, 0 7"
            fill="#14b8a6"
          />
        </marker>
      </defs>
      <path
        d={pathD}
        stroke="#14b8a6"
        strokeWidth="2"
        fill="none"
        strokeDasharray="8 4"
        className="flowing-line opacity-75"
        markerEnd="url(#arrowhead)"
      />
      <circle 
        r="3" 
        fill="#14b8a6" 
        className="animate-pulse"
      >
        <animateMotion
          dur="3s"
          repeatCount="indefinite"
          path={pathD}
        />
      </circle>
    </svg>
  );
}
