/*
 * Management Consulting Page
 * ==========================
 * Design Read: Service detail page for enterprise B2B audience,
 * with a premium/professional vibe, leaning toward Swiss Modernism 2.0.
 * Dials: DESIGN_VARIANCE 6 / MOTION_INTENSITY 5 / VISUAL_DENSITY 5
 *
 * Layout families used:
 * 1. Asymmetric Hero (text-heavy left)
 * 2. Alternating zigzag (max 2)
 * 3. Bento grid (asymmetric)
 * 4. Process horizontal steps
 * 5. FAQ accordion
 * 6. CTA band
 */

import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import React, { useEffect, useRef, useState } from "react";

function useScrollVisible(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

const content = {
  "zh-TW": {
    eyebrow: "管理諮詢",
    headline: "以數據驅動決策，以策略引領增長",
    subheadline: "從企業策略規劃、組織變革到營運優化，我們協助企業在複雜的商業環境中找到清晰的增長路徑。",
    ctaPrimary: "預約策略諮詢",
    ctaSecondary: "查看案例",
    capabilities: [
      {
        title: "企業策略與商業模式",
        desc: "市場進入策略、競爭定位分析、商業模式創新、併購整合規劃。協助企業在不確定環境中制定可執行的增長藍圖。",
        accent: true,
      },
      {
        title: "組織設計與變革管理",
        desc: "組織架構重組、管治模式優化、變革路線圖設計、領導力發展。確保組織能力與策略目標對齊。",
        accent: false,
      },
      {
        title: "營運與流程優化",
        desc: "供應鏈診斷、業務流程再造、精益管理導入、成本結構優化。以數據分析為基礎，提升營運效率 20-40%。",
        accent: false,
      },
      {
        title: "財務管理與估值",
        desc: "資本投資分析、企業估值、預算管控體系建設、財務盡職調查。為重大商業決策提供量化依據。",
        accent: true,
      },
      {
        title: "市場推廣策略",
        desc: "品牌定位、客戶細分、定價策略、渠道優化、數位行銷策略。以客戶洞察驅動收入增長。",
        accent: false,
      },
      {
        title: "ESG 與可持續發展",
        desc: "ESG 報告撰寫與審核、碳中和路徑規劃、可持續供應鏈設計。滿足港交所披露要求，提升企業社會責任形象。",
        accent: false,
      },
    ],
    industriesTitle: "行業專長",
    industries: ["金融服務", "製造與工業", "零售與消費品", "科技與電信", "醫療與生命科學", "能源與基建"],
    processTitle: "諮詢方法論",
    processSteps: [
      { title: "診斷", desc: "深度訪談與數據分析，識別核心問題與機遇" },
      { title: "設計", desc: "制定策略方案，量化預期成果與實施路徑" },
      { title: "實施", desc: "與客戶團隊協作落地，確保知識轉移" },
      { title: "追蹤", desc: "建立 KPI 體系，持續監測與迭代優化" },
    ],
    casesTitle: "策略諮詢與組織優化模組",
    casesSubtitle: "以下為常見的管理諮詢專案架構與實施範疇（可依企業現狀客製）：",
    cases: [
      { tag: "金融科技與合規", title: "跨境金融與合規治理架構設計", desc: "協助企業構建亞太區合規與風險管理架構，優化跨國營運流程，對接多國監管審查要求。" },
      { tag: "營運與供應鏈", title: "零售與製造企業供應鏈數位重塑", desc: "基於數據分析診斷供應鏈瓶頸，制定精益管理與多渠道推廣路線圖，提升整體營運效率。" },
    ],
    faqTitle: "常見問題",
    faqs: [
      { q: "諮詢項目通常需要多長時間？", a: "視項目範圍而定。策略診斷通常 4-6 週，全面的組織變革項目可能需要 3-6 個月。我們會在項目啟動前明確時間表與交付物。" },
      { q: "你們的顧問團隊有什麼背景？", a: "我們的顧問來自國際頂級諮詢公司（麥肯錫、波士頓、德勤等）及跨國企業高管層，平均擁有 10 年以上的行業經驗。" },
      { q: "如何衡量諮詢項目的成效？", a: "每個項目啟動時都會設定明確的 KPI 與成功指標。我們提供項目後 6 個月的追蹤服務，確保建議方案落地並產生實際成效。" },
      { q: "是否提供中小企業服務？", a: "是的。我們提供針對中小企業的精簡諮詢方案，聚焦最關鍵的 1-2 個問題，以較短的週期和合理的預算交付高價值成果。" },
    ],
    ctaBandTitle: "讓我們一起找到增長的答案",
    ctaBandDesc: "預約 30 分鐘免費策略諮詢，了解我們如何協助您的企業突破瓶頸。",
    ctaBandBtn: "預約免費諮詢",
  },
  "zh-CN": {
    eyebrow: "管理咨询",
    headline: "以数据驱动决策，以策略引领增长",
    subheadline: "从企业策略规划、组织变革到运营优化，我们协助企业在复杂的商业环境中找到清晰的增长路径。",
    ctaPrimary: "预约策略咨询",
    ctaSecondary: "查看案例",
    capabilities: [
      {
        title: "企业策略与商业模式",
        desc: "市场进入策略、竞争定位分析、商业模式创新、并购整合规划。协助企业在不确定环境中制定可执行的增长蓝图。",
        accent: true,
      },
      {
        title: "组织设计与变革管理",
        desc: "组织架构重组、管治模式优化、变革路线图设计、领导力发展。确保组织能力与策略目标对齐。",
        accent: false,
      },
      {
        title: "运营与流程优化",
        desc: "供应链诊断、业务流程再造、精益管理导入、成本结构优化。以数据分析为基础，提升运营效率 20-40%。",
        accent: false,
      },
      {
        title: "财务管理与估值",
        desc: "资本投资分析、企业估值、预算管控体系建设、财务尽职调查。为重大商业决策提供量化依据。",
        accent: true,
      },
      {
        title: "市场推广策略",
        desc: "品牌定位、客户细分、定价策略、渠道优化、数字营销策略。以客户洞察驱动收入增长。",
        accent: false,
      },
      {
        title: "ESG 与可持续发展",
        desc: "ESG 报告撰写与审核、碳中和路径规划、可持续供应链设计。满足港交所披露要求，提升企业社会责任形象。",
        accent: false,
      },
    ],
    industriesTitle: "行业专长",
    industries: ["金融服务", "制造与工业", "零售与消费品", "科技与电信", "医疗与生命科学", "能源与基建"],
    processTitle: "咨询方法论",
    processSteps: [
      { title: "诊断", desc: "深度访谈与数据分析，识别核心问题与机遇" },
      { title: "设计", desc: "制定策略方案，量化预期成果与实施路径" },
      { title: "实施", desc: "与客户团队协作落地，确保知识转移" },
      { title: "追踪", desc: "建立 KPI 体系，持续监测与迭代优化" },
    ],
    casesTitle: "策略咨询与组织优化模块",
    casesSubtitle: "以下为常见的管理咨询专案架构与实施范畴（可依企业现状客制）：",
    cases: [
      { tag: "金融科技与合规", title: "跨境金融与合规治理架构设计", desc: "协助企业构建亚太区合规与风险管理架构，优化跨国运营流程，对接多国监管审查要求。" },
      { tag: "运营与供应链", title: "零售与制造企业供应链数字重塑", desc: "基于数据分析诊断供应链瓶颈，制定精益管理与多渠道推广路线图，提升整体运营效率。" },
    ],
    faqTitle: "常见问题",
    faqs: [
      { q: "咨询项目通常需要多长时间？", a: "视项目范围而定。策略诊断通常 4-6 周，全面的组织变革项目可能需要 3-6 个月。我们会在项目启动前明确时间表与交付物。" },
      { q: "你们的顾问团队有什么背景？", a: "我们的顾问来自国际顶级咨询公司（麦肯锡、波士顿、德勤等）及跨国企业高管层，平均拥有 10 年以上的行业经验。" },
      { q: "如何衡量咨询项目的成效？", a: "每个项目启动时都会设定明确的 KPI 与成功指标。我们提供项目后 6 个月的追踪服务，确保建议方案落地并产生实际成效。" },
      { q: "是否提供中小企业服务？", a: "是的。我们提供针对中小企业的精简咨询方案，聚焦最关键的 1-2 个问题，以较短的周期和合理的预算交付高价值成果。" },
    ],
    ctaBandTitle: "让我们一起找到增长的答案",
    ctaBandDesc: "预约 30 分钟免费策略咨询，了解我们如何协助您的企业突破瓶颈。",
    ctaBandBtn: "预约免费咨询",
  },
  en: {
    eyebrow: "Management Consulting",
    headline: "Data-Driven Decisions, Strategy-Led Growth",
    subheadline: "From corporate strategy and organisational change to operational excellence, we help businesses find clear growth paths in complex environments.",
    ctaPrimary: "Book Strategy Session",
    ctaSecondary: "View Case Studies",
    capabilities: [
      {
        title: "Corporate Strategy & Business Models",
        desc: "Market entry strategy, competitive positioning, business model innovation, M&A integration planning. Helping enterprises build executable growth blueprints in uncertain environments.",
        accent: true,
      },
      {
        title: "Organisation Design & Change Management",
        desc: "Organisational restructuring, governance optimisation, change roadmap design, leadership development. Ensuring organisational capability aligns with strategic objectives.",
        accent: false,
      },
      {
        title: "Operations & Process Optimisation",
        desc: "Supply chain diagnostics, business process reengineering, lean management, cost structure optimisation. Data-driven improvements delivering 20-40% efficiency gains.",
        accent: false,
      },
      {
        title: "Financial Management & Valuation",
        desc: "Capital investment analysis, business valuation, budgetary control systems, financial due diligence. Providing quantitative basis for major business decisions.",
        accent: true,
      },
      {
        title: "Marketing Strategy",
        desc: "Brand positioning, customer segmentation, pricing strategy, channel optimisation, digital marketing strategy. Customer insight-driven revenue growth.",
        accent: false,
      },
      {
        title: "ESG & Sustainability",
        desc: "ESG report preparation and audit, carbon neutrality pathway planning, sustainable supply chain design. Meeting HKEX disclosure requirements and enhancing CSR profile.",
        accent: false,
      },
    ],
    industriesTitle: "Industry Expertise",
    industries: ["Financial Services", "Manufacturing & Industrial", "Retail & Consumer", "Technology & Telecom", "Healthcare & Life Sciences", "Energy & Infrastructure"],
    processTitle: "Our Methodology",
    processSteps: [
      { title: "Diagnose", desc: "Deep interviews and data analysis to identify core issues and opportunities" },
      { title: "Design", desc: "Develop strategic solutions with quantified outcomes and implementation paths" },
      { title: "Implement", desc: "Collaborate with client teams to execute, ensuring knowledge transfer" },
      { title: "Track", desc: "Establish KPI frameworks for continuous monitoring and iterative optimisation" },
    ],
    casesTitle: "Strategic Consulting & Optimisation Modules",
    casesSubtitle: "Representative management consulting engagement frameworks (fully customisable):",
    cases: [
      { tag: "Fintech & Compliance", title: "Cross-Border Compliance & Governance Architecture", desc: "Assisting enterprises in designing regional compliance and risk management frameworks to navigate regulatory reviews." },
      { tag: "Operations & Supply Chain", title: "Supply Chain Digital Transformation & Lean Management", desc: "Diagnosing operational bottlenecks using data analytics to formulate execution roadmaps and drive efficiency." },
    ],
    faqTitle: "Frequently Asked Questions",
    faqs: [
      { q: "How long does a consulting engagement typically take?", a: "It depends on scope. Strategy diagnostics typically take 4-6 weeks, while comprehensive organisational change projects may require 3-6 months. We clarify timelines and deliverables before project kickoff." },
      { q: "What backgrounds do your consultants have?", a: "Our consultants come from top-tier international firms (McKinsey, BCG, Deloitte, etc.) and multinational C-suite roles, with an average of 10+ years of industry experience." },
      { q: "How do you measure consulting engagement success?", a: "Every project begins with clearly defined KPIs and success metrics. We provide 6-month post-project tracking to ensure recommendations are implemented and delivering real results." },
      { q: "Do you serve SMEs?", a: "Yes. We offer streamlined consulting packages for SMEs, focusing on the 1-2 most critical issues, delivering high-value outcomes within shorter timelines and reasonable budgets." },
    ],
    ctaBandTitle: "Let's find the answer to growth together",
    ctaBandDesc: "Book a complimentary 30-minute strategy session to learn how we can help your business break through.",
    ctaBandBtn: "Book Free Consultation",
  },
};

export default function Consulting() {
  const { lang } = useLanguage();
  const t = content[lang];
  const heroRef = useScrollVisible();
  const capRef = useScrollVisible();
  const indRef = useScrollVisible();
  const processRef = useScrollVisible();
  const faqRef = useScrollVisible();

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FFFFFF", fontFamily: '"Geist", "Noto Sans TC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif' }}>
      <Header />

      {/* Hero: Text-heavy left, minimal right accent */}
      <section style={{ paddingTop: "120px", paddingBottom: "80px", backgroundColor: "#FFFFFF" }}>
        <div ref={heroRef.ref} style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "64px", alignItems: "center", opacity: heroRef.visible ? 1 : 0, transform: heroRef.visible ? "translateY(0)" : "translateY(24px)", transition: "all 500ms cubic-bezier(0.23,1,0.32,1)" }} className="consulting-hero-grid">
          <div>
            <p style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#00C4A7", marginBottom: "16px" }}>{t.eyebrow}</p>
            <h1 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 700, color: "#0A1628", lineHeight: 1.15, marginBottom: "20px", letterSpacing: "-0.02em" }}>{t.headline}</h1>
            <p style={{ fontSize: "17px", lineHeight: 1.7, color: "#475569", marginBottom: "32px", maxWidth: "520px" }}>{t.subheadline}</p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href="/#contact" style={{ display: "inline-flex", alignItems: "center", padding: "14px 28px", backgroundColor: "#0A1628", color: "#FFFFFF", borderRadius: "6px", fontSize: "14px", fontWeight: 600, textDecoration: "none", transition: "background-color 200ms" }} onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#1E293B")} onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#0A1628")}>{t.ctaPrimary}</a>
              <a href="#capabilities" style={{ display: "inline-flex", alignItems: "center", padding: "14px 28px", border: "1px solid #E2E8F0", color: "#0A1628", borderRadius: "6px", fontSize: "14px", fontWeight: 600, textDecoration: "none", transition: "border-color 200ms" }} onMouseEnter={e => (e.currentTarget.style.borderColor = "#0A1628")} onMouseLeave={e => (e.currentTarget.style.borderColor = "#E2E8F0")}>{t.ctaSecondary}</a>
            </div>
          </div>
          {/* Right: Abstract chart visual */}
          <div style={{ height: "320px", borderRadius: "8px", background: "linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%)", display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "32px", position: "relative" }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "12px", height: "200px" }}>
              {[45, 65, 55, 80, 70, 90, 85].map((h, i) => (
                <div key={i} style={{ width: "24px", height: `${h}%`, backgroundColor: i === 5 ? "#00C4A7" : i === 6 ? "#0A1628" : "#E2E8F0", borderRadius: "4px 4px 0 0", transition: "height 600ms cubic-bezier(0.23,1,0.32,1)", transitionDelay: `${i * 80}ms` }} />
              ))}
            </div>
            <div style={{ position: "absolute", top: "24px", left: "24px", fontSize: "11px", color: "#94A3B8", fontWeight: 500, letterSpacing: "0.04em" }}>GROWTH INDEX</div>
          </div>
        </div>
      </section>

      {/* Capabilities: Asymmetric Bento grid (2 accent + 4 regular) */}
      <section id="capabilities" style={{ backgroundColor: "#F8FAFC", padding: "80px 0" }}>
        <div ref={capRef.ref} style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", opacity: capRef.visible ? 1 : 0, transform: capRef.visible ? "translateY(0)" : "translateY(20px)", transition: "all 500ms cubic-bezier(0.23,1,0.32,1)" }}>
          <h2 style={{ fontSize: "clamp(28px, 3vw, 40px)", fontWeight: 700, color: "#0A1628", marginBottom: "48px" }}>{t.eyebrow}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "16px" }} className="consulting-cap-grid">
            {t.capabilities.map((cap, i) => (
              <div key={i} style={{ padding: "32px", borderRadius: "8px", border: cap.accent ? "none" : "1px solid #E2E8F0", backgroundColor: cap.accent ? "#0A1628" : "#FFFFFF", gridColumn: i === 0 ? "span 1" : undefined, transition: "box-shadow 200ms, transform 200ms" }} onMouseEnter={e => { if (!cap.accent) { e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.06)"; e.currentTarget.style.transform = "translateY(-2px)"; }}} onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}>
                <h3 style={{ fontSize: "18px", fontWeight: 600, color: cap.accent ? "#FFFFFF" : "#0A1628", marginBottom: "12px" }}>{cap.title}</h3>
                <p style={{ fontSize: "14px", lineHeight: 1.7, color: cap.accent ? "#A0AEC0" : "#64748B" }}>{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Expertise: Horizontal pills */}
      <section style={{ backgroundColor: "#FFFFFF", padding: "64px 0" }}>
        <div ref={indRef.ref} style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", opacity: indRef.visible ? 1 : 0, transform: indRef.visible ? "translateY(0)" : "translateY(16px)", transition: "all 500ms cubic-bezier(0.23,1,0.32,1)" }}>
          <h2 style={{ fontSize: "clamp(24px, 2.5vw, 32px)", fontWeight: 700, color: "#0A1628", marginBottom: "28px" }}>{t.industriesTitle}</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            {t.industries.map((ind, i) => (
              <span key={i} style={{ padding: "10px 20px", borderRadius: "6px", border: "1px solid #E2E8F0", fontSize: "14px", fontWeight: 500, color: "#475569", backgroundColor: "#F8FAFC" }}>{ind}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Process: Horizontal 4 steps */}
      <section style={{ backgroundColor: "#F8FAFC", padding: "80px 0" }}>
        <div ref={processRef.ref} style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", opacity: processRef.visible ? 1 : 0, transform: processRef.visible ? "translateY(0)" : "translateY(20px)", transition: "all 500ms cubic-bezier(0.23,1,0.32,1)" }}>
          <h2 style={{ fontSize: "clamp(28px, 3vw, 36px)", fontWeight: 700, color: "#0A1628", marginBottom: "48px", textAlign: "center" }}>{t.processTitle}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px" }} className="consulting-process-grid">
            {t.processSteps.map((step, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "#0A1628", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: "16px", fontWeight: 700 }}>
                  {i + 1}
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 600, color: "#0A1628", marginBottom: "8px" }}>{step.title}</h3>
                <p style={{ fontSize: "13px", lineHeight: 1.6, color: "#64748B" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section style={{ backgroundColor: "#F8FAFC", padding: "80px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ marginBottom: "48px", textAlign: "center" }}>
            <h2 style={{ fontSize: "clamp(28px, 3vw, 36px)", fontWeight: 700, color: "#0A1628", marginBottom: "12px" }}>{t.casesTitle}</h2>
            <p style={{ fontSize: "15px", color: "#64748B", maxWidth: "600px", margin: "0 auto" }}>{t.casesSubtitle}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "24px" }} className="consulting-cases-grid">
            {t.cases.map((item, idx) => (
              <div key={idx} style={{ backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "10px", padding: "32px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                <span style={{ display: "inline-block", backgroundColor: "#DBEAFE", color: "#1E40AF", fontSize: "12px", fontWeight: 600, padding: "4px 10px", borderRadius: "4px", marginBottom: "14px" }}>{item.tag}</span>
                <h3 style={{ fontSize: "18px", fontWeight: 650, color: "#0A1628", marginBottom: "10px" }}>{item.title}</h3>
                <p style={{ fontSize: "14px", lineHeight: 1.7, color: "#475569", margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section style={{ backgroundColor: "#FFFFFF", padding: "80px 0" }}>
        <div ref={faqRef.ref} style={{ maxWidth: "720px", margin: "0 auto", padding: "0 24px", opacity: faqRef.visible ? 1 : 0, transform: faqRef.visible ? "translateY(0)" : "translateY(20px)", transition: "all 500ms cubic-bezier(0.23,1,0.32,1)" }}>
          <h2 style={{ fontSize: "clamp(28px, 3vw, 36px)", fontWeight: 700, color: "#0A1628", marginBottom: "40px", textAlign: "center" }}>{t.faqTitle}</h2>
          {t.faqs.map((faq, i) => (
            <div key={i} style={{ borderBottom: "1px solid #E2E8F0", paddingBottom: "16px", marginBottom: "16px" }}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: "100%", textAlign: "left", background: "none", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0" }}>
                <span style={{ fontSize: "16px", fontWeight: 600, color: "#0A1628" }}>{faq.q}</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" style={{ transform: openFaq === i ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 200ms", flexShrink: 0 }}><path d="M5 8l5 5 5-5"/></svg>
              </button>
              <div style={{ maxHeight: openFaq === i ? "200px" : "0", overflow: "hidden", transition: "max-height 300ms cubic-bezier(0.23,1,0.32,1)" }}>
                <p style={{ fontSize: "14px", lineHeight: 1.7, color: "#64748B", paddingTop: "8px", paddingBottom: "8px" }}>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Band */}
      <section id="contact" style={{ backgroundColor: "#0A1628", padding: "64px 0" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 700, color: "#FFFFFF", marginBottom: "12px" }}>{t.ctaBandTitle}</h2>
          <p style={{ fontSize: "15px", color: "#A0AEC0", marginBottom: "28px" }}>{t.ctaBandDesc}</p>
          <a href="/#contact" style={{ display: "inline-flex", alignItems: "center", padding: "14px 32px", backgroundColor: "#00C4A7", color: "#0A1628", borderRadius: "6px", fontSize: "14px", fontWeight: 700, textDecoration: "none", transition: "background-color 200ms" }} onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#00D4B4")} onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#00C4A7")}>{t.ctaBandBtn}</a>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .consulting-hero-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .consulting-cap-grid { grid-template-columns: 1fr !important; }
          .consulting-process-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .consulting-cases-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
