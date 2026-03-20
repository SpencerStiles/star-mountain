"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0, 0, 0.2, 1];

// Count-up hook — triggers once active, ease-out cubic
function useCountUp(target: number, active: boolean, duration = 1500) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    const startVal = target > 1000 ? target - 12 : 0;
    const startTime = Date.now();
    let raf: number;
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(startVal + (target - startVal) * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return value;
}

function MountainSVG() {
  return (
    <svg
      viewBox="0 0 480 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-sm"
    >
      <circle cx="240" cy="200" r="180" fill="#2d1f18" fillOpacity="0.4" />
      <polygon points="60,340 200,120 340,340" fill="#1a1210" stroke="#3d2b1f" strokeWidth="1.5" />
      <polygon points="100,360 240,60 380,360" fill="#2d1f18" stroke="#d4a574" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="210,105 240,60 270,105 248,98 240,110 232,98" fill="#f5efe8" fillOpacity="0.15" />
      <polygon points="240,60 380,360 240,360" fill="black" fillOpacity="0.12" />
      <path d="M100,360 L155,240 L180,270 L240,60" stroke="#3d2b1f" strokeWidth="1" fill="none" />
      <path d="M0,380 Q80,310 160,350 Q240,290 320,340 Q400,295 480,340 L480,400 L0,400 Z" fill="#1a1210" />
      <g transform="translate(240, 42)">
        <circle cx="0" cy="0" r="18" fill="#d4a574" fillOpacity="0.12" />
        <circle cx="0" cy="0" r="12" fill="#d4a574" fillOpacity="0.2" />
        <path d="M0,-9 L2.1,-2.9 L8.6,-2.9 L3.5,1.1 L5.5,7.5 L0,3.8 L-5.5,7.5 L-3.5,1.1 L-8.6,-2.9 L-2.1,-2.9 Z" fill="#d4a574" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <line
            key={i}
            x1={Math.cos((angle * Math.PI) / 180) * 13}
            y1={Math.sin((angle * Math.PI) / 180) * 13}
            x2={Math.cos((angle * Math.PI) / 180) * 20}
            y2={Math.sin((angle * Math.PI) / 180) * 20}
            stroke="#d4a574"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.6"
          />
        ))}
      </g>
      {[130, 160, 300, 330, 355].map((cx, i) => (
        <g key={i} transform={`translate(${cx}, 345)`}>
          <polygon points="0,-22 -8,0 8,0" fill="#1a1210" stroke="#3d2b1f" strokeWidth="0.8" />
          <rect x="-2" y="0" width="4" height="6" fill="#2d1f18" />
        </g>
      ))}
      <text x="240" y="395" textAnchor="middle" fill="#a89585" fontSize="11" fontFamily="Georgia, serif" letterSpacing="3">
        SALT LAKE CITY
      </text>
    </svg>
  );
}

function AnimatedStat({
  target,
  suffix = "",
  label,
  active,
}: {
  target: number;
  suffix?: string;
  label: string;
  active: boolean;
}) {
  const count = useCountUp(target, active);
  return (
    <div className="text-center">
      <div
        className="font-display"
        style={{ fontSize: "2rem", fontWeight: 300, color: "var(--accent-amber)", lineHeight: 1 }}
      >
        {count}{suffix}
      </div>
      <div
        className="font-body text-text-muted mt-1"
        style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase" }}
      >
        {label}
      </div>
    </div>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

const slideFromLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: EASE_OUT } },
};

export default function OriginStory() {
  const [statsActive, setStatsActive] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsActive(true); },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="story" className="py-28 px-6" style={{ background: "var(--bg-section)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Mountain SVG slides from left */}
          <motion.div
            className="flex justify-center lg:justify-end"
            variants={slideFromLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <MountainSVG />
          </motion.div>

          {/* Right — staggered text */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.p
              className="text-accent-amber font-body text-xs tracking-[0.3em] uppercase"
              variants={itemVariant}
            >
              From Rocket Science to Roasting
            </motion.p>

            <motion.h2
              className="font-display text-text-primary"
              style={{
                fontSize: "clamp(2.4rem, 5vw, 4rem)",
                fontWeight: 300,
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
              }}
              variants={itemVariant}
            >
              34 Years Building
              <br />
              <span className="italic" style={{ color: "var(--accent-amber)" }}>
                Rocket Motors.
              </span>
              <br />
              Then Coffee.
            </motion.h2>

            <motion.div
              className="h-px w-16"
              style={{ background: "var(--accent-amber)", opacity: 0.4 }}
              variants={itemVariant}
            />

            <motion.p className="font-body text-text-muted" style={{ lineHeight: 1.8 }} variants={itemVariant}>
              Sam R. Starnes spent 34 years as an aerospace engineer designing rocket motors —
              the kind of precision work that leaves no room for error. When he retired, he brought
              that same obsessive attention to craft to something far more fragrant.
            </motion.p>

            <motion.p className="font-body text-text-muted" style={{ lineHeight: 1.8 }} variants={itemVariant}>
              In 1994, Sam founded Star Mountain Roasters in Salt Lake City, Utah. Three decades later,
              the Starnes family still does 100% of the roasting themselves — every single batch.
              No outsourcing. No shortcuts. Just the family, the beans, and the fire.
            </motion.p>

            <motion.p className="font-body text-text-muted" style={{ lineHeight: 1.8 }} variants={itemVariant}>
              Starmountainroasters.com ships gourmet coffee across Utah, Wyoming, Nevada,
              and into the Northeast — proof that the best things in life start in someone&apos;s garage
              and grow on reputation alone.
            </motion.p>

            {/* Count-up stats */}
            <motion.div
              ref={statsRef}
              className="grid grid-cols-3 gap-6 pt-4"
              variants={itemVariant}
            >
              <AnimatedStat target={1994} label="Founded" active={statsActive} />
              <AnimatedStat target={30} suffix="+" label="Years Roasting" active={statsActive} />
              <AnimatedStat target={100} suffix="%" label="Family Run" active={statsActive} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
