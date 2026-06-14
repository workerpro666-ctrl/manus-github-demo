/*
 * Social Proof Section — Neo-Singularity Holdings Limited
 * =========================================================
 * Spec: Stats row — 4 metrics with large numbers
 * Background: #F8FAFC
 * Stats: count up from 0 on scroll (spec animation)
 * Stats Card: white bg, 40px padding, centered text
 */

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

function useScrollVisible(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

// Animated counter hook
function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);

  return count;
}

// Parse stat value to number for animation
function parseStatValue(value: string): { prefix: string; num: number; suffix: string } {
  const match = value.match(/^([^0-9]*)([0-9,]+)([^0-9]*)$/);
  if (!match) return { prefix: "", num: 0, suffix: value };
  return {
    prefix: match[1],
    num: parseInt(match[2].replace(/,/g, ""), 10),
    suffix: match[3],
  };
}

function StatCard({
  stat,
  delay,
  active,
}: {
  stat: { value: string; label: string };
  delay: number;
  active: boolean;
}) {
  const { prefix, num, suffix } = parseStatValue(stat.value);
  const count = useCountUp(num, 1200, active);

  return (
    <div
      className="ns-card-stats"
      style={{
        opacity: active ? 1 : 0,
        transform: active ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 400ms cubic-bezier(0.23,1,0.32,1) ${delay}ms, transform 400ms cubic-bezier(0.23,1,0.32,1) ${delay}ms`,
        border: "1px solid #E2E8F0",
      }}
    >
      {/* Teal top accent */}
      <div
        style={{
          width: "24px",
          height: "2px",
          backgroundColor: "#00C4A7",
          margin: "0 auto 20px",
        }}
      />

      {/* Stat value */}
      <div
        style={{
          fontSize: "clamp(32px, 4vw, 48px)",
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: "#0A1628",
          lineHeight: 1.1,
          marginBottom: "8px",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {prefix}
        {num > 0 ? count.toLocaleString() : stat.value}
        {num > 0 ? suffix : ""}
      </div>

      {/* Label */}
      <p
        style={{
          fontSize: "14px",
          fontWeight: 500,
          color: "#64748B",
          letterSpacing: "0.02em",
          margin: 0,
        }}
      >
        {stat.label}
      </p>
    </div>
  );
}

export default function SocialProofSection() {
  const { t, lang } = useLanguage();
  const { ref, visible } = useScrollVisible();

  return (
    <section
      id="insights"
      style={{ backgroundColor: "#F8FAFC" }}
      className="ns-section"
    >
      <div className="ns-container">
        {/* Section Header */}
        <div
          ref={ref}
          className="ns-section-header"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 400ms cubic-bezier(0.23,1,0.32,1), transform 400ms cubic-bezier(0.23,1,0.32,1)",
          }}
        >
          <p className="ns-section-eyebrow">{t.socialProof.eyebrow}</p>
          <h2 className="ns-display-2">{t.socialProof.title}</h2>
        </div>

        {/* Stats grid — 4 cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "16px",
          }}
          className="stats-grid"
        >
          {t.socialProof.stats.map((stat, i) => (
            <StatCard
              key={stat.label}
              stat={stat}
              delay={i * 100 + 100}
              active={visible}
            />
          ))}
        </div>

        {/* Divider */}
        <div
          style={{
            marginTop: "64px",
            paddingTop: "48px",
            borderTop: "1px solid #E2E8F0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "24px",
            opacity: visible ? 1 : 0,
            transition: "opacity 400ms ease 500ms",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#94A3B8",
                marginBottom: "8px",
              }}
            >
              {lang === "en" ? "Trusted Across Industries" : "跨行業信任"}
            </p>
            <p style={{ fontSize: "15px", color: "#475569", maxWidth: "480px" }}>
              {lang === "en"
                ? "From manufacturing and retail to finance and technology — we serve enterprises across sectors."
                : "從製造業、零售業到金融業和科技業——我們服務跨行業的企業客戶。"}
            </p>
          </div>
          <a href="#contact" className="ns-btn-primary">
            {t.nav.cta}
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
