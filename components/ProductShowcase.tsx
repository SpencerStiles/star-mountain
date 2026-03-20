"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0, 0, 0.2, 1];

const PRODUCTS = [
  {
    id: "single-origin",
    title: "Single Origin\nBlends",
    subtitle: "Traceability you can taste",
    description: "Direct-sourced lots from Ethiopia, Colombia, Guatemala, and beyond. Each bag tells the story of where it came from.",
    badge: "Signature",
    beans: [
      { x: 15, y: 20, size: 22, opacity: 0.5, rot: 25 },
      { x: 75, y: 65, size: 16, opacity: 0.35, rot: -40 },
      { x: 80, y: 15, size: 14, opacity: 0.3, rot: 60 },
    ],
  },
  {
    id: "espresso",
    title: "House\nEspresso",
    subtitle: "Bold. Smooth. Uncompromising.",
    description: "Our flagship espresso blend — dark roasted to perfection for a rich crema and a clean, lingering finish.",
    badge: "Bestseller",
    beans: [
      { x: 20, y: 70, size: 24, opacity: 0.5, rot: -20 },
      { x: 70, y: 20, size: 18, opacity: 0.4, rot: 50 },
      { x: 85, y: 75, size: 12, opacity: 0.25, rot: -65 },
    ],
  },
  {
    id: "seasonal",
    title: "Seasonal\nRoasts",
    subtitle: "Limited. Exceptional. Fleeting.",
    description: "Small-batch micro-lots that celebrate what's exceptional right now. Once they're gone, they're gone.",
    badge: "Limited",
    beans: [
      { x: 10, y: 40, size: 20, opacity: 0.45, rot: 35 },
      { x: 78, y: 55, size: 16, opacity: 0.35, rot: -30 },
      { x: 60, y: 15, size: 14, opacity: 0.28, rot: 70 },
    ],
  },
  {
    id: "wholesale",
    title: "Wholesale\n& Equipment",
    subtitle: "Partners in every cup",
    description: "From boutique cafés to corporate offices — we supply fresh-roasted coffee and professional equipment across the region.",
    badge: "Trade",
    beans: [
      { x: 20, y: 25, size: 18, opacity: 0.4, rot: -15 },
      { x: 75, y: 70, size: 22, opacity: 0.45, rot: 45 },
      { x: 85, y: 25, size: 14, opacity: 0.3, rot: -55 },
    ],
  },
];

function BeanDecor({ beans }: { beans: typeof PRODUCTS[0]["beans"] }) {
  return (
    <>
      {beans.map((bean, i) => (
        <div
          key={i}
          className="absolute pointer-events-none"
          style={{ left: `${bean.x}%`, top: `${bean.y}%`, opacity: bean.opacity }}
        >
          <svg
            width={bean.size}
            height={bean.size * 1.5}
            viewBox="0 0 40 60"
            fill="none"
            style={{ transform: `rotate(${bean.rot}deg)` }}
          >
            <ellipse cx="20" cy="30" rx="16" ry="24" fill="#d4a574" />
            <path d="M20 8 Q26 20 26 30 Q26 40 20 52" stroke="#8b5e3c" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7" />
          </svg>
        </div>
      ))}
    </>
  );
}

export default function ProductShowcase() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const cardWidth = 340;
    scrollRef.current.scrollBy({ left: dir === "right" ? cardWidth : -cardWidth, behavior: "smooth" });
    setActiveIndex((prev) =>
      dir === "right" ? Math.min(prev + 1, PRODUCTS.length - 1) : Math.max(prev - 1, 0)
    );
  };

  return (
    <section
      id="products"
      ref={sectionRef}
      className="py-28 overflow-hidden"
      style={{ background: "var(--bg-section)" }}
    >
      {/* Header */}
      <div className="px-6 max-w-6xl mx-auto mb-12">
        <div className="flex items-end justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
          >
            <p
              className="text-accent-amber font-body text-xs tracking-[0.3em] uppercase mb-4"
              style={{ letterSpacing: "0.3em" }}
            >
              What We Roast
            </p>
            <h2
              className="font-display text-text-primary"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.2rem)",
                fontWeight: 300,
                letterSpacing: "-0.01em",
              }}
            >
              The Lineup
            </h2>
          </motion.div>

          {/* Nav arrows */}
          <motion.div
            className="flex gap-3 pb-1"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {["left", "right"].map((dir) => (
              <button
                key={dir}
                onClick={() => scroll(dir as "left" | "right")}
                className="w-10 h-10 flex items-center justify-center transition-all duration-200 hover:border-accent-amber"
                style={{
                  border: "1px solid var(--border-warm)",
                  color: "var(--text-muted)",
                }}
                aria-label={`Scroll ${dir}`}
              >
                {dir === "left" ? "←" : "→"}
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Horizontal scroll track */}
      <div
        ref={scrollRef}
        className="flex gap-5 px-6 overflow-x-auto pb-4"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          scrollSnapType: "x mandatory",
          paddingLeft: "max(1.5rem, calc((100vw - 1152px) / 2))",
        }}
      >
        {PRODUCTS.map((product, i) => (
          <motion.div
            key={product.id}
            className="relative flex-shrink-0 p-8 flex flex-col justify-between overflow-hidden"
            style={{
              width: "320px",
              height: "400px",
              background: "var(--bg-card)",
              border: "1px solid var(--border-warm)",
              scrollSnapAlign: "start",
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, delay: i * 0.08, ease: EASE_OUT }}
            whileHover={{ y: -4 }}
          >
            {/* Decorative beans */}
            <BeanDecor beans={product.beans} />

            {/* Glassmorphism layer */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, rgba(45,31,24,0.7) 0%, rgba(15,11,9,0.4) 100%)",
                backdropFilter: "blur(1px)",
              }}
            />

            {/* Content */}
            <div className="relative z-10">
              {/* Badge */}
              <span
                className="inline-block font-body text-xs tracking-widest uppercase px-3 py-1 mb-6"
                style={{
                  border: "1px solid rgba(212,165,116,0.4)",
                  color: "var(--accent-amber)",
                  letterSpacing: "0.2em",
                  fontSize: "0.65rem",
                }}
              >
                {product.badge}
              </span>

              {/* Title */}
              <h3
                className="font-display text-text-primary mb-2 whitespace-pre-line"
                style={{ fontSize: "2rem", fontWeight: 300, lineHeight: 1.1 }}
              >
                {product.title}
              </h3>

              {/* Subtitle */}
              <p
                className="font-display italic"
                style={{ color: "var(--accent-amber)", fontSize: "0.9rem", marginBottom: "1rem" }}
              >
                {product.subtitle}
              </p>
            </div>

            <div className="relative z-10">
              {/* Description */}
              <p
                className="font-body text-text-muted mb-6"
                style={{ fontSize: "0.875rem", lineHeight: 1.6 }}
              >
                {product.description}
              </p>

              {/* CTA */}
              <a
                href="#contact"
                className="font-body text-xs tracking-widest uppercase text-accent-amber hover:text-text-primary transition-colors duration-200 flex items-center gap-2"
                style={{ letterSpacing: "0.2em" }}
              >
                Inquire →
              </a>
            </div>
          </motion.div>
        ))}

        {/* Trailing spacer */}
        <div className="flex-shrink-0 w-6" />
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {PRODUCTS.map((_, i) => (
          <div
            key={i}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === activeIndex ? "24px" : "6px",
              height: "6px",
              background: i === activeIndex ? "var(--accent-amber)" : "var(--border-warm)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
