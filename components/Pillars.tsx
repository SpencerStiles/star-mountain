"use client";

import { useEffect, useRef, useState } from "react";

const PILLARS = [
  {
    id: "sourced",
    label: "Sourced",
    headline: "Premium Single-Origin Beans",
    body: "We source only the finest green coffee beans from around the world — selecting each lot for its unique character, altitude, and flavor potential.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        {/* Globe */}
        <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="32" cy="32" rx="11" ry="22" stroke="currentColor" strokeWidth="1.5" />
        <line x1="10" y1="32" x2="54" y2="32" stroke="currentColor" strokeWidth="1.5" />
        <path d="M15 20 Q32 26 49 20" stroke="currentColor" strokeWidth="1.2" fill="none" />
        <path d="M15 44 Q32 38 49 44" stroke="currentColor" strokeWidth="1.2" fill="none" />
      </svg>
    ),
  },
  {
    id: "roasted",
    label: "Roasted",
    headline: "Family Craft, Every Batch",
    body: "Every bean is roasted by the Starnes family themselves. No outsourcing, no automation. The same hands that started this in 1994 are roasting your coffee today.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        {/* Flame / roaster */}
        <path d="M32 52 C22 52 16 44 16 36 C16 28 22 22 28 18 C26 24 30 26 32 22 C34 18 36 14 32 10 C42 16 48 28 48 36 C48 44 42 52 32 52Z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
        <path d="M32 44 C28 44 24 40 24 36 C24 32 26 29 28 27 C27 30 29 31 30 29 C31 27 32 25 30 22 C36 26 40 32 40 36 C40 40 36 44 32 44Z" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "crafted",
    label: "Crafted",
    headline: "Aerospace Precision",
    body: "Sam spent 34 years engineering rocket motors. That level of exacting precision now goes into every roast profile — because great coffee, like great engineering, leaves nothing to chance.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        {/* Coffee cup with steam */}
        <rect x="16" y="32" width="32" height="22" rx="4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M48 38 Q56 38 56 44 Q56 50 48 50" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <line x1="16" y1="54" x2="48" y2="54" stroke="currentColor" strokeWidth="1.5" />
        {/* Steam */}
        <path d="M24 28 Q26 22 24 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M32 26 Q34 20 32 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M40 28 Q42 22 40 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
];

export default function Pillars() {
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
      ref={ref}
      className="py-28 px-6"
      style={{ background: "var(--bg-deep)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <p
            className="text-accent-amber font-body text-xs tracking-[0.3em] uppercase mb-4"
            style={{ letterSpacing: "0.3em" }}
          >
            The Star Mountain Standard
          </p>
          <h2
            className="font-display text-text-primary"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 300,
              letterSpacing: "-0.01em",
            }}
          >
            Three Pillars of Excellence
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar, i) => (
            <div
              key={pillar.id}
              className="group relative p-8 transition-all duration-500 cursor-default"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-warm)",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(40px)",
                transition: `opacity 0.7s ease ${i * 0.15}s, transform 0.7s ease ${i * 0.15}s, box-shadow 0.4s ease, border-color 0.4s ease`,
              }}
            >
              {/* Hover glow overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  boxShadow: "inset 0 0 40px rgba(212, 165, 116, 0.08), 0 0 40px rgba(212, 165, 116, 0.12)",
                  border: "1px solid rgba(212, 165, 116, 0.3)",
                }}
              />

              {/* Icon */}
              <div
                className="text-accent-amber mb-6 transition-transform duration-300 group-hover:scale-110"
                style={{ color: "var(--accent-amber)" }}
              >
                {pillar.icon}
              </div>

              {/* Label */}
              <p
                className="font-body text-accent-amber text-xs tracking-widest uppercase mb-3"
                style={{ letterSpacing: "0.25em" }}
              >
                {pillar.label}
              </p>

              {/* Headline */}
              <h3
                className="font-display text-text-primary mb-4"
                style={{ fontSize: "1.6rem", fontWeight: 400, lineHeight: 1.2 }}
              >
                {pillar.headline}
              </h3>

              {/* Body */}
              <p className="font-body text-text-muted" style={{ lineHeight: 1.75, fontSize: "0.95rem" }}>
                {pillar.body}
              </p>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                style={{ background: "var(--accent-amber)" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
