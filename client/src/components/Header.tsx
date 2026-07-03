/*
 * Header — Neo-Singularity Holdings Limited
 * ==========================================
 * Spec: 72px height, white bg, subtle bottom shadow
 * Layout: Logo left | Nav center | CTA + Lang right
 * Sticky on scroll, transparent → white transition
 * Responsive: Desktop (≥1024px) full nav | <1024px hamburger menu
 * No centered hero text — this is a nav, not a hero
 */

import { useEffect, useState } from "react";
import { useLanguage, type Lang } from "@/contexts/LanguageContext";
import { Link } from "wouter";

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
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    if (isDesktop) setMobileOpen(false);
  }, [isDesktop]);

  const navLinks = [
    { label: t.nav.services, href: "#services" },
    { label: t.nav.about, href: "/about" },
    { label: lang === "zh-TW" ? "香港勞工服務" : lang === "zh-CN" ? "香港劳工服务" : "HK Labor", href: "/services/hk-labor" },
    { label: t.nav.insights, href: "#insights" },
    { label: t.nav.contact, href: "#contact" },
  ];

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("#")) {
      // anchor scroll
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: "#FFFFFF",
        boxShadow: scrolled
          ? "0 1px 2px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.03)"
          : "0 1px 2px rgba(0,0,0,0.04)",
        transition: "box-shadow 200ms ease",
      }}
    >
      {/* Main bar */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
          height: "72px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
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
            style={{
              height: "40px",
              width: "auto",
              objectFit: "contain",
              maxWidth: isDesktop ? "200px" : "160px",
              display: "block",
            }}
          />
        </a>

        {/* Nav — center (desktop ≥1024px only) */}
        {isDesktop && (
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "28px",
              flex: 1,
              justifyContent: "center",
            }}
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              link.href.startsWith("/") ? (
                <Link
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
                </Link>
              ) : (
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
              )
            ))}
          </nav>
        )}

        {/* Right: Lang switcher + CTA (desktop) | Hamburger (mobile) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexShrink: 0,
          }}
        >
          {/* Language switcher — desktop only */}
          {isDesktop && (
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
          )}

          {/* CTA Button — desktop only */}
          {isDesktop && (
            <a
              href="#contact"
              className="ns-btn-primary"
              style={{ padding: "10px 20px", fontSize: "14px", whiteSpace: "nowrap" }}
            >
              {t.nav.cta}
            </a>
          )}

          {/* Hamburger — mobile/tablet (<1024px) */}
          {!isDesktop && (
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                background: "none",
                border: "none",
                padding: "8px",
                cursor: "pointer",
                color: "#0A1628",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {mobileOpen ? (
                  <>
                    <line x1="4" y1="4" x2="20" y2="20" />
                    <line x1="20" y1="4" x2="4" y2="20" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Mobile/Tablet dropdown menu */}
      {mobileOpen && !isDesktop && (
        <div
          style={{
            position: "absolute",
            top: "72px",
            left: 0,
            right: 0,
            backgroundColor: "#FFFFFF",
            borderTop: "1px solid #E2E8F0",
            boxShadow: "0 8px 24px rgba(0,0,0,0.10)",
            zIndex: 99,
          }}
        >
          {/* Nav links */}
          <nav
            style={{
              padding: "8px 24px 0",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {navLinks.map((link) =>
              link.href.startsWith("/") ? (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontSize: "16px",
                    fontWeight: 500,
                    color: "#0A1628",
                    textDecoration: "none",
                    padding: "14px 0",
                    borderBottom: "1px solid #F1F5F9",
                    display: "block",
                  }}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  style={{
                    fontSize: "16px",
                    fontWeight: 500,
                    color: "#0A1628",
                    textDecoration: "none",
                    padding: "14px 0",
                    borderBottom: "1px solid #F1F5F9",
                    display: "block",
                  }}
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          {/* Language switcher + CTA in mobile menu */}
          <div
            style={{
              padding: "20px 24px 28px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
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
                    padding: "6px 14px",
                    borderRadius: "3px",
                    border: "none",
                    cursor: "pointer",
                    backgroundColor: lang === l ? "#0A1628" : "transparent",
                    color: lang === l ? "#FFFFFF" : "#64748B",
                    transition: "background 150ms ease, color 150ms ease",
                  }}
                  aria-label={`Switch to ${l}`}
                  aria-pressed={lang === l}
                >
                  {LANG_LABELS[l]}
                </button>
              ))}
            </div>
            <a
              href="#contact"
              className="ns-btn-primary"
              style={{
                padding: "10px 20px",
                fontSize: "14px",
                flex: 1,
                textAlign: "center",
                display: "block",
              }}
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
