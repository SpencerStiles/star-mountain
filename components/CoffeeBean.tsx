"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import type { MotionValue } from "framer-motion";

interface CoffeeBeanProps {
  size?: number;
  opacity?: number;
  x: number;
  y: number;
  animationDuration: number;
  animationType: "float" | "drift";
  delay: number;
  rotation?: number;
  depth?: number;
  springStiffness?: number;
  cursorX: MotionValue<number>;
  cursorY: MotionValue<number>;
  containerWidth: number;
  containerHeight: number;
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
  depth = 0.5,
  springStiffness = 100,
  cursorX,
  cursorY,
  containerWidth,
  containerHeight,
}: CoffeeBeanProps) {
  const shouldReduceMotion = useReducedMotion();

  // Ref holds latest derived values so the event callback is never stale
  const stateRef = useRef({ beanX: 0, beanY: 0, cw: 0, ch: 0, depth });
  stateRef.current = {
    beanX: (x / 100) * containerWidth,
    beanY: (y / 100) * containerHeight,
    cw: containerWidth,
    ch: containerHeight,
    depth,
  };

  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const springX = useSpring(targetX, { stiffness: springStiffness, damping: 22, mass: 0.5 });
  const springY = useSpring(targetY, { stiffness: springStiffness, damping: 22, mass: 0.5 });

  const computeOffset = () => {
    if (shouldReduceMotion) return;
    const { beanX, beanY, cw, ch, depth: d } = stateRef.current;
    if (cw === 0) return;

    const cx = cursorX.get();
    const cy = cursorY.get();

    // Parallax: beans at higher depth move further with cursor
    const px = ((cx / cw) - 0.5) * d * 60;
    const py = ((cy / ch) - 0.5) * d * 30;

    // Repulsion: cursor within 150px pushes this bean away
    const dx = cx - beanX;
    const dy = cy - beanY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    let rx = 0, ry = 0;
    if (dist < 150 && dist > 0) {
      const strength = Math.pow((150 - dist) / 150, 2) * 40;
      rx = (-dx / dist) * strength;
      ry = (-dy / dist) * strength;
    }

    targetX.set(px + rx);
    targetY.set(py + ry);
  };

  useMotionValueEvent(cursorX, "change", computeOffset);
  useMotionValueEvent(cursorY, "change", computeOffset);

  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{ left: `${x}%`, top: `${y}%`, opacity, x: springX, y: springY }}
    >
      <div
        style={{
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
          <ellipse cx="20" cy="30" rx="16" ry="24" fill="#d4a574" fillOpacity="0.9" />
          <path
            d="M20 8 Q26 20 26 30 Q26 40 20 52"
            stroke="#8b5e3c"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />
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
    </motion.div>
  );
}
