/*
 * News Detail Page
 * ================
 * Displays full article content from database
 * Route: /news/:id
 */

import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { useParams, useLocation } from "wouter";
import { formatDate } from "@/lib/utils";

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

export default function NewsDetail() {
  const { lang } = useLanguage();
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { data: allNews = [] } = trpc.news.list.useQuery();

  const newsItem = allNews.find((n: any) => String(n.id) === params.id);

  if (!newsItem) {
    return (
      <div style={{ minHeight: "100vh", fontFamily: '"Geist", "Noto Sans TC", "Noto Sans SC", -apple-system, sans-serif' }}>
        <Header />
        <div style={{ maxWidth: "720px", margin: "0 auto", padding: "160px 24px 80px", textAlign: "center" }}>
          <h1 style={{ fontSize: "24px", fontWeight: 600, color: "#0A1628", marginBottom: "16px" }}>
            {lang === "zh-TW" ? "文章不存在" : lang === "zh-CN" ? "文章不存在" : "Article Not Found"}
          </h1>
          <button onClick={() => setLocation("/")} style={{ padding: "12px 24px", backgroundColor: "#0A1628", color: "#FFFFFF", borderRadius: "6px", border: "none", cursor: "pointer", fontSize: "14px", fontWeight: 600 }}>
            {lang === "zh-TW" ? "返回首頁" : lang === "zh-CN" ? "返回首页" : "Back to Home"}
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const title = lang === "zh-TW" ? newsItem.titleZhTW : lang === "zh-CN" ? newsItem.titleZhCN : newsItem.titleEn;
  const description = lang === "zh-TW" ? newsItem.descriptionZhTW : lang === "zh-CN" ? newsItem.descriptionZhCN : newsItem.descriptionEn;
  const category = lang === "zh-TW" ? newsItem.categoryZhTW : lang === "zh-CN" ? newsItem.categoryZhCN : newsItem.categoryEn;
  const content = lang === "zh-TW" ? (newsItem.contentZhTW || description) : lang === "zh-CN" ? (newsItem.contentZhCN || description) : (newsItem.contentEn || description);
  const categoryColor = CATEGORY_COLORS[category] || { bg: "#F0F4F8", text: "#475569" };

  const backLabel = lang === "zh-TW" ? "返回新聞中心" : lang === "zh-CN" ? "返回新闻中心" : "Back to News";

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FFFFFF", fontFamily: '"Geist", "Noto Sans TC", "Noto Sans SC", -apple-system, sans-serif' }}>
      <Header />

      <article style={{ maxWidth: "720px", margin: "0 auto", padding: "120px 24px 80px" }}>
        {/* Back link */}
        <button onClick={() => setLocation("/")} style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "none", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: 500, color: "#64748B", marginBottom: "32px", padding: 0, transition: "color 200ms" }} onMouseEnter={e => (e.currentTarget.style.color = "#0A1628")} onMouseLeave={e => (e.currentTarget.style.color = "#64748B")}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10 4l-4 4 4 4"/></svg>
          {backLabel}
        </button>

        {/* Category + Date */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
          <span style={{ padding: "6px 12px", borderRadius: "6px", backgroundColor: categoryColor.bg, color: categoryColor.text, fontSize: "12px", fontWeight: 600 }}>{category}</span>
          <span style={{ fontSize: "13px", color: "#94A3B8" }}>{formatDate(newsItem.publishedAt as unknown as string, lang)}</span>
        </div>

        {/* Title */}
        <h1 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#0A1628", lineHeight: 1.3, marginBottom: "24px", letterSpacing: "-0.01em" }}>{title}</h1>

        {/* Featured Image */}
        {newsItem.imageUrl && (
          <div style={{ width: "100%", height: "360px", borderRadius: "8px", overflow: "hidden", marginBottom: "32px", backgroundColor: "#F8FAFC", backgroundImage: `url(${newsItem.imageUrl})`, backgroundSize: "cover", backgroundPosition: "center" }} />
        )}

        {/* Content */}
        <div style={{ fontSize: "16px", lineHeight: 1.8, color: "#334155", whiteSpace: "pre-wrap" }}>
          {content}
        </div>

        {/* Divider */}
        <div style={{ height: "1px", backgroundColor: "#E2E8F0", margin: "48px 0 24px" }} />

        {/* Back to news */}
        <button onClick={() => setLocation("/")} style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "12px 24px", backgroundColor: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: "6px", cursor: "pointer", fontSize: "14px", fontWeight: 600, color: "#0A1628", transition: "border-color 200ms" }} onMouseEnter={e => (e.currentTarget.style.borderColor = "#0A1628")} onMouseLeave={e => (e.currentTarget.style.borderColor = "#E2E8F0")}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10 4l-4 4 4 4"/></svg>
          {backLabel}
        </button>
      </article>

      <Footer />
    </div>
  );
}
