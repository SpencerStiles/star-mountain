export default function Footer() {
  return (
    <footer
      className="py-12 px-6"
      style={{ background: "var(--bg-deep)", borderTop: "1px solid var(--border-warm)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <p
              className="font-display text-text-primary"
              style={{ fontSize: "1.3rem", fontWeight: 300, letterSpacing: "0.05em" }}
            >
              Star Mountain Roasters
            </p>
            <p
              className="font-body text-text-muted text-xs mt-1"
              style={{ letterSpacing: "0.1em" }}
            >
              2001 S 3480 W · Salt Lake City, UT 84104 · Est. 1994
            </p>
          </div>

          {/* Center bean logo */}
          <div style={{ opacity: 0.3 }}>
            <svg width="24" height="36" viewBox="0 0 40 60" fill="none">
              <ellipse cx="20" cy="30" rx="16" ry="24" fill="#d4a574" />
              <path d="M20 8 Q26 20 26 30 Q26 40 20 52" stroke="#8b5e3c" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </svg>
          </div>

          {/* Right side */}
          <div className="text-center md:text-right">
            <p
              className="font-body text-text-muted text-xs"
              style={{ letterSpacing: "0.08em" }}
            >
              © {new Date().getFullYear()} Star Mountain Roasters · All rights reserved
            </p>
            <p
              className="font-body text-xs mt-1"
              style={{ color: "var(--accent-amber)", opacity: 0.6, letterSpacing: "0.05em" }}
            >
              Site redesign concept by{" "}
              <a
                href="https://spencerstiles.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-100 transition-opacity duration-200 underline underline-offset-2"
              >
                Spencer Stiles
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
