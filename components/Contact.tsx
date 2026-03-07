"use client";

import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-28 px-6 overflow-hidden"
      style={{ background: "var(--bg-section)" }}
    >
      {/* Ambient amber glow from center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(212,165,116,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "var(--border-warm)" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-accent-amber font-body text-xs tracking-[0.3em] uppercase mb-4"
            style={{
              letterSpacing: "0.3em",
              opacity: visible ? 1 : 0,
              transition: "opacity 0.6s ease",
            }}
          >
            Ready to Order?
          </p>
          <h2
            className="font-display text-text-primary mb-4"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              fontWeight: 300,
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
            }}
          >
            Let&apos;s Talk{" "}
            <span className="italic" style={{ color: "var(--accent-amber)" }}>
              Coffee
            </span>
          </h2>
          <p
            className="font-body text-text-muted max-w-lg mx-auto"
            style={{
              lineHeight: 1.7,
              opacity: visible ? 1 : 0,
              transition: "opacity 0.7s ease 0.2s",
            }}
          >
            Whether you&apos;re a café owner, office manager, or just someone who takes
            their morning cup seriously — we&apos;d love to hear from you.
          </p>
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s",
          }}
        >
          {/* Contact details */}
          <div className="space-y-8">
            <div>
              <h3
                className="font-display text-text-primary mb-6"
                style={{ fontSize: "1.5rem", fontWeight: 400 }}
              >
                Get in Touch
              </h3>
            </div>

            {[
              {
                label: "Phone",
                value: "(801) 974-4300",
                href: "tel:8019744300",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 11.5 19.79 19.79 0 01.07 2.94 2 2 0 012.03 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 8.08a16 16 0 006.29 6.29l1.42-1.42a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                ),
              },
              {
                label: "Email",
                value: "sales@starmountainroasters.com",
                href: "mailto:sales@starmountainroasters.com",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                ),
              },
              {
                label: "Address",
                value: "2001 South 3480 West\nSalt Lake City, UT 84104",
                href: "https://maps.google.com/?q=2001+South+3480+West+Salt+Lake+City+UT+84104",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                ),
              },
            ].map(({ label, value, href, icon }) => (
              <div key={label} className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 w-10 h-10 flex items-center justify-center mt-0.5"
                  style={{ border: "1px solid var(--border-warm)", color: "var(--accent-amber)" }}
                >
                  {icon}
                </div>
                <div>
                  <p
                    className="font-body text-text-muted text-xs tracking-widest uppercase mb-1"
                    style={{ letterSpacing: "0.15em" }}
                  >
                    {label}
                  </p>
                  <a
                    href={href}
                    target={label === "Address" ? "_blank" : undefined}
                    rel={label === "Address" ? "noopener noreferrer" : undefined}
                    className="font-body text-text-primary hover:text-accent-amber transition-colors duration-200 whitespace-pre-line"
                    style={{ fontSize: "0.95rem", lineHeight: 1.6 }}
                  >
                    {value}
                  </a>
                </div>
              </div>
            ))}

            {/* DBA note */}
            <p
              className="font-body text-text-muted text-sm pt-4"
              style={{ borderTop: "1px solid var(--border-warm)", lineHeight: 1.6, opacity: 0.7 }}
            >
              Starnes Distributing Inc. · dba Star Mountain Roasters
            </p>
          </div>

          {/* Message form */}
          <div>
            {submitted ? (
              <div
                className="h-full flex flex-col items-center justify-center text-center py-12"
                style={{ border: "1px solid var(--border-warm)" }}
              >
                <div
                  className="font-display text-accent-amber mb-4"
                  style={{ fontSize: "3rem", lineHeight: 1 }}
                >
                  ✓
                </div>
                <h4
                  className="font-display text-text-primary mb-2"
                  style={{ fontSize: "1.4rem" }}
                >
                  Message Sent
                </h4>
                <p className="font-body text-text-muted" style={{ fontSize: "0.9rem" }}>
                  We&apos;ll be in touch soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { id: "name",    label: "Your Name",    type: "text",  placeholder: "Sam Starnes" },
                  { id: "email",   label: "Email Address", type: "email", placeholder: "sam@example.com" },
                  { id: "company", label: "Company (optional)", type: "text", placeholder: "Your café or business" },
                ].map(({ id, label, type, placeholder }) => (
                  <div key={id}>
                    <label
                      htmlFor={id}
                      className="block font-body text-text-muted text-xs tracking-widest uppercase mb-2"
                      style={{ letterSpacing: "0.15em" }}
                    >
                      {label}
                    </label>
                    <input
                      id={id}
                      type={type}
                      placeholder={placeholder}
                      className="w-full font-body text-text-primary placeholder-text-muted outline-none transition-all duration-200 px-4 py-3"
                      style={{
                        background: "var(--bg-card)",
                        border: "1px solid var(--border-warm)",
                        fontSize: "0.95rem",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "var(--accent-amber)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--border-warm)")}
                    />
                  </div>
                ))}

                {/* Message textarea */}
                <div>
                  <label
                    htmlFor="message"
                    className="block font-body text-text-muted text-xs tracking-widest uppercase mb-2"
                    style={{ letterSpacing: "0.15em" }}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us what you're looking for — wholesale pricing, custom roasts, equipment..."
                    className="w-full font-body text-text-primary placeholder-text-muted outline-none transition-all duration-200 px-4 py-3 resize-none"
                    style={{
                      background: "var(--bg-card)",
                      border: "1px solid var(--border-warm)",
                      fontSize: "0.95rem",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--accent-amber)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border-warm)")}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full font-body text-sm tracking-widest uppercase py-4 transition-all duration-300 relative overflow-hidden group"
                  style={{
                    background: "var(--accent-amber)",
                    color: "var(--bg-deep)",
                    letterSpacing: "0.2em",
                  }}
                >
                  <span className="relative z-10 font-medium">Send Message</span>
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "var(--accent-gold)" }}
                  />
                </button>

                <p className="font-body text-text-muted text-xs text-center" style={{ opacity: 0.5 }}>
                  This is a UI-only pitch site — form does not submit.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
