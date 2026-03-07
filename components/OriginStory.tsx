"use client";

import { useEffect, useRef, useState } from "react";

function MountainSVG() {
  return (
    <svg
      viewBox="0 0 480 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-sm"
    >
      {/* Background glow */}
      <circle cx="240" cy="200" r="180" fill="#2d1f18" fillOpacity="0.4" />

      {/* Far background mountain (muted) */}
      <polygon
        points="60,340 200,120 340,340"
        fill="#1a1210"
        stroke="#3d2b1f"
        strokeWidth="1.5"
      />

      {/* Main Star Mountain peak */}
      <polygon
        points="100,360 240,60 380,360"
        fill="#2d1f18"
        stroke="#d4a574"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Snow cap highlight */}
      <polygon
        points="210,105 240,60 270,105 248,98 240,110 232,98"
        fill="#f5efe8"
        fillOpacity="0.15"
      />

      {/* Mountain face shading */}
      <polygon
        points="240,60 380,360 240,360"
        fill="black"
        fillOpacity="0.12"
      />

      {/* Left ridge detail */}
      <path
        d="M100,360 L155,240 L180,270 L240,60"
        stroke="#3d2b1f"
        strokeWidth="1"
        fill="none"
      />

      {/* Foreground hills */}
      <path
        d="M0,380 Q80,310 160,350 Q240,290 320,340 Q400,295 480,340 L480,400 L0,400 Z"
        fill="#1a1210"
      />

      {/* Star / sun above peak */}
      <g transform="translate(240, 42)">
        {/* Outer glow ring */}
        <circle cx="0" cy="0" r="18" fill="#d4a574" fillOpacity="0.12" />
        <circle cx="0" cy="0" r="12" fill="#d4a574" fillOpacity="0.2" />
        {/* Star body */}
        <path
          d="M0,-9 L2.1,-2.9 L8.6,-2.9 L3.5,1.1 L5.5,7.5 L0,3.8 L-5.5,7.5 L-3.5,1.1 L-8.6,-2.9 L-2.1,-2.9 Z"
          fill="#d4a574"
        />
        {/* Rays */}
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

      {/* Pine trees at base */}
      {[130, 160, 300, 330, 355].map((cx, i) => (
        <g key={i} transform={`translate(${cx}, 345)`}>
          <polygon
            points="0,-22 -8,0 8,0"
            fill="#1a1210"
            stroke="#3d2b1f"
            strokeWidth="0.8"
          />
          <rect x="-2" y="0" width="4" height="6" fill="#2d1f18" />
        </g>
      ))}

      {/* "Salt Lake City" text beneath */}
      <text
        x="240"
        y="395"
        textAnchor="middle"
        fill="#a89585"
        fontSize="11"
        fontFamily="Georgia, serif"
        letterSpacing="3"
      >
        SALT LAKE CITY
      </text>
    </svg>
  );
}

interface AnimatedTextProps {
  children: React.ReactNode;
  delay?: number;
  visible: boolean;
  className?: string;
  style?: React.CSSProperties;
}

function AnimatedText({ children, delay = 0, visible, className, style }: AnimatedTextProps) {
  return (
    <div
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export default function OriginStory() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="story"
      ref={ref}
      className="py-28 px-6"
      style={{ background: "var(--bg-section)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Mountain SVG with parallax feel */}
          <div className="flex justify-center lg:justify-end">
            <div
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateX(0)" : "translateX(-40px)",
                transition: "opacity 1s ease 0.1s, transform 1s ease 0.1s",
              }}
            >
              <MountainSVG />
            </div>
          </div>

          {/* Right — Staggered text */}
          <div className="space-y-6">
            {/* Section label */}
            <AnimatedText visible={visible} delay={0.1}>
              <p
                className="text-accent-amber font-body text-xs tracking-[0.3em] uppercase"
              >
                From Rocket Science to Roasting
              </p>
            </AnimatedText>

            {/* Heading */}
            <AnimatedText visible={visible} delay={0.2}>
              <h2
                className="font-display text-text-primary"
                style={{
                  fontSize: "clamp(2.4rem, 5vw, 4rem)",
                  fontWeight: 300,
                  lineHeight: 1.1,
                  letterSpacing: "-0.01em",
                }}
              >
                34 Years Building
                <br />
                <span className="italic" style={{ color: "var(--accent-amber)" }}>
                  Rocket Motors.
                </span>
                <br />
                Then Coffee.
              </h2>
            </AnimatedText>

            {/* Divider */}
            <AnimatedText visible={visible} delay={0.3}>
              <div className="h-px w-16" style={{ background: "var(--accent-amber)", opacity: 0.4 }} />
            </AnimatedText>

            {/* Body paragraphs */}
            <AnimatedText visible={visible} delay={0.4}>
              <p className="font-body text-text-muted" style={{ lineHeight: 1.8, fontSize: "1rem" }}>
                Sam R. Starnes spent 34 years as an aerospace engineer designing rocket motors —
                the kind of precision work that leaves no room for error. When he retired, he brought
                that same obsessive attention to craft to something far more fragrant.
              </p>
            </AnimatedText>

            <AnimatedText visible={visible} delay={0.5}>
              <p className="font-body text-text-muted" style={{ lineHeight: 1.8, fontSize: "1rem" }}>
                In 1994, Sam founded Star Mountain Roasters in Salt Lake City, Utah. Three decades later,
                the Starnes family still does 100% of the roasting themselves — every single batch.
                No outsourcing. No shortcuts. Just the family, the beans, and the fire.
              </p>
            </AnimatedText>

            <AnimatedText visible={visible} delay={0.6}>
              <p className="font-body text-text-muted" style={{ lineHeight: 1.8, fontSize: "1rem" }}>
                Starmountainroasters.com ships gourmet coffee across Utah, Wyoming, Nevada,
                and into the Northeast — proof that the best things in life start in someone&apos;s garage
                and grow on reputation alone.
              </p>
            </AnimatedText>

            {/* Stat callouts */}
            <AnimatedText visible={visible} delay={0.7}>
              <div className="grid grid-cols-3 gap-6 pt-4">
                {[
                  { num: "1994", label: "Founded" },
                  { num: "30+", label: "Years Roasting" },
                  { num: "100%", label: "Family Run" },
                ].map(({ num, label }) => (
                  <div key={label} className="text-center">
                    <div
                      className="font-display"
                      style={{
                        fontSize: "2rem",
                        fontWeight: 300,
                        color: "var(--accent-amber)",
                        lineHeight: 1,
                      }}
                    >
                      {num}
                    </div>
                    <div
                      className="font-body text-text-muted mt-1"
                      style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase" }}
                    >
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedText>
          </div>
        </div>
      </div>
    </section>
  );
}
