"use client";

import CoffeeBean from "./CoffeeBean";

const BEANS = [
  // Scattered across the viewport like a constellation
  { id: 1, x: 8,  y: 12, size: 28, opacity: 0.55, dur: 7.2,  delay: 0,    type: "float" as const, rot: 20  },
  { id: 2, x: 18, y: 65, size: 18, opacity: 0.35, dur: 9.5,  delay: 1.2,  type: "drift" as const, rot: -35 },
  { id: 3, x: 82, y: 18, size: 24, opacity: 0.5,  dur: 6.8,  delay: 0.5,  type: "float" as const, rot: 45  },
  { id: 4, x: 75, y: 72, size: 20, opacity: 0.4,  dur: 8.1,  delay: 2.3,  type: "drift" as const, rot: -15 },
  { id: 5, x: 92, y: 45, size: 16, opacity: 0.3,  dur: 10.2, delay: 0.8,  type: "float" as const, rot: 60  },
  { id: 6, x: 3,  y: 48, size: 22, opacity: 0.45, dur: 7.5,  delay: 3.1,  type: "drift" as const, rot: -50 },
  { id: 7, x: 55, y: 8,  size: 14, opacity: 0.3,  dur: 11.0, delay: 1.8,  type: "float" as const, rot: 30  },
  { id: 8, x: 38, y: 82, size: 26, opacity: 0.5,  dur: 8.8,  delay: 0.3,  type: "drift" as const, rot: -20 },
  { id: 9, x: 65, y: 88, size: 18, opacity: 0.35, dur: 9.2,  delay: 2.7,  type: "float" as const, rot: 75  },
  { id: 10, x: 88, y: 85, size: 12, opacity: 0.25, dur: 12.5, delay: 1.5, type: "drift" as const, rot: -65 },
  { id: 11, x: 25, y: 25, size: 16, opacity: 0.3,  dur: 6.5,  delay: 4.0,  type: "float" as const, rot: 15  },
  { id: 12, x: 70, y: 35, size: 30, opacity: 0.6,  dur: 7.8,  delay: 0.6,  type: "drift" as const, rot: -40 },
  { id: 13, x: 12, y: 85, size: 14, opacity: 0.28, dur: 10.8, delay: 2.0,  type: "float" as const, rot: 55  },
  { id: 14, x: 48, y: 78, size: 20, opacity: 0.4,  dur: 8.5,  delay: 3.5,  type: "drift" as const, rot: -25 },
  { id: 15, x: 95, y: 12, size: 18, opacity: 0.32, dur: 9.8,  delay: 1.0,  type: "float" as const, rot: 80  },
  { id: 16, x: 42, y: 15, size: 22, opacity: 0.45, dur: 7.0,  delay: 4.8,  type: "drift" as const, rot: -10 },
  { id: 17, x: 58, y: 55, size: 12, opacity: 0.22, dur: 13.0, delay: 2.5,  type: "float" as const, rot: 40  },
  { id: 18, x: 28, y: 50, size: 16, opacity: 0.3,  dur: 11.5, delay: 0.9,  type: "drift" as const, rot: -55 },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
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

      {/* Floating coffee beans constellation */}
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
        />
      ))}

      {/* Center content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <p
          className="text-accent-amber text-sm tracking-[0.35em] uppercase mb-6 font-body font-light"
          style={{ letterSpacing: "0.35em" }}
        >
          Salt Lake City, Utah · Est. 1994
        </p>

        {/* Main brand name */}
        <h1
          className="font-display text-text-primary mb-4"
          style={{
            fontSize: "clamp(4rem, 10vw, 9rem)",
            fontWeight: 300,
            lineHeight: 0.95,
            letterSpacing: "-0.02em",
          }}
        >
          Star Mountain
        </h1>

        {/* Roasters subtitle */}
        <h2
          className="font-display italic mb-8"
          style={{
            fontSize: "clamp(1.8rem, 4.5vw, 4rem)",
            fontWeight: 400,
            color: "var(--accent-amber)",
            letterSpacing: "0.08em",
            lineHeight: 1.2,
          }}
        >
          Roasters
        </h2>

        {/* Tagline divider */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-16 bg-border-warm" />
          <span className="text-text-muted text-xs tracking-widest uppercase font-body">
            Gourmet Coffee · Family Roasted
          </span>
          <div className="h-px w-16 bg-border-warm" />
        </div>

        {/* Subheadline */}
        <p
          className="text-text-muted font-body font-light max-w-xl mx-auto mb-12"
          style={{ fontSize: "1.1rem", lineHeight: 1.7 }}
        >
          Premium single-origin beans, expertly roasted by the Starnes family.
          Three decades of craft in every cup.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-none font-body text-sm tracking-widest uppercase overflow-hidden transition-all duration-300"
            style={{
              background: "var(--accent-amber)",
              color: "var(--bg-deep)",
              letterSpacing: "0.15em",
            }}
          >
            <span className="relative z-10 font-medium">Get in Touch</span>
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "var(--accent-gold)" }}
            />
          </a>
          <a
            href="#story"
            className="inline-flex items-center gap-3 px-8 py-4 font-body text-sm tracking-widest uppercase transition-all duration-300 text-text-muted hover:text-accent-amber"
            style={{
              border: "1px solid var(--border-warm)",
              letterSpacing: "0.15em",
            }}
          >
            Our Story
          </a>
        </div>
      </div>

      {/* Scroll indicator — single falling bean */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="text-text-muted text-xs tracking-widest uppercase font-body" style={{ letterSpacing: "0.2em" }}>
          Scroll
        </span>
        {/* Animated falling bean */}
        <div style={{ animation: "fall-gentle 2.5s ease-in-out infinite" }}>
          <svg width="14" height="21" viewBox="0 0 40 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="20" cy="30" rx="16" ry="24" fill="#d4a574" fillOpacity="0.7" />
            <path d="M20 8 Q26 20 26 30 Q26 40 20 52" stroke="#8b5e3c" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7" />
          </svg>
        </div>
      </div>
    </section>
  );
}
