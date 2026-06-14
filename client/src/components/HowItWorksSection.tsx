/*
 * How It Works Section — Neo-Singularity Holdings Limited
 * ========================================================
 * Spec: 3-4 step cards, horizontal row desktop / vertical stack mobile
 * Background: #FFFFFF (alternating with services #F8FAFC)
 * Step number: large, muted — VI silver grey
 * Teal accent line between steps
 */

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

function useScrollVisible(threshold = 0.1) {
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

export default function HowItWorksSection() {
  const { t } = useLanguage();
  const { ref, visible } = useScrollVisible();

  return (
    <section
      id="about"
      style={{ backgroundColor: "#FFFFFF" }}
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
          <p className="ns-section-eyebrow">{t.howItWorks.eyebrow}</p>
          <h2 className="ns-display-2" style={{ marginBottom: "16px" }}>
            {t.howItWorks.title}
          </h2>
          <p className="ns-body-lg" style={{ maxWidth: "520px", color: "#64748B" }}>
            {t.howItWorks.description}
          </p>
        </div>

        {/* Steps grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "0",
            position: "relative",
          }}
          className="steps-grid"
        >
          {/* Connecting line (desktop only) */}
          <div
            style={{
              position: "absolute",
              top: "32px",
              left: "calc(12.5% + 16px)",
              right: "calc(12.5% + 16px)",
              height: "1px",
              backgroundColor: "#E2E8F0",
              zIndex: 0,
            }}
            className="hidden md:block"
            aria-hidden="true"
          />

          {t.howItWorks.steps.map((step, i) => (
            <div
              key={step.number}
              style={{
                padding: "0 24px 0 0",
                position: "relative",
                zIndex: 1,
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(24px)",
                transition: `opacity 400ms cubic-bezier(0.23,1,0.32,1) ${i * 120 + 100}ms, transform 400ms cubic-bezier(0.23,1,0.32,1) ${i * 120 + 100}ms`,
              }}
            >
              {/* Step number circle */}
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  backgroundColor: i === 0 ? "#0A1628" : "#FFFFFF",
                  border: `2px solid ${i === 0 ? "#0A1628" : "#E2E8F0"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "24px",
                  position: "relative",
                  zIndex: 2,
                }}
              >
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    letterSpacing: "0.02em",
                    color: i === 0 ? "#FFFFFF" : "#94A3B8",
                  }}
                >
                  {step.number}
                </span>
              </div>

              {/* Teal accent on active step */}
              {i === 0 && (
                <div
                  style={{
                    width: "24px",
                    height: "2px",
                    backgroundColor: "#00C4A7",
                    marginBottom: "12px",
                  }}
                />
              )}

              {/* Step title */}
              <h3
                className="ns-title-3"
                style={{
                  marginBottom: "10px",
                  color: "#0A1628",
                  marginTop: i === 0 ? "0" : "14px",
                }}
              >
                {step.title}
              </h3>

              {/* Step description */}
              <p
                className="ns-body"
                style={{ color: "#64748B", lineHeight: 1.65 }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .steps-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .steps-grid > div {
            padding-right: 0 !important;
            padding-left: 16px !important;
            border-left: 2px solid #E2E8F0;
          }
          .steps-grid > div:first-child {
            border-left-color: #00C4A7 !important;
          }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .steps-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </section>
  );
}
