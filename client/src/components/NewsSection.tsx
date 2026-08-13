/*
 * NewsSection — Neo-Singularity Holdings Limited
 * =============================================
 * Spec: Three-column card grid, 6 news items, category tags
 * Layout: Asymmetric Bento-style grid (3 cols on desktop, 1 col on mobile)
 * No AI slop: Professional typography, subtle shadows, clean spacing
 * Placement: Below Services section
 * Data Source: Database via tRPC
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { useMemo, useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { formatDate } from "@/lib/utils";

const CATEGORY_FILTERS = [
  { key: "all", labels: { "zh-TW": "全部", "zh-CN": "全部", en: "All" } },
  { key: "勞工服務", labels: { "zh-TW": "勞工服務", "zh-CN": "劳工服务", en: "Labor Services" } },
  { key: "出海與跨境", labels: { "zh-TW": "出海與跨境", "zh-CN": "出海与跨境", en: "Going Global & Cross-border" } },
  { key: "AI 科技", labels: { "zh-TW": "AI 科技", "zh-CN": "AI 科技", en: "AI Technology" } },
] as const;

const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  "公司動態": { bg: "#E0F2FE", text: "#0369A1" },
  "公司动态": { bg: "#E0F2FE", text: "#0369A1" },
  "Company News": { bg: "#E0F2FE", text: "#0369A1" },
  "行業洞見": { bg: "#DBEAFE", text: "#1E40AF" },
  "行业洞见": { bg: "#DBEAFE", text: "#1E40AF" },
  "Insights": { bg: "#DBEAFE", text: "#1E40AF" },
  "案例研究": { bg: "#F0FDF4", text: "#15803D" },
  "Case Studies": { bg: "#F0FDF4", text: "#15803D" },
};

export default function NewsSection() {
  const { lang } = useLanguage();
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { data: allNews = [], isLoading, isError } = trpc.news.list.useQuery();

  const filteredNews = useMemo(
    () => selectedCategory === "all"
      ? allNews
      : allNews.filter((item: any) => item.categoryZhTW === selectedCategory),
    [allNews, selectedCategory],
  );

  // Select 6 most recent news items within the active category.
  const displayNews = filteredNews.slice(0, 6);

  const getNewsTitle = (news: any): string => {
    if (lang === "zh-TW") return news.titleZhTW;
    if (lang === "zh-CN") return news.titleZhCN;
    return news.titleEn;
  };

  const getNewsDescription = (news: any): string => {
    if (lang === "zh-TW") return news.descriptionZhTW;
    if (lang === "zh-CN") return news.descriptionZhCN;
    return news.descriptionEn;
  };

  const getCategoryLabel = (news: any): string => {
    if (lang === "zh-TW") return news.categoryZhTW;
    if (lang === "zh-CN") return news.categoryZhCN;
    return news.categoryEn;
  };

  const sectionTitle = {
    "zh-TW": "最新動態",
    "zh-CN": "最新动态",
    en: "Latest News",
  }[lang];

  const sectionSubtitle = {
    "zh-TW": "掌握行業最新動向與成功案例",
    "zh-CN": "掌握行业最新动向与成功案例",
    en: "Stay updated with industry insights and success stories",
  }[lang];

  return (
    <section id="insights" aria-labelledby="news-section-title" aria-busy={isLoading} style={{ backgroundColor: "#FFFFFF", paddingTop: "80px", paddingBottom: "80px" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", paddingLeft: "24px", paddingRight: "24px" }}>
        {/* Section Header */}
        <div style={{ marginBottom: "64px", textAlign: "center" }}>
          <h2 id="news-section-title"
            style={{
              fontSize: "36px",
              fontWeight: "700",
              color: "#0A1628",
              marginBottom: "12px",
              fontFamily: '"Geist", -apple-system, BlinkMacSystemFont, sans-serif',
            }}
          >
            {sectionTitle}
          </h2>
          <p
            style={{
              fontSize: "16px",
              color: "#64748B",
              fontFamily: '"Noto Sans TC", -apple-system, BlinkMacSystemFont, sans-serif',
            }}
          >
            {sectionSubtitle}
          </p>
        </div>

        <div
          role="group"
          aria-label={lang === "zh-TW" ? "新聞分類篩選" : lang === "zh-CN" ? "新闻分类筛选" : "News category filters"}
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px", marginBottom: "32px" }}
        >
          {CATEGORY_FILTERS.map((filter) => {
            const isActive = selectedCategory === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(filter.key)}
                style={{
                  minHeight: "44px",
                  padding: "0 16px",
                  borderRadius: "999px",
                  border: `1px solid ${isActive ? "#0A1628" : "#CBD5E1"}`,
                  backgroundColor: isActive ? "#0A1628" : "#FFFFFF",
                  color: isActive ? "#FFFFFF" : "#475569",
                  fontSize: "13px",
                  fontWeight: isActive ? 700 : 500,
                  cursor: "pointer",
                  transition: "background-color 180ms ease-out, color 180ms ease-out, border-color 180ms ease-out",
                  fontFamily: '"Noto Sans TC", -apple-system, BlinkMacSystemFont, sans-serif',
                }}
              >
                {filter.labels[lang]}
              </button>
            );
          })}
        </div>

        {/* News Grid — 3 columns on desktop, 1 on mobile */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          } as React.CSSProperties}
        >
          {isLoading && [0, 1, 2].map((item) => (
            <div key={`news-skeleton-${item}`} className="ns-news-skeleton" aria-hidden="true" style={{ height: "360px", border: "1px solid #E2E8F0", borderRadius: "12px", background: "linear-gradient(100deg, #F8FAFC 30%, #EEF2F6 50%, #F8FAFC 70%)", backgroundSize: "200% 100%", animation: "ns-skeleton 1.2s ease-in-out infinite" }} />
          ))}

          {!isLoading && displayNews.map((newsItem: any, index: number) => {
            const categoryColor = CATEGORY_COLORS[getCategoryLabel(newsItem)] || {
              bg: "#F0F4F8",
              text: "#475569",
            };

            return (
              <article
                key={newsItem.id || index}
                role="link"
                tabIndex={newsItem.id ? 0 : -1}
                aria-label={`${getNewsTitle(newsItem)}: ${lang === "zh-TW" ? "閱讀完整文章" : lang === "zh-CN" ? "阅读完整文章" : "Read full article"}`}
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  borderRadius: "12px",
                  overflow: "hidden",
                  transition: "all 0.2s ease-out",
                  cursor: "pointer",
                  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.08)",
                }}
                onClick={() => newsItem.id && setLocation(`/news/${newsItem.id}`)}
                onKeyDown={(event) => {
                  if (newsItem.id && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    setLocation(`/news/${newsItem.id}`);
                  }
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 16px rgba(0, 0, 0, 0.12)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 3px rgba(0, 0, 0, 0.08)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                {/* Image Placeholder */}
                {newsItem.imageUrl && (
                  <div
                    style={{
                      width: "100%",
                      height: "200px",
                      backgroundColor: "#F0F4F8",
                      backgroundImage: `url(${newsItem.imageUrl})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                )}

                {/* Content */}
                <div style={{ padding: "24px" }}>
                  {/* Category Badge */}
                  <div
                    style={{
                      display: "inline-block",
                      backgroundColor: categoryColor.bg,
                      color: categoryColor.text,
                      padding: "6px 12px",
                      borderRadius: "6px",
                      fontSize: "12px",
                      fontWeight: "600",
                      marginBottom: "12px",
                      fontFamily: '"Noto Sans TC", -apple-system, BlinkMacSystemFont, sans-serif',
                    }}
                  >
                    {getCategoryLabel(newsItem)}
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontSize: "18px",
                      fontWeight: "600",
                      color: "#0A1628",
                      marginBottom: "8px",
                      lineHeight: "1.4",
                      fontFamily: '"Geist", -apple-system, BlinkMacSystemFont, sans-serif',
                    }}
                  >
                    {getNewsTitle(newsItem)}
                  </h3>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: "14px",
                      color: "#64748B",
                      marginBottom: "16px",
                      lineHeight: "1.6",
                      fontFamily: '"Noto Sans TC", -apple-system, BlinkMacSystemFont, sans-serif',
                    }}
                  >
                    {getNewsDescription(newsItem)}
                  </p>

                  {/* Date */}
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#94A3B8",
                      fontFamily: '"Noto Sans TC", -apple-system, BlinkMacSystemFont, sans-serif',
                    }}
                  >
                    {formatDate(newsItem.publishedAt as string, lang)}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Empty State */}
        {!isLoading && (isError || displayNews.length === 0) && (
          <div style={{ textAlign: "center", padding: "48px 24px" }}>
            <p
              style={{
                fontSize: "16px",
                color: "#94A3B8",
                fontFamily: '"Noto Sans TC", -apple-system, BlinkMacSystemFont, sans-serif',
              }}
            >
              {isError ? (lang === "zh-TW" ? "新聞暫時無法載入，請稍後再試。" : lang === "zh-CN" ? "新闻暂时无法载入，请稍后再试。" : "News is temporarily unavailable. Please try again later.") : (lang === "zh-TW" ? "暫無新聞" : lang === "zh-CN" ? "暂无新闻" : "No news available")}
            </p>
          </div>
        )}
      </div>
      <style>{`@keyframes ns-skeleton { 0% { background-position: 100% 0; } 100% { background-position: -100% 0; } } @media (prefers-reduced-motion: reduce) { .ns-news-skeleton { animation: none; } }`}</style>
    </section>
  );
}
