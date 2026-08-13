/*
 * Services Section — Neo-Singularity Holdings Limited
 * ====================================================
 * Spec: Asymmetric Bento Grid — NEVER 3 equal columns
 * Background: #F8FAFC (light alternating section)
 * Cards: varied sizes (1x1, 2x1 wide, 1x1 tall)
 * Row 1: 3 equal-height cards
 * Row 2: 1 wide (2fr) + 1 narrow (1fr) — asymmetric
 * Icon: simple geometric, 24-32px
 * Title: Title 2, 24px, -0.01em
 * Description: Body, 16px
 */

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Globe, BarChart3, Cpu, Users } from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; color?: string }>> = {
  Globe,
  BarChart3,
  Cpu,
  Users,
};

// Teal accent colors per service (VI brand: teal #00C4A7 as accent)
const SERVICE_ACCENTS: Record<string, string> = {
  "cross-border": "#00C4A7",
  consulting: "#0A1628",
  technology: "#00C4A7",
  labor: "#0A1628",
};

function useScrollVisible(threshold = 0.15) {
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

export default function ServicesSection() {
  const { t, lang } = useLanguage();
  const { ref, visible } = useScrollVisible();

  const items = t.services.items;

  return (
    <section
      id="services"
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
          <p className="ns-section-eyebrow">{t.services.eyebrow}</p>
          <h2 className="ns-display-2" style={{ marginBottom: "16px" }}>
            {t.services.title}
          </h2>
          <p
            className="ns-body-lg"
            style={{ maxWidth: "560px", color: "#64748B" }}
          >
            {t.services.description}
          </p>
        </div>

        {/* BENTO GRID — Asymmetric (spec requirement) */}
        {/* Row 1: 3 cards equal height */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
            marginBottom: "16px",
          }}
          className="services-row-1"
        >
          {items.slice(0, 3).map((item, i) => {
            const Icon = ICON_MAP[item.icon];
            const accent = SERVICE_ACCENTS[item.id];
            return (
              <div
                key={item.id}
                className="ns-card-service"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(24px)",
                  transition: `opacity 400ms cubic-bezier(0.23,1,0.32,1) ${i * 100 + 100}ms, transform 400ms cubic-bezier(0.23,1,0.32,1) ${i * 100 + 100}ms`,
                }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "4px",
                    backgroundColor: accent === "#00C4A7" ? "rgba(0,196,167,0.1)" : "rgba(10,22,40,0.06)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "20px",
                    flexShrink: 0,
                  }}
                >
                  {Icon && (
                    <Icon
                      size={22}
                      strokeWidth={1.5}
                      color={accent}
                    />
                  )}
                </div>

                {/* Title */}
                <h3
                  className="ns-title-2"
                  style={{ marginBottom: "10px", color: "#0A1628" }}
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p
                  className="ns-body"
                  style={{ color: "#64748B", marginBottom: "20px", flex: 1 }}
                >
                  {item.description}
                </p>

               {/* Learn more link */}
               <a
                  href={item.id === "technology" ? "https://ctpw.business" : item.id === "cross-border" ? "/services/cross-border" : item.id === "consulting" ? "/services/consulting" : item.id === "labor" ? "/services/hk-labor" : "#contact"}
                  target={item.id === "technology" ? "_blank" : undefined}
                  rel={item.id === "technology" ? "noopener noreferrer" : undefined}
                  className="ns-btn-tertiary"
                  style={{ color: accent, fontSize: "13px", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "6px", transition: "gap 200ms cubic-bezier(0.23,1,0.32,1)" }}
                  onMouseEnter={e => { e.currentTarget.style.gap = "10px"; }}
                  onMouseLeave={e => { e.currentTarget.style.gap = "6px"; }}
                >
                  {t.services.learnMore}
                  {item.id === "technology" ? (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 8.5V11a1 1 0 01-1 1H3a1 1 0 01-1-1V4a1 1 0 011-1h2.5M8 2h4v4M6 8l6-6" />
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 7h10M8 3l4 4-4 4" />
                    </svg>
                  )}
                </a>
              </div>
            );
          })}
        </div>

        {/* Row 2: ASYMMETRIC — 1 wide card (2fr) + 1 narrow card (1fr) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "16px",
          }}
          className="services-row-2"
        >
          {/* Wide card (2fr) — 4th service with extra content */}
          {items[3] && (() => {
            const item = items[3];
            const Icon = ICON_MAP[item.icon];
            const accent = SERVICE_ACCENTS[item.id];
            return (
              <div
                key={item.id}
                className="ns-card-service"
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: "32px",
                  alignItems: "flex-start",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(24px)",
                  transition: "opacity 400ms cubic-bezier(0.23,1,0.32,1) 400ms, transform 400ms cubic-bezier(0.23,1,0.32,1) 400ms",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "4px",
                      backgroundColor: "rgba(10,22,40,0.06)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "20px",
                    }}
                  >
                    {Icon && (
                      <Icon size={22} strokeWidth={1.5} color={accent} />
                    )}
                  </div>
                  <h3 className="ns-title-2" style={{ marginBottom: "10px", color: "#0A1628" }}>
                    {item.title}
                  </h3>
                  <p className="ns-body" style={{ color: "#64748B", marginBottom: "20px" }}>
                    {item.description}
                  </p>
                  <a href="/services/hk-labor" className="ns-btn-tertiary" style={{ color: accent, fontSize: "13px", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    {t.services.learnMore}
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2 7h10M8 3l4 4-4 4" />
                    </svg>
                  </a>
                </div>

                {/* Right side: key features list */}
                <div
                  style={{
                    flexShrink: 0,
                    width: "200px",
                    borderLeft: "1px solid #E2E8F0",
                    paddingLeft: "24px",
                  }}
                  className="hidden md:block"
                >
                  <p style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#94A3B8", marginBottom: "12px" }}>
                    {lang === "en" ? "Service Scope" : lang === "zh-CN" ? "服务范围" : "服務範圍"}
                  </p>
                  {["外勞輸入計劃", "內地人才招聘", "勞工合規諮詢", "薪酬福利設計"].map((feat) => (
                    <div
                      key={feat}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "6px 0",
                        borderBottom: "1px solid #F1F5F9",
                        fontSize: "13px",
                        color: "#475569",
                      }}
                    >
                      <div style={{ width: "4px", height: "4px", borderRadius: "50%", backgroundColor: "#00C4A7", flexShrink: 0 }} />
                      {feat}
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* Narrow card (1fr) — "More services coming" placeholder */}
          <div
            className="ns-card-service"
            style={{
              background: "linear-gradient(135deg, #0A1628 0%, #1E293B 100%)",
              border: "none",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 400ms cubic-bezier(0.23,1,0.32,1) 500ms, transform 400ms cubic-bezier(0.23,1,0.32,1) 500ms",
            }}
          >
            {/* Top: teal accent */}
            <div
              style={{
                width: "32px",
                height: "2px",
                backgroundColor: "#00C4A7",
                marginBottom: "20px",
              }}
            />

            <div>
              <h3
                className="ns-title-2"
                style={{ color: "#FFFFFF", marginBottom: "10px" }}
              >
                {lang === "en" ? "More Services" : lang === "zh-CN" ? "更多服务" : "更多服務"}
              </h3>
              <p style={{ fontSize: "14px", color: "#94A3B8", lineHeight: 1.6 }}>
                {lang === "en" ? "Additional service lines are being added. Contact us to discuss your specific needs." : lang === "zh-CN" ? "更多服务板块持续扩展中，欢迎联系我们讨论您的具体需求。" : "更多服務板塊持續擴展中，歡迎聯絡我們討論您的具體需求。"}
              </p>
            </div>

            <a
              href="#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                color: "#00C4A7",
                fontSize: "13px",
                fontWeight: 600,
                textDecoration: "none",
                marginTop: "24px",
              }}
            >
              {t.nav.cta}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 7h10M8 3l4 4-4 4" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .services-row-1 {
            grid-template-columns: 1fr !important;
          }
          .services-row-2 {
            grid-template-columns: 1fr !important;
          }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .services-row-1 {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
