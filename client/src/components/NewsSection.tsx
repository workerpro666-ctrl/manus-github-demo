/*
 * NewsSection — Neo-Singularity Holdings Limited
 * =============================================
 * Spec: Three-column card grid, 6 news items, category tags
 * Layout: Asymmetric Bento-style grid (3 cols on desktop, 1 col on mobile)
 * No AI slop: Professional typography, subtle shadows, clean spacing
 * Placement: Below Services section
 */

import { useLanguage, type Lang } from "@/contexts/LanguageContext";
import { getAllNewsSorted, type News } from "@/lib/newsData";
import { formatDate } from "@/lib/utils";

const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  company: { bg: "#E0F2FE", text: "#0369A1" }, // Light blue
  industry: { bg: "#DBEAFE", text: "#1E40AF" }, // Slightly darker blue
  "case-study": { bg: "#F0FDF4", text: "#15803D" }, // Light green
};

export default function NewsSection() {
  const { lang } = useLanguage();
  const allNews = getAllNewsSorted();

  // Select 6 most recent news items
  const displayNews = allNews.slice(0, 6);

  const getNewsTitle = (news: News): string => {
    if (lang === "zh-TW") return news.titleZH;
    if (lang === "zh-CN") return news.titleZHSimp;
    return news.title;
  };

  const getNewsDescription = (news: News): string => {
    if (lang === "zh-TW") return news.descriptionZH;
    if (lang === "zh-CN") return news.descriptionZHSimp;
    return news.description;
  };

  const getCategoryLabel = (news: News): string => {
    if (lang === "zh-TW") return news.categoryLabelZH;
    if (lang === "zh-CN") return news.categoryLabelZHSimp;
    return news.categoryLabel;
  };

  const sectionTitle = {
    "zh-TW": "最新動態",
    "zh-CN": "最新动态",
    en: "Latest News",
  }[lang];

  const sectionDesc = {
    "zh-TW": "了解新奇點控股的最新發展、行業洞見和成功案例",
    "zh-CN": "了解新奇点控股的最新发展、行业洞见和成功案例",
    en: "Stay updated with our latest developments, industry insights, and success stories",
  }[lang];

  return (
    <section
      id="news"
      style={{
        padding: "80px 0",
        backgroundColor: "#FFFFFF",
      }}
    >
      <div className="ns-container">
        {/* Section header */}
        <div
          style={{
            marginBottom: "60px",
            maxWidth: "600px",
          }}
        >
          <div
            style={{
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.05em",
              color: "#00C4A7",
              marginBottom: "12px",
              textTransform: "uppercase",
            }}
          >
            {lang === "zh-TW" || lang === "zh-CN" ? "新聞中心" : "News Center"}
          </div>
          <h2
            style={{
              fontSize: "40px",
              fontWeight: 700,
              color: "#0A1628",
              marginBottom: "16px",
              lineHeight: 1.2,
              fontFamily: "Geist, -apple-system, sans-serif",
            }}
          >
            {sectionTitle}
          </h2>
          <p
            style={{
              fontSize: "16px",
              color: "#475569",
              lineHeight: 1.6,
              fontWeight: 400,
            }}
          >
            {sectionDesc}
          </p>
        </div>

        {/* Three-column grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "24px",
            marginBottom: "40px",
          }}
        >
          {displayNews.map((news) => {
            const categoryColor = CATEGORY_COLORS[news.category] || {
              bg: "#F1F5F9",
              text: "#475569",
            };

            return (
              <a
                key={news.id}
                href={news.link}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  borderRadius: "8px",
                  overflow: "hidden",
                  transition:
                    "box-shadow 200ms ease, transform 200ms ease, border-color 200ms ease",
                  textDecoration: "none",
                  cursor: "pointer",
                  height: "100%",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow =
                    "0 8px 24px rgba(0,0,0,0.10), 0 0 0 1px rgba(0,0,0,0.04)";
                  el.style.transform = "translateY(-4px)";
                  el.style.borderColor = "#CBD5E1";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "none";
                  el.style.transform = "translateY(0)";
                  el.style.borderColor = "#E2E8F0";
                }}
              >
                {/* Image placeholder or actual image */}
                {news.image ? (
                  <img
                    src={news.image}
                    alt={getNewsTitle(news)}
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover",
                      backgroundColor: "#F1F5F9",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "200px",
                      backgroundColor: "#F8FAFC",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderBottom: "1px solid #E2E8F0",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "12px",
                        color: "#94A3B8",
                        fontWeight: 500,
                      }}
                    >
                      {lang === "zh-TW" || lang === "zh-CN"
                        ? "新聞圖片"
                        : "News Image"}
                    </div>
                  </div>
                )}

                {/* Content */}
                <div
                  style={{
                    padding: "20px",
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                  }}
                >
                  {/* Category tag */}
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      backgroundColor: categoryColor.bg,
                      color: categoryColor.text,
                      fontSize: "12px",
                      fontWeight: 600,
                      letterSpacing: "0.02em",
                      padding: "4px 10px",
                      borderRadius: "4px",
                      marginBottom: "12px",
                      width: "fit-content",
                    }}
                  >
                    {getCategoryLabel(news)}
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontSize: "18px",
                      fontWeight: 600,
                      color: "#0A1628",
                      marginBottom: "12px",
                      lineHeight: 1.4,
                      flex: 1,
                      fontFamily: "Geist, -apple-system, sans-serif",
                    }}
                  >
                    {getNewsTitle(news)}
                  </h3>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: "14px",
                      color: "#64748B",
                      lineHeight: 1.5,
                      marginBottom: "16px",
                      flex: 1,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {getNewsDescription(news)}
                  </p>

                  {/* Date */}
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#94A3B8",
                      fontWeight: 500,
                      marginTop: "auto",
                    }}
                  >
                    {formatDate(news.date, lang)}
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* View all news link */}
        <div
          style={{
            textAlign: "center",
            paddingTop: "20px",
            borderTop: "1px solid #E2E8F0",
          }}
        >
          <a
            href="#"
            style={{
              fontSize: "15px",
              fontWeight: 600,
              color: "#0A1628",
              textDecoration: "none",
              transition: "color 200ms ease",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "#00C4A7";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = "#0A1628";
            }}
          >
            {lang === "zh-TW" || lang === "zh-CN"
              ? "查看所有新聞"
              : "View All News"}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="11" y2="6" />
              <polyline points="11 12 11 6 5 6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
