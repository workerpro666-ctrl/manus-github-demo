/*
 * Industry Reports Section — Neo-Singularity Holdings Limited
 * =========================================================
 * Displays downloadable professional PDF reports generated with Typst.
 * Requires server-validated email subscription and features refined unlock success animations.
 */

import { FileText, Download, Mail, Loader2, Lock, Unlock, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import { useState, useEffect, type FormEvent } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";

interface Report {
  id: string;
  title: Record<string, string>;
  category: Record<string, string>;
  date: string;
  pages: string;
  size: string;
  description: Record<string, string>;
}

const REPORTS: Report[] = [
  {
    id: "labor-market-2026",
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
    description: {
      "zh-TW": "深入分析最新補充勞工優化計劃、行業缺口與企業合規管理實務，助您順利對接香港人力資源。",
      "zh-CN": "深入分析最新补充劳工优化计划、行业缺口与企业合规管理实务，助您顺利对接香港人力资源。",
      en: "In-depth analysis of the enhanced supplementary labor scheme, sector gaps, and enterprise compliance practices.",
    },
  },
  {
    id: "construction-labor-2026",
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
    description: {
      "zh-TW": "剖析大型基建與房屋工程的人力缺口、技能審核與地盤安全合規流程。",
      "zh-CN": "剖析大型基建与房屋工程的人力缺口、技能审核与地盘安全合规流程。",
      en: "Specialized workforce matching and safety compliance for major infrastructure projects.",
    },
  },
  {
    id: "fnb-workforce-2026",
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
    description: {
      "zh-TW": "應對連鎖餐飲擴展時的前線與廚房幫工短缺，提供合規招聘與排班指引。",
      "zh-CN": "应对连锁餐饮扩展时的前线与厨房帮工短缺，提供合规招聘与排班指引。",
      en: "Addressing front-of-house and kitchen staff shortages for chain expansion.",
    },
  },
  {
    id: "retail-logistics-2026",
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
    description: {
      "zh-TW": "聚焦智慧倉儲自動化與跨境電商爆發下的靈活用工與供應鏈人才配置。",
      "zh-CN": "聚焦智慧仓储自动化与跨境电商爆发下的灵活用工与供应链人才配置。",
      en: "Optimizing smart warehousing, automated sorting, and multi-channel retail staffing.",
    },
  },
  {
    id: "healthcare-care-2026",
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
    description: {
      "zh-TW": "應對人口老齡化挑戰，探討跨境護理人員的專業認證、粵語培訓與院舍安頓。",
      "zh-CN": "应对人口老龄化挑战，探讨跨境护理人员的专业认证、粤语培训与院舍安顿。",
      en: "Addressing elderly care staffing shortages with rigorous training and qualification screening.",
    },
  },
  {
    id: "tech-ai-2026",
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
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [subscriptionState, setSubscriptionState] = useState<"idle" | "success" | "already" | "error">("idle");
  const [animateSuccess, setAnimateSuccess] = useState(false);
  const subscribeMutation = trpc.newsletter.subscribe.useMutation();

  useEffect(() => {
    const savedToken = sessionStorage.getItem("ns_whitepaper_token");
    if (savedToken) {
      setAccessToken(savedToken);
      setIsUnlocked(true);
    }
  }, []);

  const handleUnlock = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email || !email.includes("@") || email.length < 5) {
      setSubscriptionState("error");
      return;
    }
    setSubscriptionState("idle");

    try {
      const result = await subscribeMutation.mutateAsync({
        email,
        source: "whitepaper_download_gate",
      });
      if (result.accessToken) {
        sessionStorage.setItem("ns_whitepaper_token", result.accessToken);
        setAccessToken(result.accessToken);
      }
      setIsUnlocked(true);
      setSubscriptionState(result.alreadySubscribed ? "already" : "success");
      setAnimateSuccess(true);
    } catch {
      setSubscriptionState("error");
    }
  };

  const labels = {
    "zh-TW": {
      badge: "專業智庫與白皮書",
      title: "行業研究報告與下載專區",
      subtitle: "請先輸入您的商務電子郵件以驗證並透過後端代理安全解鎖下載全部專業行業白皮書。",
      gateTitle: "輸入電郵解鎖全部白皮書下載",
      gateSubtitle: "通過後端授權驗證後即可安全下載全套 6 份深度行業研究報告。",
      emailLabel: "商務電子郵件",
      emailPlaceholder: "name@company.com",
      unlockCta: "立即驗證解鎖",
      unlocking: "後端授權驗證中...",
      unlockedTitle: "白皮書專區已成功解鎖！",
      unlockedNotice: "感謝您的訂閱與支持。全套 6 份專業行業白皮書已為您完整解鎖，您可以直接點擊下方按鈕進行安全下載。",
      alreadyNotice: "歡迎回來！此電郵先前已完成登記，下方白皮書已為您直接解鎖。",
      errorNotice: "請輸入有效的電子郵件地址後再試。",
      lockedDownload: "輸入電郵解鎖下載",
      unlockedDownload: "安全下載 PDF 報告",
      pages: "頁數",
      size: "大小",
    },
    "zh-CN": {
      badge: "专业智库与白皮书",
      title: "行业研究报告与下载专区",
      subtitle: "请先输入您的商务电子邮箱以验证并透过后端代理安全解锁下载全部专业行业白皮书。",
      gateTitle: "输入邮箱解锁全部白皮书下载",
      gateSubtitle: "通过后端授权验证后即可安全下载全套 6 份深度行业研究报告。",
      emailLabel: "商务电子邮箱",
      emailPlaceholder: "name@company.com",
      unlockCta: "立即验证解锁",
      unlocking: "后端授权验证中...",
      unlockedTitle: "白皮书专区已成功解锁！",
      unlockedNotice: "感谢您的订阅与支持。全套 6 份专业行业白皮书已为您完整解锁，您可以直接点击下方按钮进行安全下载。",
      alreadyNotice: "欢迎回来！此邮箱先前已完成登记，下方白皮书已为您直接解锁。",
      errorNotice: "请输入有效的电子邮箱地址后再试。",
      lockedDownload: "输入邮箱解锁下载",
      unlockedDownload: "安全下载 PDF 报告",
      pages: "页数",
      size: "大小",
    },
    en: {
      badge: "Think Tank & Whitepapers",
      title: "Industry Reports & Download Center",
      subtitle: "Enter your business email below to verify and securely unlock all professional whitepapers.",
      gateTitle: "Enter Email to Unlock All Whitepapers",
      gateSubtitle: "Verify via server-backed token authorization to securely download all 6 in-depth industry reports.",
      emailLabel: "Business Email",
      emailPlaceholder: "name@company.com",
      unlockCta: "Verify & Unlock",
      unlocking: "Authorizing...",
      unlockedTitle: "Whitepapers Successfully Unlocked!",
      unlockedNotice: "Thank you for subscribing. All 6 professional industry reports are now unlocked for secure download below.",
      alreadyNotice: "Welcome back! This email is already registered; your whitepapers are unlocked.",
      errorNotice: "Please enter a valid business email address and try again.",
      lockedDownload: "Enter Email to Unlock",
      unlockedDownload: "Secure Download PDF",
      pages: "Pages",
      size: "Size",
    },
  }[currentLang];

  return (
    <section id="reports" style={{ backgroundColor: "#F8FAFC", padding: "96px 0", borderTop: "1px solid #E2E8F0" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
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

        {/* Email Gate Box / Success Card */}
        {!isUnlocked ? (
          <div style={{ maxWidth: "720px", margin: "0 auto 56px auto", backgroundColor: "#0A1628", borderRadius: "16px", padding: "40px", color: "#FFFFFF", boxShadow: "0 10px 30px rgba(10,22,40,0.15)" }}>
            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "rgba(0,196,167,0.15)", color: "#00C4A7", marginBottom: "12px" }}>
                <Lock size={22} />
              </div>
              <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}>{labels.gateTitle}</h3>
              <p style={{ fontSize: "14px", color: "#CBD5E1", margin: 0, lineHeight: 1.6 }}>{labels.gateSubtitle}</p>
            </div>

            <form onSubmit={handleUnlock} noValidate style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
              <input
                id="report-subscription-email"
                type="email"
                required
                value={email}
                onChange={e => { setEmail(e.target.value); if (subscriptionState === "error") setSubscriptionState("idle"); }}
                placeholder={labels.emailPlaceholder}
                style={{
                  flex: "1 1 280px",
                  padding: "14px 18px",
                  borderRadius: "6px",
                  border: "1px solid rgba(255,255,255,0.2)",
                  backgroundColor: "rgba(255,255,255,0.07)",
                  color: "#FFFFFF",
                  fontSize: "15px",
                  outline: "none",
                }}
              />
              <button
                type="submit"
                disabled={subscribeMutation.isPending}
                style={{
                  backgroundColor: "#00C4A7",
                  color: "#0A1628",
                  fontWeight: 700,
                  padding: "14px 28px",
                  borderRadius: "6px",
                  border: "none",
                  cursor: subscribeMutation.isPending ? "wait" : "pointer",
                  fontSize: "15px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  flexShrink: 0,
                  transition: "background-color 150ms ease",
                }}
              >
                {subscribeMutation.isPending ? <Loader2 size={16} className="spin-icon" aria-hidden="true" /> : <Unlock size={16} />}
                <span>{subscribeMutation.isPending ? labels.unlocking : labels.unlockCta}</span>
              </button>
            </form>

            {subscriptionState === "error" && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginTop: "14px", color: "#F87171", fontSize: "13px", fontWeight: 600 }}>
                <AlertCircle size={16} />
                <span>{labels.errorNotice}</span>
              </div>
            )}
          </div>
        ) : (
          <div
            style={{
              maxWidth: "720px",
              margin: "0 auto 40px auto",
              backgroundColor: "#064E3B",
              border: "1px solid #059669",
              borderRadius: "16px",
              padding: "28px 32px",
              color: "#ECFDF5",
              boxShadow: "0 10px 25px -5px rgba(5, 150, 105, 0.25)",
              animation: animateSuccess ? "successCardPop 500ms cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards" : "none",
            }}
            className="success-unlocked-card"
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
              <div style={{ backgroundColor: "rgba(52, 211, 153, 0.2)", borderRadius: "50%", padding: "10px", color: "#34D399", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Sparkles size={26} className={animateSuccess ? "sparkle-spin" : ""} />
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: "18px", fontWeight: 700, color: "#FFFFFF", marginBottom: "6px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <span>{labels.unlockedTitle}</span>
                  <CheckCircle2 size={18} color="#34D399" />
                </h4>
                <p style={{ fontSize: "14px", lineHeight: 1.6, color: "#D1FAE5", margin: 0 }}>
                  {subscriptionState === "already" ? labels.alreadyNotice : labels.unlockedNotice}
                </p>
              </div>
            </div>
          </div>
        )}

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
                opacity: isUnlocked ? 1 : 0.85,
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

                {isUnlocked ? (
                  <a
                    href={`/api/download-report?token=${encodeURIComponent(accessToken || "")}&reportId=${encodeURIComponent(report.id)}`}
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
                    <span>{labels.unlockedDownload}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const input = document.getElementById("report-subscription-email") as HTMLInputElement;
                      if (input) input.focus();
                    }}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      width: "100%",
                      backgroundColor: "#F1F5F9",
                      color: "#64748B",
                      fontSize: "14px",
                      fontWeight: 600,
                      padding: "12px 20px",
                      borderRadius: "6px",
                      border: "1px dashed #CBD5E1",
                      cursor: "pointer",
                      transition: "background-color 150ms ease",
                    }}
                  >
                    <Lock size={15} />
                    <span>{labels.lockedDownload}</span>
                  </button>
                )}
              </div>
            </div>
          ))}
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
        @keyframes successCardPop {
          0% {
            opacity: 0;
            transform: scale(0.92) translateY(10px);
          }
          70% {
            transform: scale(1.02) translateY(-2px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .sparkle-spin {
          animation: sparkleSpin 1.2s ease-in-out infinite alternate;
        }
        @keyframes sparkleSpin {
          0% { transform: scale(1) rotate(0deg); }
          100% { transform: scale(1.15) rotate(12deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .spin-icon, .sparkle-spin, .success-unlocked-card { animation: none !important; }
          .report-card, .report-btn { transition: none !important; }
        }
      `}</style>
    </section>
  );
}
