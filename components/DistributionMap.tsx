"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0, 0, 0.2, 1];

// Approximate SVG positions within a simplified US silhouette (600x380 viewBox)
const LOCATIONS = [
  { id: "utah",     label: "Salt Lake City, UT",  cx: 155, cy: 178, primary: true  },
  { id: "wyoming",  label: "Wyoming",             cx: 175, cy: 145, primary: false },
  { id: "nevada",   label: "Nevada",              cx: 108, cy: 180, primary: false },
  { id: "nyc",      label: "New York / CT / PA",  cx: 487, cy: 145, primary: false },
];

// Simplified US state outlines (very approximate polygons for key western states)
const US_PATH = `
  M 50,100 L 100,90 L 150,85 L 200,80 L 250,78 L 300,80 L 350,85 L 400,88
  L 450,85 L 500,90 L 545,95 L 570,110 L 580,130 L 575,155 L 565,175
  L 555,195 L 540,210 L 520,220 L 500,225 L 475,228 L 450,232 L 420,238
  L 390,245 L 360,252 L 330,258 L 300,260 L 270,258 L 240,252 L 210,245
  L 180,238 L 150,230 L 120,222 L 95,215 L 75,205 L 58,192 L 50,178
  L 45,160 L 45,140 L 48,120 L 50,100 Z
`;

// Florida peninsula
const FL_PATH = `M 460,240 L 470,260 L 465,280 L 455,300 L 445,310 L 440,300 L 445,280 L 450,260 Z`;

// Great Lakes region bump
const GL_PATH = `M 390,120 L 410,110 L 430,115 L 445,125 L 440,135 L 420,138 L 400,135 L 390,120 Z`;

export default function DistributionMap() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeDot, setActiveDot] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="distribution"
      className="py-28 px-6"
      style={{ background: "var(--bg-deep)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-accent-amber font-body text-xs tracking-[0.3em] uppercase mb-4"
            style={{ letterSpacing: "0.3em" }}
          >
            Our Reach
          </p>
          <motion.h2
            className="font-display text-text-primary"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 300,
              letterSpacing: "-0.01em",
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
          >
            From the Rockies to the Coast
          </motion.h2>
          <motion.p
            className="font-body text-text-muted mt-4 max-w-xl mx-auto"
            style={{ lineHeight: 1.7 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            Star Mountain ships fresh-roasted coffee from Salt Lake City across the
            Mountain West and into the Northeast.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          {/* Map */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE_OUT }}
          >
            <svg
              viewBox="0 0 620 380"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full"
            >
              {/* US silhouette */}
              <path d={US_PATH} fill="#1a1210" stroke="#3d2b1f" strokeWidth="1.5" />
              <path d={FL_PATH} fill="#1a1210" stroke="#3d2b1f" strokeWidth="1.5" />
              <path d={GL_PATH} fill="#2d1f18" stroke="#3d2b1f" strokeWidth="1" />

              {/* State subdivision hints (very subtle grid) */}
              <line x1="155" y1="85" x2="155" y2="235" stroke="#3d2b1f" strokeWidth="0.5" opacity="0.5" />
              <line x1="240" y1="80" x2="240" y2="250" stroke="#3d2b1f" strokeWidth="0.5" opacity="0.4" />
              <line x1="330" y1="80" x2="330" y2="255" stroke="#3d2b1f" strokeWidth="0.5" opacity="0.4" />
              <line x1="420" y1="85" x2="420" y2="245" stroke="#3d2b1f" strokeWidth="0.5" opacity="0.4" />

              {/* Connection lines from SLC to other markets */}
              {LOCATIONS.filter((l) => !l.primary).map((loc) => (
                <line
                  key={`line-${loc.id}`}
                  x1={LOCATIONS[0].cx}
                  y1={LOCATIONS[0].cy}
                  x2={loc.cx}
                  y2={loc.cy}
                  stroke="#d4a574"
                  strokeWidth="0.8"
                  strokeDasharray="4 4"
                  opacity={visible ? 0.25 : 0}
                  style={{ transition: "opacity 1s ease 0.8s" }}
                />
              ))}

              {/* Pulsing dots */}
              {LOCATIONS.map((loc, i) => (
                <g
                  key={loc.id}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => setActiveDot(loc.id)}
                  onMouseLeave={() => setActiveDot(null)}
                >
                  {/* Outer pulse ring */}
                  <circle
                    cx={loc.cx}
                    cy={loc.cy}
                    r={loc.primary ? 18 : 14}
                    fill="#d4a574"
                    fillOpacity={visible ? (loc.primary ? 0.08 : 0.05) : 0}
                    style={{
                      transition: `fill-opacity 0.5s ease ${i * 0.15 + 0.6}s`,
                      animation: visible ? `pulse-dot ${loc.primary ? 2 : 2.5}s ease-in-out infinite` : "none",
                      animationDelay: `${i * 0.4}s`,
                    }}
                  />
                  {/* Middle ring */}
                  <circle
                    cx={loc.cx}
                    cy={loc.cy}
                    r={loc.primary ? 10 : 8}
                    fill="#d4a574"
                    fillOpacity={visible ? (loc.primary ? 0.15 : 0.1) : 0}
                    style={{ transition: `fill-opacity 0.5s ease ${i * 0.15 + 0.5}s` }}
                  />
                  {/* Core dot */}
                  <circle
                    cx={loc.cx}
                    cy={loc.cy}
                    r={loc.primary ? 5 : 3.5}
                    fill="#d4a574"
                    fillOpacity={visible ? 1 : 0}
                    style={{ transition: `fill-opacity 0.4s ease ${i * 0.15 + 0.4}s` }}
                  />
                  {/* Hover label */}
                  {activeDot === loc.id && (
                    <g>
                      <rect
                        x={loc.cx + 8}
                        y={loc.cy - 16}
                        width={loc.label.length * 7.5}
                        height={24}
                        rx={3}
                        fill="#2d1f18"
                        stroke="#d4a574"
                        strokeWidth="0.8"
                      />
                      <text
                        x={loc.cx + 14}
                        y={loc.cy - 1}
                        fill="#f5efe8"
                        fontSize="10"
                        fontFamily="system-ui, sans-serif"
                        fontWeight="400"
                      >
                        {loc.label}
                      </text>
                    </g>
                  )}
                </g>
              ))}
            </svg>
          </motion.div>

          {/* Location list */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.75, delay: 0.2, ease: EASE_OUT }}
          >
            <h3
              className="font-display text-text-primary mb-8"
              style={{ fontSize: "1.4rem", fontWeight: 300 }}
            >
              Markets Served
            </h3>
            {LOCATIONS.map((loc) => (
              <div
                key={loc.id}
                className="flex items-start gap-4 pb-6"
                style={{ borderBottom: "1px solid var(--border-warm)" }}
              >
                {/* Dot indicator */}
                <div className="mt-1.5 flex-shrink-0">
                  <div
                    className="rounded-full"
                    style={{
                      width: loc.primary ? "10px" : "8px",
                      height: loc.primary ? "10px" : "8px",
                      background: "var(--accent-amber)",
                      opacity: loc.primary ? 1 : 0.6,
                    }}
                  />
                </div>
                <div>
                  <p
                    className="font-body text-text-primary font-medium"
                    style={{ fontSize: "0.95rem" }}
                  >
                    {loc.label}
                  </p>
                  <p
                    className="font-body text-text-muted mt-0.5"
                    style={{ fontSize: "0.8rem", letterSpacing: "0.05em" }}
                  >
                    {loc.primary ? "Home Base · Roastery HQ" : "Distribution Region"}
                  </p>
                </div>
              </div>
            ))}

            <p
              className="font-display italic text-text-muted"
              style={{ fontSize: "1rem", lineHeight: 1.6 }}
            >
              &ldquo;Wherever great coffee is appreciated,
              we find a way to get there.&rdquo;
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
