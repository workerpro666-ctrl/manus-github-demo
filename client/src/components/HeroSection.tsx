/*
 * Hero Section — Neo-Singularity Holdings Limited
 * ================================================
 * MANDATORY: Asymmetric layout — left 60% text, right 40% visual
 * NO centered hero text (spec rule #1 anti-AI-slop)
 * Background: #FFFFFF (spec: Hero = white)
 * Headline: Display 1, 64px, -0.02em letter-spacing
 * Visual right: Geometric gradient using VI brand colors
 */

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

// VI brand colors for the right-side visual
const VISUAL_GRADIENT = `
  radial-gradient(ellipse at 30% 50%, rgba(0, 196, 167, 0.15) 0%, transparent 60%),
  radial-gradient(ellipse at 80% 20%, rgba(10, 22, 40, 0.08) 0%, transparent 50%),
  radial-gradient(ellipse at 60% 80%, rgba(160, 174, 192, 0.2) 0%, transparent 50%),
  linear-gradient(135deg, #F0F4F8 0%, #E8EEF4 40%, #F4F8FB 100%)
`;

// Hexagon SVG matching VI brand mark geometry
function HexagonVisual() {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "460px",
      }}
    >
      {/* Background gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: VISUAL_GRADIENT,
          borderRadius: "8px",
        }}
      />

      {/* Geometric pattern — hexagonal grid (VI brand motif) */}
      <svg
        viewBox="0 0 400 400"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0.06,
        }}
        aria-hidden="true"
      >
        {/* Hexagon grid pattern */}
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2, 3].map((col) => {
            const x = col * 90 + (row % 2 === 0 ? 0 : 45);
            const y = row * 78;
            const pts = Array.from({ length: 6 }, (_, i) => {
              const angle = (Math.PI / 3) * i - Math.PI / 6;
              return `${x + 38 * Math.cos(angle)},${y + 38 * Math.sin(angle)}`;
            }).join(" ");
            return (
              <polygon
                key={`${row}-${col}`}
                points={pts}
                fill="none"
                stroke="#0A1628"
                strokeWidth="1"
              />
            );
          })
        )}
      </svg>

      {/* Central brand mark area */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
        }}
      >
        {/* Large hexagon with star */}
        <svg
          viewBox="0 0 200 220"
          width="200"
          height="220"
          aria-hidden="true"
        >
          {/* Outer hexagon */}
          <polygon
            points="100,10 178,55 178,145 100,190 22,145 22,55"
            fill="none"
            stroke="#A0AEC0"
            strokeWidth="2"
          />
          {/* Inner hexagon */}
          <polygon
            points="100,28 162,63 162,133 100,168 38,133 38,63"
            fill="none"
            stroke="#0A1628"
            strokeWidth="1"
            opacity="0.3"
          />
          {/* 8-point star (VI brand mark) */}
          <g transform="translate(100, 100)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const x2 = Math.cos(rad) * 55;
              const y2 = Math.sin(rad) * 55;
              const isMain = i % 2 === 0;
              return (
                <line
                  key={angle}
                  x1="0"
                  y1="0"
                  x2={x2}
                  y2={y2}
                  stroke={isMain ? "#0A1628" : "#A0AEC0"}
                  strokeWidth={isMain ? "2.5" : "1.5"}
                  opacity={isMain ? 0.8 : 0.5}
                />
              );
            })}
            <circle cx="0" cy="0" r="6" fill="#0A1628" opacity="0.9" />
          </g>
          {/* Top teal dot (VI brand) */}
          <circle cx="100" cy="18" r="5" fill="#00C4A7" />
          {/* Bottom teal dot (VI brand) */}
          <circle cx="100" cy="182" r="5" fill="#00C4A7" />
        </svg>

        {/* Stats preview cards */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {[
            { value: "200+", label: "企業客戶" },
            { value: "5", label: "服務市場" },
          ].map((stat) => (
            <div
              key={stat.value}
              style={{
                background: "rgba(255,255,255,0.9)",
                border: "1px solid #E2E8F0",
                borderRadius: "8px",
                padding: "12px 20px",
                textAlign: "center",
                backdropFilter: "blur(8px)",
              }}
            >
              <div
                style={{
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#0A1628",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.2,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#64748B",
                  marginTop: "2px",
                  fontWeight: 500,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    // Fade in on page load (spec: hero text fades in on load)
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setReduceMotion(mediaQuery.matches);
    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  return (
    <section
      ref={ref}
      id="hero"
      style={{
        backgroundColor: "#FFFFFF",
        paddingTop: "144px", // 72px header + 72px section padding
        paddingBottom: "72px",
      }}
    >
      <div className="ns-container">
        {/* ASYMMETRIC LAYOUT: 60% left text, 40% right visual */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "48px",
            alignItems: "center",
          }}
          className="hero-grid"
        >
          {/* LEFT COLUMN: 60% — text content */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 500ms cubic-bezier(0.23,1,0.32,1), transform 500ms cubic-bezier(0.23,1,0.32,1)",
            }}
          >
            {/* Trust badge */}
            <div style={{ marginBottom: "24px" }}>
              <span className="ns-badge ns-badge-dot">
                {t.hero.badge}
              </span>
            </div>

            {/* Headline — Display 1, 64px, -0.02em (spec) */}
            <h1
              className="ns-display-1 ns-hero-headline"
              style={{ marginBottom: "20px", color: "#0A1628", maxHeight: "2.3em", overflow: "hidden" }}
            >
              {t.hero.headline.map((line, i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0)" : "translateY(16px)",
                    transition: `opacity 500ms cubic-bezier(0.23,1,0.32,1) ${i * 80 + 100}ms, transform 500ms cubic-bezier(0.23,1,0.32,1) ${i * 80 + 100}ms`,
                  }}
                >
                  {line}
                </span>
              ))}
            </h1>

            {/* Teal accent line (VI brand element) */}
            <span
              className="ns-teal-line"
              style={{
                opacity: visible ? 1 : 0,
                transition: "opacity 400ms ease 300ms",
              }}
            />

            {/* Subheadline — Body Large, 18px */}
            <p
              className="ns-body-lg"
              style={{
                marginBottom: "36px",
                maxWidth: "520px",
                color: "#475569",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(12px)",
                transition: "opacity 500ms cubic-bezier(0.23,1,0.32,1) 250ms, transform 500ms cubic-bezier(0.23,1,0.32,1) 250ms",
              }}
            >
              {t.hero.subheadline}
            </p>

            {/* CTA group: Primary + Secondary */}
            <div
              style={{
                display: "flex",
                gap: "16px",
                flexWrap: "wrap",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(12px)",
                transition: "opacity 500ms cubic-bezier(0.23,1,0.32,1) 350ms, transform 500ms cubic-bezier(0.23,1,0.32,1) 350ms",
              }}
            >
              <a href="#contact" className="ns-btn-primary" aria-label={t.hero.ctaPrimary}>
                {t.hero.ctaPrimary}
              </a>
              <a href="#services" className="ns-btn-secondary" aria-label={t.hero.ctaSecondary}>
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: 40% — 15-second enterprise technology promo */}
          <div
            className="hero-visual"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 600ms cubic-bezier(0.23,1,0.32,1) 200ms, transform 600ms cubic-bezier(0.23,1,0.32,1) 200ms",
            }}
          >
            {reduceMotion || videoError ? (
              <HexagonVisual />
            ) : (
              <div
                style={{
                  position: "relative",
                  minHeight: "460px",
                  height: "100%",
                  overflow: "hidden",
                  borderRadius: "8px",
                  background: "#0A1628",
                }}
              >
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  poster="/manus-storage/logo_icon_only_a1b2c3d4.png"
                  onError={() => setVideoError(true)}
                  aria-label="Neo-Singularity enterprise technology promo: cross-border connectivity, strategy, AI transformation, and growth"
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    minHeight: "460px",
                    objectFit: "cover",
                  }}
                >
                  <source src="/manus-storage/neo-singularity-hero_1f65524d.mp4" type="video/mp4" />
                </video>
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    background: "linear-gradient(135deg, rgba(10,22,40,0.08), rgba(0,196,167,0.05))",
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>

        <style>{`
        @media (min-width: 768px) {
          .hero-grid {
            grid-template-columns: 60% 40% !important;
          }
        }
        @media (max-width: 767px) {
          .hero-visual {
            min-height: 280px !important;
          }
          .hero-visual video,
          .hero-visual > div {
            min-height: 280px !important;
          }
        }
      `}</style>
    </section>
  );
}
