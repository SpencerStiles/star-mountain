"use client";

interface CoffeeBeanProps {
  size?: number;
  opacity?: number;
  x: number;
  y: number;
  animationDuration: number;
  animationType: "float" | "drift";
  delay: number;
  rotation?: number;
}

export default function CoffeeBean({
  size = 20,
  opacity = 0.6,
  x,
  y,
  animationDuration,
  animationType,
  delay,
  rotation = 0,
}: CoffeeBeanProps) {
  return (
    <div
      className="absolute pointer-events-none select-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        opacity,
        "--duration": `${animationDuration}s`,
        animation: `${animationType} ${animationDuration}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      } as React.CSSProperties}
    >
      <svg
        width={size}
        height={size * 1.5}
        viewBox="0 0 40 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {/* Bean body */}
        <ellipse
          cx="20"
          cy="30"
          rx="16"
          ry="24"
          fill="#d4a574"
          fillOpacity="0.9"
        />
        {/* Bean center crease */}
        <path
          d="M20 8 Q26 20 26 30 Q26 40 20 52"
          stroke="#8b5e3c"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
        {/* Highlight */}
        <ellipse
          cx="14"
          cy="20"
          rx="4"
          ry="7"
          fill="white"
          fillOpacity="0.12"
          transform="rotate(-15, 14, 20)"
        />
      </svg>
    </div>
  );
}
