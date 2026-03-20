"use client";

import { useRef, useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import CoffeeBean from "./CoffeeBean";

const EASE_OUT: [number, number, number, number] = [0, 0, 0.2, 1];

// depth: how much this bean moves with the cursor (0.2 = subtle, 1.2 = dramatic)
// stiffness: spring response speed (lower = floatier, higher = snappier)
const BEANS = [
  { id: 1,  x: 8,  y: 12, size: 28, opacity: 0.55, dur: 7.2,  delay: 0,   type: "float" as const, rot: 20,  depth: 0.9, stiffness: 90  },
  { id: 2,  x: 18, y: 65, size: 18, opacity: 0.35, dur: 9.5,  delay: 1.2, type: "drift" as const, rot: -35, depth: 0.4, stiffness: 50  },
  { id: 3,  x: 82, y: 18, size: 24, opacity: 0.5,  dur: 6.8,  delay: 0.5, type: "float" as const, rot: 45,  depth: 0.7, stiffness: 75  },
  { id: 4,  x: 75, y: 72, size: 20, opacity: 0.4,  dur: 8.1,  delay: 2.3, type: "drift" as const, rot: -15, depth: 0.5, stiffness: 60  },
  { id: 5,  x: 92, y: 45, size: 16, opacity: 0.3,  dur: 10.2, delay: 0.8, type: "float" as const, rot: 60,  depth: 0.3, stiffness: 45  },
  { id: 6,  x: 3,  y: 48, size: 22, opacity: 0.45, dur: 7.5,  delay: 3.1, type: "drift" as const, rot: -50, depth: 0.8, stiffness: 85  },
  { id: 7,  x: 55, y: 8,  size: 14, opacity: 0.3,  dur: 11.0, delay: 1.8, type: "float" as const, rot: 30,  depth: 0.3, stiffness: 40  },
  { id: 8,  x: 38, y: 82, size: 26, opacity: 0.5,  dur: 8.8,  delay: 0.3, type: "drift" as const, rot: -20, depth: 0.6, stiffness: 70  },
  { id: 9,  x: 65, y: 88, size: 18, opacity: 0.35, dur: 9.2,  delay: 2.7, type: "float" as const, rot: 75,  depth: 0.4, stiffness: 55  },
  { id: 10, x: 88, y: 85, size: 12, opacity: 0.25, dur: 12.5, delay: 1.5, type: "drift" as const, rot: -65, depth: 0.2, stiffness: 35  },
  { id: 11, x: 25, y: 25, size: 16, opacity: 0.3,  dur: 6.5,  delay: 4.0, type: "float" as const, rot: 15,  depth: 0.5, stiffness: 65  },
  { id: 12, x: 70, y: 35, size: 30, opacity: 0.6,  dur: 7.8,  delay: 0.6, type: "drift" as const, rot: -40, depth: 1.1, stiffness: 110 },
  { id: 13, x: 12, y: 85, size: 14, opacity: 0.28, dur: 10.8, delay: 2.0, type: "float" as const, rot: 55,  depth: 0.3, stiffness: 42  },
  { id: 14, x: 48, y: 78, size: 20, opacity: 0.4,  dur: 8.5,  delay: 3.5, type: "drift" as const, rot: -25, depth: 0.6, stiffness: 68  },
  { id: 15, x: 95, y: 12, size: 18, opacity: 0.32, dur: 9.8,  delay: 1.0, type: "float" as const, rot: 80,  depth: 0.4, stiffness: 52  },
  { id: 16, x: 42, y: 15, size: 22, opacity: 0.45, dur: 7.0,  delay: 4.8, type: "drift" as const, rot: -10, depth: 0.7, stiffness: 80  },
  { id: 17, x: 58, y: 55, size: 12, opacity: 0.22, dur: 13.0, delay: 2.5, type: "float" as const, rot: 40,  depth: 0.2, stiffness: 38  },
  { id: 18, x: 28, y: 50, size: 16, opacity: 0.3,  dur: 11.5, delay: 0.9, type: "drift" as const, rot: -55, depth: 0.5, stiffness: 62  },
];

// Character stagger variants for the main headline
const charContainerHero = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.03, delayChildren: 0.2 } },
};

const charContainerRoasters = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.62 } },
};

const charVariant = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

const fadeUp = (delay: number) => ({
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: EASE_OUT },
  },
});

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const [primaryHovered, setPrimaryHovered] = useState(false);

  // Scroll-driven bean fade + drift
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const beanOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const beanTranslateY = useTransform(scrollYProgress, [0, 0.7], [0, -55]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      cursorX.set(e.clientX - rect.left);
      cursorY.set(e.clientY - rect.top);
    };

    const observer = new ResizeObserver(([entry]) => {
      setContainerSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    });

    hero.addEventListener("mousemove", handleMouseMove);
    observer.observe(hero);

    // Init size and center cursor default
    const w = hero.offsetWidth;
    const h = hero.offsetHeight;
    setContainerSize({ width: w, height: h });
    cursorX.set(w / 2);
    cursorY.set(h / 2);

    return () => {
      hero.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
    };
  }, [cursorX, cursorY]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Deep espresso radial gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, #2d1f18 0%, #1a1210 35%, #0f0b09 70%, #0a0705 100%)",
        }}
      />

      {/* Vignette edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 120% 120% at 50% 50%, transparent 40%, rgba(5,3,2,0.7) 100%)",
        }}
      />

      {/* Cursor-reactive coffee bean constellation */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: beanOpacity, y: beanTranslateY }}
      >
        {BEANS.map((bean) => (
          <CoffeeBean
            key={bean.id}
            x={bean.x}
            y={bean.y}
            size={bean.size}
            opacity={bean.opacity}
            animationDuration={bean.dur}
            animationType={bean.type}
            delay={bean.delay}
            rotation={bean.rot}
            depth={bean.depth}
            springStiffness={bean.stiffness}
            cursorX={cursorX}
            cursorY={cursorY}
            containerWidth={containerSize.width}
            containerHeight={containerSize.height}
          />
        ))}
      </motion.div>

      {/* Center content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <motion.p
          className="text-accent-amber text-sm tracking-[0.35em] uppercase mb-6 font-body font-light"
          style={{ letterSpacing: "0.35em" }}
          initial="hidden"
          animate="visible"
          variants={fadeUp(0.1)}
        >
          Salt Lake City, Utah · Est. 1994
        </motion.p>

        {/* Main brand name — character stagger */}
        <motion.h1
          className="font-display text-text-primary mb-4"
          style={{
            fontSize: "clamp(4rem, 10vw, 9rem)",
            fontWeight: 300,
            lineHeight: 0.95,
            letterSpacing: "-0.02em",
          }}
          variants={charContainerHero}
          initial="hidden"
          animate="visible"
        >
          {"Star Mountain".split("").map((char, i) => (
            <motion.span
              key={i}
              variants={charVariant}
              style={{ display: "inline-block", whiteSpace: "pre" }}
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Roasters subtitle — character stagger, slightly delayed */}
        <motion.h2
          className="font-display italic mb-8"
          style={{
            fontSize: "clamp(1.8rem, 4.5vw, 4rem)",
            fontWeight: 400,
            color: "var(--accent-amber)",
            letterSpacing: "0.08em",
            lineHeight: 1.2,
          }}
          variants={charContainerRoasters}
          initial="hidden"
          animate="visible"
        >
          {"Roasters".split("").map((char, i) => (
            <motion.span
              key={i}
              variants={charVariant}
              style={{ display: "inline-block" }}
            >
              {char}
            </motion.span>
          ))}
        </motion.h2>

        {/* Tagline divider */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-8"
          initial="hidden"
          animate="visible"
          variants={fadeUp(0.95)}
        >
          <div className="h-px w-16 bg-border-warm" />
          <span className="text-text-muted text-xs tracking-widest uppercase font-body">
            Gourmet Coffee · Family Roasted
          </span>
          <div className="h-px w-16 bg-border-warm" />
        </motion.div>

        {/* Subheadline */}
        <motion.p
          className="text-text-muted font-body font-light max-w-xl mx-auto mb-12"
          style={{ fontSize: "1.1rem", lineHeight: 1.7 }}
          initial="hidden"
          animate="visible"
          variants={fadeUp(1.1)}
        >
          Premium single-origin beans, expertly roasted by the Starnes family.
          Three decades of craft in every cup.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial="hidden"
          animate="visible"
          variants={fadeUp(1.25)}
        >
          {/* Primary CTA — shimmer + spring press */}
          <motion.a
            href="#contact"
            className="relative inline-flex items-center gap-3 px-8 py-4 font-body text-sm tracking-widest uppercase overflow-hidden"
            style={{
              background: "var(--accent-amber)",
              color: "var(--bg-deep)",
              letterSpacing: "0.15em",
            }}
            onHoverStart={() => setPrimaryHovered(true)}
            onHoverEnd={() => setPrimaryHovered(false)}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            {/* Shimmer sweep */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ x: "-110%" }}
              animate={{ x: primaryHovered ? "110%" : "-110%" }}
              transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.22) 50%, transparent 100%)",
              }}
            />
            <span className="relative z-10 font-medium">Get in Touch</span>
          </motion.a>

          {/* Secondary CTA */}
          <motion.a
            href="#story"
            className="inline-flex items-center gap-3 px-8 py-4 font-body text-sm tracking-widest uppercase text-text-muted"
            style={{
              border: "1px solid var(--border-warm)",
              letterSpacing: "0.15em",
            }}
            whileHover={{
              color: "var(--accent-amber)",
              borderColor: "rgba(212,165,116,0.5)",
            }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            Our Story
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        <span
          className="text-text-muted text-xs tracking-widest uppercase font-body"
          style={{ letterSpacing: "0.2em" }}
        >
          Scroll
        </span>
        <div style={{ animation: "fall-gentle 2.5s ease-in-out infinite" }}>
          <svg
            width="14"
            height="21"
            viewBox="0 0 40 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <ellipse cx="20" cy="30" rx="16" ry="24" fill="#d4a574" fillOpacity="0.7" />
            <path
              d="M20 8 Q26 20 26 30 Q26 40 20 52"
              stroke="#8b5e3c"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
