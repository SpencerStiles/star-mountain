"use client";

import { useEffect, useRef, useState } from "react";

export default function PhilosophyStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative py-20 px-6 overflow-hidden"
      style={{ background: "var(--strip-bg)" }}
    >
      {/* Subtle top + bottom borders */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "var(--border-warm)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "var(--border-warm)" }} />

      {/* Decorative bean silhouettes */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
        <svg width="80" height="120" viewBox="0 0 40 60" fill="none">
          <ellipse cx="20" cy="30" rx="16" ry="24" fill="#d4a574" />
          <path d="M20 8 Q26 20 26 30 Q26 40 20 52" stroke="#8b5e3c" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      </div>
      <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none" style={{ transform: "translateY(-50%) rotate(180deg)" }}>
        <svg width="80" height="120" viewBox="0 0 40 60" fill="none">
          <ellipse cx="20" cy="30" rx="16" ry="24" fill="#d4a574" />
          <path d="M20 8 Q26 20 26 30 Q26 40 20 52" stroke="#8b5e3c" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto text-center">
        {/* Opening quote mark */}
        <div
          className="font-display text-accent-amber mb-2 leading-none select-none"
          style={{ fontSize: "5rem", opacity: 0.3, lineHeight: 0.8 }}
        >
          &ldquo;
        </div>

        {/* The motto */}
        <blockquote
          className="font-display italic text-text-primary"
          style={{
            fontSize: "clamp(1.4rem, 3.5vw, 2.6rem)",
            fontWeight: 400,
            lineHeight: 1.35,
            letterSpacing: "0.01em",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.9s ease, transform 0.9s ease",
          }}
        >
          It may be just a cup of coffee to you —
          <br />
          <span style={{ color: "var(--accent-amber)" }}>
            but a reputation to us.
          </span>
        </blockquote>

        {/* Attribution */}
        <p
          className="font-body text-text-muted mt-6 text-sm tracking-widest uppercase"
          style={{
            letterSpacing: "0.2em",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s",
          }}
        >
          — Sam R. Starnes, Founder
        </p>
      </div>
    </section>
  );
}
