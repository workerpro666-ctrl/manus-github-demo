import { useEffect, useState } from "react";
import { useLanguage, type Lang } from "@/contexts/LanguageContext";
import { Link, useLocation } from "wouter";

const LOGO_HORIZONTAL = "/manus-storage/logo_horizontal_cropped_592a47fe.png";

const LANG_LABELS: Record<Lang, string> = {
  "zh-TW": "繁",
  "zh-CN": "簡",
  en: "EN",
};

const LANG_ORDER: Lang[] = ["zh-TW", "zh-CN", "en"];

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [location] = useLocation();
  const isHome = location === "/";

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (isDesktop) setMobileOpen(false);
  }, [isDesktop]);

  const navLinks = [
    { label: t.nav.services, href: isHome ? "#services" : "/#services" },
    { label: t.nav.about, href: "/about" },
    {
      label: lang === "zh-TW" ? "搵得迅勞務" : lang === "zh-CN" ? "搵得迅劳务" : "FindGetFast",
      href: "/services/hk-labor",
    },
    { label: t.nav.insights, href: isHome ? "#insights" : "/#insights" },
    { label: t.nav.contact, href: isHome ? "#contact" : "/#contact" },
  ];

  const isAnchor = (href: string) => href.includes("#");
  const isCurrentRoute = (href: string) => !isAnchor(href) && location === href;
  const linkStyle = {
    fontSize: "15px",
    fontWeight: 500,
    color: "#334155",
    textDecoration: "none",
    letterSpacing: "0",
    transition: "color 160ms ease",
    whiteSpace: "nowrap" as const,
  };
  const mobileLinkStyle = {
    ...linkStyle,
    fontSize: "16px",
    color: "#0A1628",
    padding: "14px 0",
    borderBottom: "1px solid #F1F5F9",
    display: "block",
  };

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: "#FFFFFF",
        boxShadow: "0 1px 2px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.03)",
      }}
    >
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
        <Link
          href="/"
          onClick={closeMobileMenu}
          style={{ display: "flex", alignItems: "center", flexShrink: 0, textDecoration: "none" }}
          aria-label="Neo-Singularity Holdings Limited home"
        >
          <img
            src={LOGO_HORIZONTAL}
            alt="Neo-Singularity Holdings Limited"
            style={{ height: "40px", width: "auto", objectFit: "contain", maxWidth: isDesktop ? "200px" : "160px", display: "block" }}
          />
        </Link>

        {isDesktop && (
          <nav aria-label="Main navigation" style={{ display: "flex", alignItems: "center", gap: "28px", flex: 1, justifyContent: "center" }}>
            {navLinks.map((link) =>
              isAnchor(link.href) ? (
                <a
                  key={link.href}
                  href={link.href}
                  style={linkStyle}
                  onMouseEnter={(event) => { event.currentTarget.style.color = "#0A1628"; }}
                  onMouseLeave={(event) => { event.currentTarget.style.color = "#334155"; }}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isCurrentRoute(link.href) ? "page" : undefined}
                  style={{ ...linkStyle, color: isCurrentRoute(link.href) ? "#0A1628" : "#334155" }}
                  onMouseEnter={(event) => { event.currentTarget.style.color = "#0A1628"; }}
                  onMouseLeave={(event) => { event.currentTarget.style.color = isCurrentRoute(link.href) ? "#0A1628" : "#334155"; }}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexShrink: 0 }}>
          {isDesktop && (
            <div role="group" aria-label="Language" style={{ display: "flex", alignItems: "center", gap: "2px", background: "#F1F5F9", borderRadius: "4px", padding: "3px" }}>
              {LANG_ORDER.map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-label={`Switch to ${l}`}
                  aria-pressed={lang === l}
                  style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.02em", padding: "4px 10px", minWidth: "40px", minHeight: "44px", borderRadius: "3px", border: "none", cursor: "pointer", transition: "background 150ms ease, color 150ms ease", backgroundColor: lang === l ? "#0A1628" : "transparent", color: lang === l ? "#FFFFFF" : "#64748B" }}
                >
                  {LANG_LABELS[l]}
                </button>
              ))}
            </div>
          )}

          {isDesktop && (
            <a href={isHome ? "#contact" : "/#contact"} className="ns-btn-primary" style={{ padding: "10px 20px", fontSize: "14px", whiteSpace: "nowrap" }}>
              {t.nav.cta}
            </a>
          )}

          {!isDesktop && (
            <button
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-controls="mobile-navigation"
              aria-expanded={mobileOpen}
              style={{ background: "none", border: "none", padding: "10px", minWidth: "44px", minHeight: "44px", cursor: "pointer", color: "#0A1628", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {mobileOpen ? <><line x1="4" y1="4" x2="20" y2="20" /><line x1="20" y1="4" x2="4" y2="20" /></> : <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>}
              </svg>
            </button>
          )}
        </div>
      </div>

      {mobileOpen && !isDesktop && (
        <div id="mobile-navigation" role="dialog" aria-label="Mobile navigation" style={{ position: "absolute", top: "72px", left: 0, right: 0, backgroundColor: "#FFFFFF", borderTop: "1px solid #E2E8F0", boxShadow: "0 8px 24px rgba(0,0,0,0.10)", zIndex: 99 }}>
          <nav aria-label="Mobile main navigation" style={{ padding: "8px 24px 0", display: "flex", flexDirection: "column" }}>
            {navLinks.map((link) =>
              isAnchor(link.href) ? (
                <a key={link.href} href={link.href} onClick={closeMobileMenu} style={mobileLinkStyle}>
                  {link.label}
                </a>
              ) : (
                <Link key={link.href} href={link.href} onClick={closeMobileMenu} aria-current={isCurrentRoute(link.href) ? "page" : undefined} style={{ ...mobileLinkStyle, fontWeight: isCurrentRoute(link.href) ? 700 : 500 }}>
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <div style={{ padding: "20px 24px 28px", display: "flex", alignItems: "center", gap: "12px" }}>
            <div role="group" aria-label="Language" style={{ display: "flex", alignItems: "center", gap: "2px", background: "#F1F5F9", borderRadius: "4px", padding: "3px" }}>
              {LANG_ORDER.map((l) => (
                <button key={l} onClick={() => setLang(l)} aria-label={`Switch to ${l}`} aria-pressed={lang === l} style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.02em", padding: "6px 14px", minWidth: "44px", minHeight: "44px", borderRadius: "3px", border: "none", cursor: "pointer", backgroundColor: lang === l ? "#0A1628" : "transparent", color: lang === l ? "#FFFFFF" : "#64748B", transition: "background 150ms ease, color 150ms ease" }}>
                  {LANG_LABELS[l]}
                </button>
              ))}
            </div>
            <a href={isHome ? "#contact" : "/#contact"} className="ns-btn-primary" style={{ padding: "10px 20px", minHeight: "44px", fontSize: "14px", flex: 1, textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center" }} onClick={closeMobileMenu}>
              {t.nav.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

// Brief inference: this is an existing enterprise B2B navigation redesign for business decision-makers, with a restrained Swiss Modernism 2.0 language and the Neo-Singularity VI system as a hard constraint.
// Dials: DESIGN_VARIANCE 5 / MOTION_INTENSITY 3 / VISUAL_DENSITY 5.
