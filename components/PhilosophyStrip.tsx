"use client";

import { motion } from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0, 0, 0.2, 1];

export default function PhilosophyStrip() {
  return (
    <section
      className="relative py-20 px-6 overflow-hidden"
      style={{ background: "var(--strip-bg)" }}
    >
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "var(--border-warm)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "var(--border-warm)" }} />

      {/* Decorative bean silhouettes */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
        <svg width="80" height="120" viewBox="0 0 40 60" fill="none">
          <ellipse cx="20" cy="30" rx="16" ry="24" fill="#d4a574" />
          <path d="M20 8 Q26 20 26 30 Q26 40 20 52" stroke="#8b5e3c" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      </div>
      <div
        className="absolute right-8 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none"
        style={{ transform: "translateY(-50%) rotate(180deg)" }}
      >
        <svg width="80" height="120" viewBox="0 0 40 60" fill="none">
          <ellipse cx="20" cy="30" rx="16" ry="24" fill="#d4a574" />
          <path d="M20 8 Q26 20 26 30 Q26 40 20 52" stroke="#8b5e3c" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          className="font-display text-accent-amber mb-2 leading-none select-none"
          style={{ fontSize: "5rem", opacity: 0.3, lineHeight: 0.8 }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 0.3, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          &ldquo;
        </motion.div>

        <motion.blockquote
          className="font-display italic text-text-primary"
          style={{
            fontSize: "clamp(1.4rem, 3.5vw, 2.6rem)",
            fontWeight: 400,
            lineHeight: 1.35,
            letterSpacing: "0.01em",
          }}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, delay: 0.1, ease: EASE_OUT }}
        >
          It may be just a cup of coffee to you —
          <br />
          <span style={{ color: "var(--accent-amber)" }}>
            but a reputation to us.
          </span>
        </motion.blockquote>

        <motion.p
          className="font-body text-text-muted mt-6 text-sm tracking-widest uppercase"
          style={{ letterSpacing: "0.2em" }}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.3, ease: EASE_OUT }}
        >
          — Sam R. Starnes, Founder
        </motion.p>
      </div>
    </section>
  );
}
