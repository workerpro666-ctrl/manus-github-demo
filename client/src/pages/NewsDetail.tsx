import { useMemo, useState } from "react";
import { Link, useLocation, useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import { formatDate } from "@/lib/utils";

const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  "公司動態": { bg: "#E0F2FE", text: "#0369A1" },
  "公司动态": { bg: "#E0F2FE", text: "#0369A1" },
  "Company News": { bg: "#E0F2FE", text: "#0369A1" },
  "行業洞見": { bg: "#DBEAFE", text: "#1E40AF" },
  "行业洞见": { bg: "#DBEAFE", text: "#1E40AF" },
  Insights: { bg: "#DBEAFE", text: "#1E40AF" },
  "案例研究": { bg: "#F0FDF4", text: "#15803D" },
  "Case Studies": { bg: "#F0FDF4", text: "#15803D" },
};

const copy = {
  "zh-TW": {
    home: "首頁",
    news: "新聞中心",
    back: "返回新聞中心",
    notFound: "文章不存在",
    loading: "正在載入文章",
    error: "文章暫時無法載入，請稍後再試。",
    retry: "重新載入",
    read: "閱讀文章",
    share: "分享文章",
    copyLink: "複製連結",
    copied: "已複製",
    nativeShare: "更多分享方式",
  },
  "zh-CN": {
    home: "首页",
    news: "新闻中心",
    back: "返回新闻中心",
    notFound: "文章不存在",
    loading: "正在加载文章",
    error: "文章暂时无法载入，请稍后再试。",
    retry: "重新加载",
    read: "阅读文章",
    share: "分享文章",
    copyLink: "复制链接",
    copied: "已复制",
    nativeShare: "更多分享方式",
  },
  en: {
    home: "Home",
    news: "News Centre",
    back: "Back to News",
    notFound: "Article Not Found",
    loading: "Loading article",
    error: "This article is temporarily unavailable. Please try again.",
    retry: "Try again",
    read: "Read article",
    share: "Share article",
    copyLink: "Copy link",
    copied: "Copied",
    nativeShare: "More sharing options",
  },
};

function ShareIcon({ type }: { type: "linkedin" | "facebook" | "whatsapp" | "copy" | "share" }) {
  if (type === "copy") {
    return <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="5" width="8" height="8" rx="1" /><path d="M3 10V3a1 1 0 011-1h7" /></svg>;
  }
  if (type === "share") {
    return <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12.5" cy="3.5" r="1.5" /><circle cx="3.5" cy="8" r="1.5" /><circle cx="12.5" cy="12.5" r="1.5" /><path d="M5 7.3l6-3M5 8.7l6 3" /></svg>;
  }
  return <span aria-hidden="true" style={{ fontSize: "12px", fontWeight: 700, lineHeight: 1 }}>{type === "linkedin" ? "in" : type === "facebook" ? "f" : "WA"}</span>;
}

export default function NewsDetail() {
  const { lang } = useLanguage();
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const [copied, setCopied] = useState(false);
  const { data: allNews = [], isLoading, isError, refetch } = trpc.news.list.useQuery();
  const t = copy[lang];

  const newsItem = allNews.find((item: any) => String(item.id) === params.id);

  const relatedNews = useMemo(() => {
    if (!newsItem) return [];
    const candidates = allNews.filter(
      (item: any) => item.id !== newsItem.id && item.categoryZhTW === newsItem.categoryZhTW,
    );
    const seed = String(newsItem.id).split("").reduce((total, char) => total + char.charCodeAt(0), 0);
    return [...candidates]
      .sort((a: any, b: any) => {
        const score = (item: any) => (Number(item.id) * 31 + seed) % 997;
        return score(a) - score(b);
      })
      .slice(0, 3);
  }, [allNews, newsItem]);

  const title = newsItem ? (lang === "zh-TW" ? newsItem.titleZhTW : lang === "zh-CN" ? newsItem.titleZhCN : newsItem.titleEn) : "";
  const description = newsItem ? (lang === "zh-TW" ? newsItem.descriptionZhTW : lang === "zh-CN" ? newsItem.descriptionZhCN : newsItem.descriptionEn) : "";
  const category = newsItem ? (lang === "zh-TW" ? newsItem.categoryZhTW : lang === "zh-CN" ? newsItem.categoryZhCN : newsItem.categoryEn) : "";
  const content = newsItem ? (lang === "zh-TW" ? (newsItem.contentZhTW || description) : lang === "zh-CN" ? (newsItem.contentZhCN || description) : (newsItem.contentEn || description)) : "";
  const categoryColor = CATEGORY_COLORS[category] || { bg: "#F0F4F8", text: "#475569" };

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(title);

  const copyLink = async () => {
    if (!navigator.clipboard) return;
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const nativeShare = async () => {
    if (!navigator.share) return;
    await navigator.share({ title, text: description, url: shareUrl });
  };

  const getNewsTitle = (item: any) => lang === "zh-TW" ? item.titleZhTW : lang === "zh-CN" ? item.titleZhCN : item.titleEn;
  const getNewsDescription = (item: any) => lang === "zh-TW" ? item.descriptionZhTW : lang === "zh-CN" ? item.descriptionZhCN : item.descriptionEn;
  const relatedCopy = {
    "zh-TW": { title: "相關文章推薦", read: "閱讀文章" },
    "zh-CN": { title: "相关文章推荐", read: "阅读文章" },
    en: { title: "Related articles", read: "Read article" },
  }[lang];

  const pageShell = (children: React.ReactNode) => (
    <div style={{ minHeight: "100vh", backgroundColor: "#FFFFFF", fontFamily: '"Geist", "Noto Sans TC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif' }}>
      <Header />
      {children}
      <Footer />
    </div>
  );

  if (isLoading) {
    return pageShell(
      <main aria-live="polite" aria-busy="true" style={{ maxWidth: "720px", margin: "0 auto", padding: "136px 24px 96px" }}>
        <p style={{ color: "#64748B", fontSize: "14px" }}>{t.loading}</p>
        <div aria-hidden="true" style={{ marginTop: "28px", height: "18px", width: "120px", background: "#F1F5F9", borderRadius: "4px" }} />
        <div aria-hidden="true" style={{ marginTop: "20px", height: "120px", width: "100%", background: "linear-gradient(100deg, #F8FAFC 30%, #EEF2F6 50%, #F8FAFC 70%)", backgroundSize: "200% 100%", animation: "ns-skeleton 1.2s ease-in-out infinite", borderRadius: "6px" }} />
        <style>{`@keyframes ns-skeleton { 0% { background-position: 100% 0; } 100% { background-position: -100% 0; } }`}</style>
      </main>,
    );
  }

  if (isError) {
    return pageShell(
      <main role="alert" style={{ maxWidth: "720px", margin: "0 auto", padding: "160px 24px 96px", textAlign: "center" }}>
        <h1 style={{ fontSize: "24px", fontWeight: 600, color: "#0A1628", marginBottom: "16px" }}>{t.error}</h1>
        <button onClick={() => refetch()} className="ns-btn-primary" style={{ border: "none" }}>{t.retry}</button>
      </main>,
    );
  }

  if (!newsItem) {
    return pageShell(
      <main role="main" style={{ maxWidth: "720px", margin: "0 auto", padding: "160px 24px 96px", textAlign: "center" }}>
        <h1 style={{ fontSize: "24px", fontWeight: 600, color: "#0A1628", marginBottom: "16px" }}>{t.notFound}</h1>
        <button onClick={() => setLocation("/")} className="ns-btn-primary" style={{ border: "none" }}>{t.home}</button>
      </main>,
    );
  }

  return pageShell(
    <main>
      <article style={{ maxWidth: "840px", margin: "0 auto", padding: "112px 24px 96px" }}>
        <nav aria-label="Breadcrumb" style={{ marginBottom: "32px" }}>
          <ol style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", listStyle: "none", padding: 0, margin: 0, fontSize: "13px", color: "#64748B" }}>
            <li><Link href="/" style={{ color: "#64748B", textDecoration: "none" }}>{t.home}</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/#insights" style={{ color: "#64748B", textDecoration: "none" }}>{t.news}</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" style={{ color: "#0A1628", maxWidth: "380px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{title}</li>
          </ol>
        </nav>

        <button onClick={() => setLocation("/#insights")} style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "none", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: 500, color: "#64748B", marginBottom: "28px", minHeight: "44px", padding: "0 4px" }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4l-4 4 4 4" /></svg>
          {t.back}
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", marginBottom: "18px" }}>
          <span style={{ padding: "6px 12px", borderRadius: "6px", backgroundColor: categoryColor.bg, color: categoryColor.text, fontSize: "12px", fontWeight: 600 }}>{category}</span>
          <time dateTime={new Date(newsItem.publishedAt).toISOString()} style={{ fontSize: "13px", color: "#94A3B8" }}>{formatDate(newsItem.publishedAt as unknown as string, lang)}</time>
        </div>

        <h1 style={{ fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 700, color: "#0A1628", lineHeight: 1.2, marginBottom: "20px", letterSpacing: "-0.02em", maxWidth: "760px" }}>{title}</h1>
        <p style={{ color: "#64748B", fontSize: "17px", lineHeight: 1.7, maxWidth: "720px", marginBottom: "28px" }}>{description}</p>

        <div aria-label={t.share} style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", paddingBottom: "28px", borderBottom: "1px solid #E2E8F0", marginBottom: "32px" }}>
          <span style={{ fontSize: "13px", color: "#64748B", marginRight: "4px" }}>{t.share}</span>
          <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", border: "1px solid #E2E8F0", borderRadius: "4px", color: "#0A1628", textDecoration: "none" }}><ShareIcon type="linkedin" /></a>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", border: "1px solid #E2E8F0", borderRadius: "4px", color: "#0A1628", textDecoration: "none" }}><ShareIcon type="facebook" /></a>
          <a href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", border: "1px solid #E2E8F0", borderRadius: "4px", color: "#0A1628", textDecoration: "none" }}><ShareIcon type="whatsapp" /></a>
          <button type="button" onClick={copyLink} aria-label={copied ? t.copied : t.copyLink} style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", padding: "0 10px", border: "1px solid #E2E8F0", borderRadius: "4px", color: "#0A1628", backgroundColor: "#FFFFFF", cursor: "pointer", fontSize: "12px" }}><ShareIcon type="copy" />{copied ? t.copied : t.copyLink}</button>
          {typeof navigator !== "undefined" && "share" in navigator && <button type="button" onClick={nativeShare} aria-label={t.nativeShare} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", border: "1px solid #E2E8F0", borderRadius: "4px", color: "#0A1628", backgroundColor: "#FFFFFF", cursor: "pointer" }}><ShareIcon type="share" /></button>}
        </div>

        {newsItem.imageUrl && <figure style={{ margin: "0 0 40px" }}><img src={newsItem.imageUrl} alt={title} style={{ display: "block", width: "100%", maxHeight: "480px", objectFit: "cover", borderRadius: "8px", backgroundColor: "#F8FAFC" }} /></figure>}

        <div style={{ fontSize: "17px", lineHeight: 1.9, color: "#334155", whiteSpace: "pre-wrap", maxWidth: "720px" }}>{content}</div>

        <div style={{ height: "1px", backgroundColor: "#E2E8F0", margin: "48px 0 32px" }} />

        {relatedNews.length > 0 && (
          <section aria-labelledby="related-news-title" style={{ marginBottom: "48px" }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "16px", marginBottom: "20px", flexWrap: "wrap" }}>
              <h2 id="related-news-title" style={{ fontSize: "24px", fontWeight: 700, color: "#0A1628", margin: 0 }}>{relatedCopy.title}</h2>
              <span style={{ fontSize: "12px", color: "#94A3B8" }}>{category}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }} className="related-news-grid">
              {relatedNews.map((item: any) => (
                <Link
                  key={item.id}
                  href={`/news/${item.id}`}
                  aria-label={`${getNewsTitle(item)}: ${relatedCopy.read}`}
                  style={{ display: "block", minHeight: "190px", padding: "20px", border: "1px solid #E2E8F0", borderRadius: "8px", color: "inherit", textDecoration: "none", backgroundColor: "#FFFFFF", transition: "transform 180ms ease-out, box-shadow 180ms ease-out" }}
                  onMouseEnter={(event) => { event.currentTarget.style.transform = "translateY(-2px)"; event.currentTarget.style.boxShadow = "0 8px 16px rgba(10,22,40,0.08)"; }}
                  onMouseLeave={(event) => { event.currentTarget.style.transform = "translateY(0)"; event.currentTarget.style.boxShadow = "none"; }}
                >
                  <span style={{ display: "block", marginBottom: "12px", fontSize: "12px", color: "#00A98F", fontWeight: 700 }}>{formatDate(item.publishedAt, lang)}</span>
                  <h3 style={{ fontSize: "16px", lineHeight: 1.45, color: "#0A1628", margin: "0 0 10px", fontWeight: 650 }}>{getNewsTitle(item)}</h3>
                  <p style={{ fontSize: "13px", lineHeight: 1.6, color: "#64748B", margin: 0 }}>{getNewsDescription(item)}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <button onClick={() => setLocation("/#insights")} className="ns-btn-secondary" style={{ minHeight: "44px", padding: "12px 20px" }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4l-4 4 4 4" /></svg>
          {t.back}
        </button>
        <style>{`@media (max-width: 720px) { .related-news-grid { grid-template-columns: 1fr !important; } }`}</style>
      </article>
    </main>,
  );
}

// Brief inference: this is an editorial reading surface for enterprise stakeholders, using restrained Swiss Modernism 2.0, clear hierarchy, and low-friction sharing.
// Dials: DESIGN_VARIANCE 4 / MOTION_INTENSITY 2 / VISUAL_DENSITY 4.
