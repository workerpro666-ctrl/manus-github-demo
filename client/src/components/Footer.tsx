/*
 * Footer — Neo-Singularity Holdings Limited
 * ==========================================
 * Spec: Dark background (#1E293B → using VI #0A1628)
 * Structure: Logo + tagline + link columns | Bottom bar: copyright + legal
 * White/light text on dark background
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { useLocation } from "wouter";

const LOGO_HORIZONTAL = "/manus-storage/logo_horizontal_transparent_3a06a9ed.png";

export default function Footer() {
  const { t } = useLanguage();
  const [location] = useLocation();
  const normalizeHref = (href: string) => href.startsWith("#") && location !== "/" ? `/${href}` : href;

  return (
    <footer
      style={{
        backgroundColor: "#0A1628",
        color: "#FFFFFF",
      }}
    >
      {/* Main footer */}
      <div
        className="ns-container"
        style={{ paddingTop: "64px", paddingBottom: "48px" }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "48px",
          }}
          className="footer-grid"
        >
          {/* Brand column */}
          <div>
            <img
              src={LOGO_HORIZONTAL}
              alt="Neo-Singularity Holdings Limited"
              style={{
                height: "52px",
                width: "auto",
                maxWidth: "220px",
                objectFit: "contain",
                objectPosition: "left center",
                marginBottom: "16px",
                display: "block",
                filter: "brightness(0) invert(1)",
              }}
            />
            <p
              style={{
                fontSize: "14px",
                color: "#94A3B8",
                lineHeight: 1.6,
                maxWidth: "220px",
                marginTop: "12px",
              }}
            >
              {t.footer.tagline}
            </p>

            {/* Teal accent line */}
            <div
              style={{
                width: "32px",
                height: "2px",
                backgroundColor: "#00C4A7",
                marginTop: "20px",
              }}
            />
          </div>

          {/* Link columns */}
          {t.footer.columns.map((col) => (
            <div key={col.title}>
              <h4
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#94A3B8",
                  marginBottom: "16px",
                }}
              >
                {col.title}
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={normalizeHref(link.href)}
                      style={{
                        fontSize: "14px",
                        color: "#CBD5E1",
                        textDecoration: "none",
                        transition: "color 200ms ease",
                      }}
                      onMouseEnter={(e) =>
                        ((e.target as HTMLElement).style.color = "#FFFFFF")
                      }
                      onMouseLeave={(e) =>
                        ((e.target as HTMLElement).style.color = "#CBD5E1")
                      }
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          className="ns-container"
          style={{
            paddingTop: "20px",
            paddingBottom: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <p style={{ fontSize: "13px", color: "#64748B", margin: 0 }}>
            {t.footer.copyright}
          </p>
          <div style={{ display: "flex", gap: "20px" }}>
            {t.footer.legal.map((link) => (
              <a
                key={link.label}
                href={normalizeHref(link.href)}
                style={{
                  fontSize: "13px",
                  color: "#64748B",
                  textDecoration: "none",
                  transition: "color 200ms ease",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "#94A3B8")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "#64748B")
                }
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 1.5fr 1fr 1fr 1fr 1fr !important;
          }
        }
        @media (max-width: 767px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
