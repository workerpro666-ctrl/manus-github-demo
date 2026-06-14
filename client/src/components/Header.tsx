/*
 * Header — Neo-Singularity Holdings Limited
 * ==========================================
 * Spec: 72px height, white bg, subtle bottom shadow
 * Layout: Logo left | Nav center | CTA + Lang right
 * Sticky on scroll, transparent → white transition
 * No centered hero text — this is a nav, not a hero
 */

import { useEffect, useState } from "react";
import { useLanguage, type Lang } from "@/contexts/LanguageContext";

const LOGO_HORIZONTAL = "/manus-storage/logo_horizontal_cropped_592a47fe.png";

const LANG_LABELS: Record<Lang, string> = {
  "zh-TW": "繁",
  "zh-CN": "簡",
  en: "EN",
};

const LANG_ORDER: Lang[] = ["zh-TW", "zh-CN", "en"];

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: t.nav.services, href: "#services" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.insights, href: "#insights" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: "72px",
        backgroundColor: "#FFFFFF",
        boxShadow: scrolled
          ? "0 1px 2px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.03)"
          : "0 1px 2px rgba(0,0,0,0.04)",
        transition: "box-shadow 200ms ease",
      }}
    >
      <div
        className="ns-container"
        style={{
          height: "72px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",
        }}
      >
        {/* Logo — left */}
        <a
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            flexShrink: 0,
            textDecoration: "none",
          }}
          aria-label="Neo-Singularity Holdings Limited"
        >
          <img
            src={LOGO_HORIZONTAL}
            alt="Neo-Singularity Holdings Limited"
            style={{ height: "48px", width: "auto", objectFit: "contain", maxWidth: "220px" }}
          />
        </a>

        {/* Nav — center (desktop only) */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "32px",
            flex: 1,
            justifyContent: "center",
          }}
          className="hidden md:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                fontSize: "15px",
                fontWeight: 500,
                color: "#334155",
                textDecoration: "none",
                letterSpacing: "0",
                transition: "color 200ms ease",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "#0A1628")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "#334155")
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Lang switcher + CTA */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            flexShrink: 0,
          }}
        >
          {/* Language switcher */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "2px",
              background: "#F1F5F9",
              borderRadius: "4px",
              padding: "3px",
            }}
            className="hidden sm:flex"
          >
            {LANG_ORDER.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.02em",
                  padding: "4px 10px",
                  borderRadius: "3px",
                  border: "none",
                  cursor: "pointer",
                  transition: "background 150ms ease, color 150ms ease",
                  backgroundColor: lang === l ? "#0A1628" : "transparent",
                  color: lang === l ? "#FFFFFF" : "#64748B",
                }}
                aria-label={`Switch to ${l}`}
                aria-pressed={lang === l}
              >
                {LANG_LABELS[l]}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <a
            href="#contact"
            className="ns-btn-primary hidden sm:inline-flex"
            style={{ padding: "10px 20px", fontSize: "14px" }}
          >
            {t.nav.cta}
          </a>

          {/* Mobile hamburger */}
          <button
            className="flex md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              background: "none",
              border: "none",
              padding: "8px",
              cursor: "pointer",
              color: "#0A1628",
            }}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {mobileOpen ? (
                <>
                  <line x1="4" y1="4" x2="18" y2="18" />
                  <line x1="18" y1="4" x2="4" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="19" y2="6" />
                  <line x1="3" y1="11" x2="19" y2="11" />
                  <line x1="3" y1="16" x2="19" y2="16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          style={{
            position: "absolute",
            top: "72px",
            left: 0,
            right: 0,
            backgroundColor: "#FFFFFF",
            borderTop: "1px solid #E2E8F0",
            boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
            padding: "16px 20px 24px",
            zIndex: 99,
          }}
        >
          <nav style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  fontSize: "16px",
                  fontWeight: 500,
                  color: "#0A1628",
                  textDecoration: "none",
                  padding: "12px 0",
                  borderBottom: "1px solid #F1F5F9",
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile lang + CTA */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginTop: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "2px",
                background: "#F1F5F9",
                borderRadius: "4px",
                padding: "3px",
              }}
            >
              {LANG_ORDER.map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "0.02em",
                    padding: "5px 12px",
                    borderRadius: "3px",
                    border: "none",
                    cursor: "pointer",
                    backgroundColor: lang === l ? "#0A1628" : "transparent",
                    color: lang === l ? "#FFFFFF" : "#64748B",
                  }}
                >
                  {LANG_LABELS[l]}
                </button>
              ))}
            </div>
            <a
              href="#contact"
              className="ns-btn-primary"
              style={{ padding: "10px 20px", fontSize: "14px", flex: 1, justifyContent: "center" }}
              onClick={() => setMobileOpen(false)}
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
