/*
 * Industry Reports Section — Neo-Singularity Holdings Limited
 * =========================================================
 * Displays downloadable professional PDF reports generated with Typst.
 */

import { FileText, Download, Mail, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";

interface Report {
  title: Record<string, string>;
  category: Record<string, string>;
  date: string;
  pages: string;
  size: string;
  pdfUrl: string;
  description: Record<string, string>;
}

const REPORTS: Report[] = [
  {
    title: {
      "zh-TW": "香港勞工市場與輸入勞工計劃白皮書",
      "zh-CN": "香港劳工市场与输入劳工计划白皮书",
      en: "Hong Kong Labor Market & Supplementary Labor Scheme Whitepaper",
    },
    category: {
      "zh-TW": "勞工服務",
      "zh-CN": "劳工服务",
      en: "Labor Services",
    },
    date: "2026年6月",
    pages: "5 頁",
    size: "155 KB",
    pdfUrl: "/manus-storage/main_4a56c4f3.pdf",
    description: {
      "zh-TW": "深入分析最新補充勞工優化計劃、行業缺口與企業合規管理實務，助您順利對接香港人力資源。",
      "zh-CN": "深入分析最新补充劳工优化计划、行业缺口与企业合规管理实务，助您顺利对接香港人力资源。",
      en: "In-depth analysis of the enhanced supplementary labor scheme, sector gaps, and enterprise compliance practices.",
    },
  },
  {
    title: {
      "zh-TW": "香港建造與工程業輸入勞工與服務白皮書",
      "zh-CN": "香港建造与工程业输入劳工与服务白皮书",
      en: "Construction & Engineering Labor Services Whitepaper",
    },
    category: {
      "zh-TW": "建造工程",
      "zh-CN": "建造工程",
      en: "Construction",
    },
    date: "2026年8月",
    pages: "6 頁",
    size: "526 KB",
    pdfUrl: "/manus-storage/whitepaper_construction_c5f3f921.pdf",
    description: {
      "zh-TW": "剖析大型基建與房屋工程的人力缺口、技能審核與地盤安全合規流程。",
      "zh-CN": "剖析大型基建与房屋工程的人力缺口、技能审核与地盘安全合规流程。",
      en: "Specialized workforce matching and safety compliance for major infrastructure projects.",
    },
  },
  {
    title: {
      "zh-TW": "香港餐飲與酒店業人力配置與勞務白皮書",
      "zh-CN": "香港餐饮与酒店业人力配置与劳务白皮书",
      en: "F&B & Hospitality Workforce Configuration Whitepaper",
    },
    category: {
      "zh-TW": "餐飲酒店",
      "zh-CN": "餐饮酒店",
      en: "F&B & Hospitality",
    },
    date: "2026年8月",
    pages: "6 頁",
    size: "523 KB",
    pdfUrl: "/manus-storage/whitepaper_fnb_4deecb43.pdf",
    description: {
      "zh-TW": "應對連鎖餐飲擴展時的前線與廚房幫工短缺，提供合規招聘與排班指引。",
      "zh-CN": "应对连锁餐饮扩展时的前线与厨房帮工短缺，提供合规招聘与排班指引。",
      en: "Addressing front-of-house and kitchen staff shortages for chain expansion.",
    },
  },
  {
    title: {
      "zh-TW": "香港零售與跨境物流業人力資源白皮書",
      "zh-CN": "香港零售与跨境物流业人力资源白皮书",
      en: "Retail & Logistics Cross-Border Workforce Whitepaper",
    },
    category: {
      "zh-TW": "零售物流",
      "zh-CN": "零售物流",
      en: "Retail & Logistics",
    },
    date: "2026年8月",
    pages: "6 頁",
    size: "478 KB",
    pdfUrl: "/manus-storage/whitepaper_retail_20ef17cd.pdf",
    description: {
      "zh-TW": "聚焦智慧倉儲自動化與跨境電商爆發下的靈活用工與供應鏈人才配置。",
      "zh-CN": "聚焦智慧仓储自动化与跨境电商爆发下的灵活用工与供应链人才配置。",
      en: "Optimizing smart warehousing, automated sorting, and multi-channel retail staffing.",
    },
  },
  {
    title: {
      "zh-TW": "香港醫療護理與安老服務業人才白皮書",
      "zh-CN": "香港医疗护理与安老服务业人才白皮书",
      en: "Healthcare & Elderly Care Talent Whitepaper",
    },
    category: {
      "zh-TW": "醫療安老",
      "zh-CN": "医疗安老",
      en: "Healthcare & Care",
    },
    date: "2026年8月",
    pages: "6 頁",
    size: "500 KB",
    pdfUrl: "/manus-storage/whitepaper_healthcare_ffb6bb13.pdf",
    description: {
      "zh-TW": "應對人口老齡化挑戰，探討跨境護理人員的專業認證、粵語培訓與院舍安頓。",
      "zh-CN": "应对人口老龄化挑战，探讨跨境护理人员的专业认证、粤语培训与院舍安顿。",
      en: "Addressing elderly care staffing shortages with rigorous training and qualification screening.",
    },
  },
  {
    title: {
      "zh-TW": "香港科技軟件與人工智能企業服務白皮書",
      "zh-CN": "香港科技软件与人工智能企业服务白皮书",
      en: "Tech Software & AI Enterprise Services Whitepaper",
    },
    category: {
      "zh-TW": "科技與AI",
      "zh-CN": "科技与AI",
      en: "Tech & AI",
    },
    date: "2026年8月",
    pages: "6 頁",
    size: "502 KB",
    pdfUrl: "/manus-storage/whitepaper_tech_badf8149.pdf",
    description: {
      "zh-TW": "助力香港國際創科中心建設，吸引全球高端軟件工程師與AI專才的合規戰略。",
      "zh-CN": "助力香港国际创科中心建设，吸引全球高端软件工程师与AI专才的合规战略。",
      en: "Attracting global engineering talent and driving enterprise digital transformation.",
    },
  },
];

export default function IndustryReportsSection() {
  const { lang } = useLanguage();
  const currentLang = ["zh-TW", "zh-CN", "en"].includes(lang) ? lang : "zh-TW";
  const [email, setEmail] = useState("");
  const [subscriptionState, setSubscriptionState] = useState<"idle" | "success" | "already" | "error">("idle");
  const subscribeMutation = trpc.newsletter.subscribe.useMutation();

  const handleSubscribe = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubscriptionState("idle");

    try {
      const result = await subscribeMutation.mutateAsync({
        email,
        source: "industry_reports",
      });
      setSubscriptionState(result.alreadySubscribed ? "already" : "success");
      if (result.subscribed) setEmail("");
    } catch {
      setSubscriptionState("error");
    }
  };

  const labels = {
    "zh-TW": {
      badge: "專業智庫",
      title: "行業研究報告與白皮書",
      subtitle: "下載由新奇點控股研究部與搵得迅勞務智庫撰寫的深度行業白皮書，掌握政策動向與實務策略。",
      download: "下載 PDF 報告",
      pages: "頁數",
      size: "檔案大小",
      subscribeTitle: "訂閱最新研究報告",
      subscribeSubtitle: "留下您的電郵，我們會在新報告發布時通知您。僅用於研究報告更新，可隨時取消。",
      emailLabel: "電子郵件地址",
      emailPlaceholder: "name@company.com",
      subscribeCta: "訂閱報告更新",
      subscribing: "提交中...",
      success: "訂閱成功，我們會在新報告發布時通知您。",
      already: "此電郵已經訂閱，謝謝您的關注。",
      error: "提交失敗，請檢查電郵格式後再試。",
    },
    "zh-CN": {
      badge: "专业智库",
      title: "行业研究报告与白皮书",
      subtitle: "下载由新奇点控股研究部与搵得迅劳务智库撰写的深度行业白皮书，掌握政策动向与实务策略。",
      download: "下载 PDF 报告",
      pages: "页数",
      size: "文件大小",
      subscribeTitle: "订阅最新研究报告",
      subscribeSubtitle: "留下您的邮箱，我们会在新报告发布时通知您。仅用于研究报告更新，可随时取消。",
      emailLabel: "电子邮箱地址",
      emailPlaceholder: "name@company.com",
      subscribeCta: "订阅报告更新",
      subscribing: "提交中...",
      success: "订阅成功，我们会在新报告发布时通知您。",
      already: "此邮箱已经订阅，谢谢您的关注。",
      error: "提交失败，请检查邮箱格式后再试。",
    },
    en: {
      badge: "Think Tank",
      title: "Industry Reports & Whitepapers",
      subtitle: "Download in-depth whitepapers published by Neo-Singularity Research to navigate policy and strategy.",
      download: "Download PDF",
      pages: "Pages",
      size: "Size",
      subscribeTitle: "Subscribe to research updates",
      subscribeSubtitle: "Leave your email to receive new report announcements. Used only for research updates and cancellable at any time.",
      emailLabel: "Email address",
      emailPlaceholder: "name@company.com",
      subscribeCta: "Subscribe",
      subscribing: "Submitting...",
      success: "You are subscribed. We will notify you when a new report is published.",
      already: "This email is already subscribed. Thank you for your interest.",
      error: "Something went wrong. Please check the email address and try again.",
    },
  }[currentLang];

  return (
    <section id="reports" style={{ backgroundColor: "#F8FAFC", padding: "96px 0", borderTop: "1px solid #E2E8F0" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <span className="ns-badge ns-badge-dot" style={{ marginBottom: "16px", display: "inline-block" }}>
            {labels.badge}
          </span>
          <h2 style={{ fontSize: "clamp(28px, 3vw, 40px)", fontWeight: 700, color: "#0A1628", marginBottom: "16px", letterSpacing: "-0.02em" }}>
            {labels.title}
          </h2>
          <p style={{ fontSize: "16px", color: "#64748B", maxWidth: "640px", margin: "0 auto", lineHeight: 1.6 }}>
            {labels.subtitle}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "24px" }} className="reports-grid">
          {REPORTS.map((report, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: "12px",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                transition: "transform 200ms cubic-bezier(0.23,1,0.32,1), box-shadow 200ms cubic-bezier(0.23,1,0.32,1)",
              }}
              className="report-card"
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <span style={{ backgroundColor: "#E0F2FE", color: "#0369A1", fontSize: "12px", fontWeight: 600, padding: "4px 10px", borderRadius: "4px" }}>
                    {report.category[currentLang]}
                  </span>
                  <span style={{ fontSize: "13px", color: "#94A3B8" }}>{report.date}</span>
                </div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#0A1628", marginBottom: "12px", lineHeight: 1.4 }}>
                  {report.title[currentLang]}
                </h3>
                <p style={{ fontSize: "14px", lineHeight: 1.7, color: "#475569", marginBottom: "24px" }}>
                  {report.description[currentLang]}
                </p>
              </div>

              <div>
                <div style={{ display: "flex", gap: "16px", fontSize: "13px", color: "#64748B", marginBottom: "20px", borderTop: "1px solid #F1F5F9", paddingTop: "16px" }}>
                  <span>{labels.pages}: {report.pages}</span>
                  <span>•</span>
                  <span>{labels.size}: {report.size}</span>
                </div>
                <a
                  href={report.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    width: "100%",
                    backgroundColor: "#0A1628",
                    color: "#FFFFFF",
                    fontSize: "14px",
                    fontWeight: 600,
                    padding: "12px 20px",
                    borderRadius: "6px",
                    textDecoration: "none",
                    transition: "background-color 150ms ease",
                  }}
                  className="report-btn"
                >
                  <Download size={16} />
                  <span>{labels.download}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="report-subscribe" style={{ marginTop: "56px", padding: "32px", backgroundColor: "#0A1628", borderRadius: "12px", display: "grid", gridTemplateColumns: "1fr minmax(360px, 0.8fr)", gap: "32px", alignItems: "center" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
              <Mail size={18} color="#00C4A7" aria-hidden="true" />
              <h3 style={{ color: "#FFFFFF", fontSize: "22px", fontWeight: 700, margin: 0 }}>{labels.subscribeTitle}</h3>
            </div>
            <p style={{ color: "#CBD5E1", fontSize: "14px", lineHeight: 1.7, margin: 0, maxWidth: "560px" }}>{labels.subscribeSubtitle}</p>
          </div>
          <form onSubmit={handleSubscribe} noValidate>
            <label htmlFor="report-subscription-email" style={{ display: "block", color: "#E2E8F0", fontSize: "13px", fontWeight: 600, marginBottom: "8px" }}>{labels.emailLabel}</label>
            <div style={{ display: "flex", gap: "10px" }} className="report-subscribe-form">
              <input
                id="report-subscription-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={event => { setEmail(event.target.value); if (subscriptionState !== "idle") setSubscriptionState("idle"); }}
                placeholder={labels.emailPlaceholder}
                aria-describedby="report-subscription-status"
                style={{ flex: 1, minWidth: 0, backgroundColor: "#FFFFFF", color: "#0A1628", border: "1px solid #CBD5E1", borderRadius: "6px", padding: "12px 14px", fontSize: "14px" }}
              />
              <button
                type="submit"
                disabled={subscribeMutation.isPending}
                style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", backgroundColor: "#00C4A7", color: "#0A1628", border: 0, borderRadius: "6px", padding: "12px 18px", minHeight: "46px", whiteSpace: "nowrap", fontSize: "14px", fontWeight: 700, cursor: subscribeMutation.isPending ? "wait" : "pointer" }}
              >
                {subscribeMutation.isPending ? <Loader2 size={16} className="spin-icon" aria-hidden="true" /> : null}
                <span>{subscribeMutation.isPending ? labels.subscribing : labels.subscribeCta}</span>
              </button>
            </div>
            <p id="report-subscription-status" role="status" aria-live="polite" style={{ minHeight: "22px", margin: "10px 0 0", color: subscriptionState === "error" ? "#FCA5A5" : "#99F6E4", fontSize: "13px", lineHeight: 1.5 }}>
              {subscriptionState === "success" ? labels.success : null}
              {subscriptionState === "already" ? labels.already : null}
              {subscriptionState === "error" ? labels.error : null}
            </p>
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .reports-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
        @media (max-width: 768px) {
          .reports-grid {
            grid-template-columns: 1fr !important;
          }
        }
        .report-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px -5px rgba(10, 22, 40, 0.08) !important;
          border-color: #CBD5E1 !important;
        }
        .report-btn:hover {
          background-color: #1E293B !important;
        }
        .spin-icon {
          animation: report-spin 700ms linear infinite;
        }
        @keyframes report-spin {
          to { transform: rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .spin-icon { animation: none; }
          .report-card, .report-btn { transition: none !important; }
        }
        @media (max-width: 768px) {
          .report-subscribe {
            grid-template-columns: 1fr !important;
            padding: 24px !important;
          }
          .report-subscribe-form {
            flex-direction: column;
          }
          .report-subscribe-form button {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
