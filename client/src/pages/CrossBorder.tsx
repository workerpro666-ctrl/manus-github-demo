/*
 * Cross-Border Services Page
 * ==========================
 * Design Read: Service detail page for enterprise B2B audience,
 * with a premium/professional vibe, leaning toward Swiss Modernism 2.0.
 * Dials: DESIGN_VARIANCE 6 / MOTION_INTENSITY 5 / VISUAL_DENSITY 5
 * Design system: shadcn/ui + Tailwind v4 (project standard)
 *
 * Layout families used:
 * 1. Asymmetric Hero (60/40)
 * 2. Two-column feature grid (alternating)
 * 3. Stats row
 * 4. Vertical timeline / process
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
    eyebrow: "跨境服務",
    headline: "打通中港跨境商務全鏈路",
    subheadline: "從公司架構設計、合規申報到跨境支付與物流協調，協助企業以香港為樞紐，高效連接中國內地與國際市場。",
    ctaPrimary: "預約諮詢",
    ctaSecondary: "下載服務手冊",
    statsTitle: "服務實績",
    stats: [
      { value: "200+", label: "跨境企業客戶" },
      { value: "5", label: "服務市場" },
      { value: "HK$3.2B", label: "年處理貿易額" },
      { value: "72hr", label: "平均開戶週期" },
    ],
    servicesTitle: "服務範疇",
    servicesDesc: "涵蓋跨境商務的核心環節，從架構設計到日常營運",
    services: [
      {
        title: "香港公司設立與架構設計",
        desc: "根據業務模式設計最優公司架構：貿易公司、採購中心、區域總部或控股公司。處理公司註冊、商業登記、公司秘書及註冊地址服務。",
        icon: "building",
      },
      {
        title: "跨境支付與銀行開戶",
        desc: "協助企業開設多幣種商業帳戶，對接國際銀行體系。處理盡職調查文件準備、業務計劃書撰寫與銀行面談安排。",
        icon: "wallet",
      },
      {
        title: "進出口合規與報關",
        desc: "管理進出口申報、產地來源證申請、貿易單一窗口對接。確保貿易文件（商業發票、裝箱單、提單）完整合規。",
        icon: "clipboard",
      },
      {
        title: "稅務規劃與離岸申索",
        desc: "基於香港地域來源徵稅原則，分析利潤來源、設計合規稅務架構。協助準備離岸利潤申索所需的交易記錄與證據文件。",
        icon: "calculator",
      },
      {
        title: "供應鏈與物流協調",
        desc: "協調中國內地供應商管理、品質控制、出貨安排與轉口貿易。對接香港自由港優勢，優化區域物流成本。",
        icon: "truck",
      },
      {
        title: "內地市場進入策略",
        desc: "利用 CEPA 框架優惠准入條件，協助香港企業進入內地市場。處理內地公司設立、牌照申請與合規要求。",
        icon: "map",
      },
    ],
    processTitle: "合作流程",
    processSteps: [
      { step: "01", title: "需求診斷", desc: "了解您的貿易模式、供應鏈結構與目標市場，評估最優架構方案。" },
      { step: "02", title: "架構設計", desc: "設計公司架構、合約鏈路與稅務安排，確保商業實質與合規要求。" },
      { step: "03", title: "落地執行", desc: "處理公司註冊、銀行開戶、合規申報等實務工作，通常 4-6 週完成。" },
      { step: "04", title: "持續支援", desc: "提供年度審計、稅務申報、公司秘書與合規更新等持續營運支援。" },
    ],
    casesTitle: "實務架構與應用場景",
    casesSubtitle: "以下為跨境服務的典型業務架構與實踐模組（可依企業實際需求調整）：",
    cases: [
      { tag: "跨境電商與貿易", title: "跨境電商區域總部與採購中心架構", desc: "協助企業搭建香港控股架構，對接多幣種商業銀行，支援合規稅務規劃與高效資金調撥。" },
      { tag: "先進製造業", title: "亞太轉口貿易與合規物流結算樞紐", desc: "利用香港自由港優勢建立轉口貿易與合規物流結算鏈路，協助製造企業降低綜合營運成本。" },
    ],
    faqTitle: "常見問題",
    faqs: [
      { q: "設立香港公司需要多長時間？", a: "標準流程約 5-7 個工作天即可完成公司註冊。如需同步開設銀行帳戶，整體流程約 4-6 週。" },
      { q: "香港公司可以直接在內地經營嗎？", a: "香港公司可與內地企業進行貿易，但不能直接在內地經營。如需在內地設立辦公室、僱用員工或開具發票，需另行設立內地實體。" },
      { q: "離岸利潤是否自動免稅？", a: "並非自動免稅。香港稅務局會審查公司的實際營運活動、合約簽訂地點、決策地點等因素。需要充分的文件證據支持離岸申索。" },
      { q: "跨境支付有哪些注意事項？", a: "銀行會進行詳細的盡職調查，需要準備業務計劃、交易對手資料、合約文件與預期交易量等資料。建議在開戶前做好充分準備。" },
    ],
    ctaBandTitle: "準備好拓展跨境業務了嗎？",
    ctaBandDesc: "與我們的跨境服務團隊預約免費諮詢，獲取量身定制的架構方案。",
    ctaBandBtn: "預約免費諮詢",
  },
  "zh-CN": {
    eyebrow: "跨境服务",
    headline: "打通中港跨境商务全链路",
    subheadline: "从公司架构设计、合规申报到跨境支付与物流协调，协助企业以香港为枢纽，高效连接中国内地与国际市场。",
    ctaPrimary: "预约咨询",
    ctaSecondary: "下载服务手册",
    statsTitle: "服务实绩",
    stats: [
      { value: "200+", label: "跨境企业客户" },
      { value: "5", label: "服务市场" },
      { value: "HK$3.2B", label: "年处理贸易额" },
      { value: "72hr", label: "平均开户周期" },
    ],
    servicesTitle: "服务范畴",
    servicesDesc: "涵盖跨境商务的核心环节，从架构设计到日常运营",
    services: [
      {
        title: "香港公司设立与架构设计",
        desc: "根据业务模式设计最优公司架构：贸易公司、采购中心、区域总部或控股公司。处理公司注册、商业登记、公司秘书及注册地址服务。",
        icon: "building",
      },
      {
        title: "跨境支付与银行开户",
        desc: "协助企业开设多币种商业账户，对接国际银行体系。处理尽职调查文件准备、业务计划书撰写与银行面谈安排。",
        icon: "wallet",
      },
      {
        title: "进出口合规与报关",
        desc: "管理进出口申报、产地来源证申请、贸易单一窗口对接。确保贸易文件（商业发票、装箱单、提单）完整合规。",
        icon: "clipboard",
      },
      {
        title: "税务规划与离岸申索",
        desc: "基于香港地域来源征税原则，分析利润来源、设计合规税务架构。协助准备离岸利润申索所需的交易记录与证据文件。",
        icon: "calculator",
      },
      {
        title: "供应链与物流协调",
        desc: "协调中国内地供应商管理、品质控制、出货安排与转口贸易。对接香港自由港优势，优化区域物流成本。",
        icon: "truck",
      },
      {
        title: "内地市场进入策略",
        desc: "利用 CEPA 框架优惠准入条件，协助香港企业进入内地市场。处理内地公司设立、牌照申请与合规要求。",
        icon: "map",
      },
    ],
    processTitle: "合作流程",
    processSteps: [
      { step: "01", title: "需求诊断", desc: "了解您的贸易模式、供应链结构与目标市场，评估最优架构方案。" },
      { step: "02", title: "架构设计", desc: "设计公司架构、合约链路与税务安排，确保商业实质与合规要求。" },
      { step: "03", title: "落地执行", desc: "处理公司注册、银行开户、合规申报等实务工作，通常 4-6 周完成。" },
      { step: "04", title: "持续支援", desc: "提供年度审计、税务申报、公司秘书与合规更新等持续运营支援。" },
    ],
    casesTitle: "实务架构与应用场景",
    casesSubtitle: "以下为跨境服务的典型业务架构与实践模块（可依企业实际需求调整）：",
    cases: [
      { tag: "跨境电商与贸易", title: "跨境电商区域总部与采购中心架构", desc: "协助企业搭建香港控股架构，对接多币种商业银行，支持合规税务规划与高效资金调拨。" },
      { tag: "先进制造业", title: "亚太转口贸易与合规物流结算枢纽", desc: "利用香港自由港优势建立转口贸易与合规物流结算链路，协助制造企业降低综合运营成本。" },
    ],
    faqTitle: "常见问题",
    faqs: [
      { q: "设立香港公司需要多长时间？", a: "标准流程约 5-7 个工作日即可完成公司注册。如需同步开设银行账户，整体流程约 4-6 周。" },
      { q: "香港公司可以直接在内地经营吗？", a: "香港公司可与内地企业进行贸易，但不能直接在内地经营。如需在内地设立办公室、雇用员工或开具发票，需另行设立内地实体。" },
      { q: "离岸利润是否自动免税？", a: "并非自动免税。香港税务局会审查公司的实际运营活动、合约签订地点、决策地点等因素。需要充分的文件证据支持离岸申索。" },
      { q: "跨境支付有哪些注意事项？", a: "银行会进行详细的尽职调查，需要准备业务计划、交易对手资料、合约文件与预期交易量等资料。建议在开户前做好充分准备。" },
    ],
    ctaBandTitle: "准备好拓展跨境业务了吗？",
    ctaBandDesc: "与我们的跨境服务团队预约免费咨询，获取量身定制的架构方案。",
    ctaBandBtn: "预约免费咨询",
  },
  en: {
    eyebrow: "Cross-Border Services",
    headline: "Your Gateway to China-Hong Kong Trade",
    subheadline: "From corporate structuring and compliance to cross-border payments and logistics, we help businesses use Hong Kong as a hub to connect with Mainland China and international markets.",
    ctaPrimary: "Book Consultation",
    ctaSecondary: "Download Brochure",
    statsTitle: "Track Record",
    stats: [
      { value: "200+", label: "Cross-border Clients" },
      { value: "5", label: "Markets Served" },
      { value: "HK$3.2B", label: "Annual Trade Volume" },
      { value: "72hr", label: "Avg. Account Setup" },
    ],
    servicesTitle: "Service Scope",
    servicesDesc: "Covering every critical link in cross-border commerce, from structuring to daily operations",
    services: [
      {
        title: "HK Company Formation & Structuring",
        desc: "Design optimal corporate structures based on your business model: trading company, procurement centre, regional HQ, or holding company. Full registration, secretarial, and registered office services.",
        icon: "building",
      },
      {
        title: "Cross-Border Payments & Banking",
        desc: "Assist with multi-currency commercial account opening, connecting to international banking systems. Prepare due diligence documents, business plans, and arrange bank interviews.",
        icon: "wallet",
      },
      {
        title: "Import/Export Compliance",
        desc: "Manage import/export declarations, certificates of origin applications, and Trade Single Window integration. Ensure complete and compliant trade documentation.",
        icon: "clipboard",
      },
      {
        title: "Tax Planning & Offshore Claims",
        desc: "Analyse profit sources under Hong Kong's territorial taxation principle. Design compliant tax structures and prepare evidence for offshore profit claims.",
        icon: "calculator",
      },
      {
        title: "Supply Chain & Logistics",
        desc: "Coordinate Mainland China supplier management, quality control, shipping arrangements, and re-export trade. Leverage Hong Kong's free port advantages to optimise logistics costs.",
        icon: "truck",
      },
      {
        title: "Mainland Market Entry Strategy",
        desc: "Utilise CEPA preferential access to help Hong Kong businesses enter the Mainland market. Handle entity setup, licensing, and compliance requirements.",
        icon: "map",
      },
    ],
    processTitle: "How We Work",
    processSteps: [
      { step: "01", title: "Needs Assessment", desc: "Understand your trade model, supply chain structure, and target markets to evaluate optimal structuring options." },
      { step: "02", title: "Structure Design", desc: "Design corporate structure, contract chains, and tax arrangements ensuring commercial substance and compliance." },
      { step: "03", title: "Implementation", desc: "Handle company registration, bank account opening, compliance filings, and other practical work. Typically 4-6 weeks." },
      { step: "04", title: "Ongoing Support", desc: "Provide annual audit, tax filing, company secretarial, and compliance update services for continued operations." },
    ],
    casesTitle: "Practice Architectures & Engagement Models",
    casesSubtitle: "Representative cross-border structuring and trade engagement frameworks (fully customisable):",
    cases: [
      { tag: "Cross-Border E-Commerce", title: "Regional E-Commerce Headquarters & Procurement Centre", desc: "Structuring Hong Kong holding entities and multi-currency banking to support compliant tax positioning and capital flow." },
      { tag: "Advanced Manufacturing", title: "APAC Re-Export & Compliance Logistics Hub", desc: "Leveraging Hong Kong's free port status to establish compliant re-export and settlement pathways for industrial enterprises." },
    ],
    faqTitle: "Frequently Asked Questions",
    faqs: [
      { q: "How long does it take to set up a Hong Kong company?", a: "Standard company registration takes about 5-7 business days. If bank account opening is needed simultaneously, the overall process takes approximately 4-6 weeks." },
      { q: "Can a Hong Kong company operate directly in Mainland China?", a: "A Hong Kong company can trade with Mainland entities but cannot operate directly in the Mainland. If you need offices, employees, or local invoicing capabilities, a separate Mainland entity is required." },
      { q: "Are offshore profits automatically tax-exempt?", a: "No. The IRD examines actual business activities, contract execution locations, decision-making locations, and other factors. Sufficient documentary evidence is required to support offshore claims." },
      { q: "What should I prepare for cross-border banking?", a: "Banks conduct detailed due diligence. Prepare your business plan, counterparty information, contracts, and expected transaction volumes before applying." },
    ],
    ctaBandTitle: "Ready to expand your cross-border business?",
    ctaBandDesc: "Book a free consultation with our cross-border services team for a tailored structuring solution.",
    ctaBandBtn: "Book Free Consultation",
  },
};

const ICONS: Record<string, React.ReactElement> = {
  building: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M9 8h1M9 12h1M9 16h1M14 8h1M14 12h1M14 16h1M5 21V5a2 2 0 012-2h10a2 2 0 012 2v16"/></svg>,
  wallet: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 010-4h14v4M3 5v14a2 2 0 002 2h16v-5M18 12a1 1 0 100 2 1 1 0 000-2z"/></svg>,
  clipboard: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2M9 2h6v4H9V2M9 14l2 2 4-4"/></svg>,
  calculator: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 14h2M8 18h2M14 14h2M14 18h2M8 10h8"/></svg>,
  truck: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8zM5.5 18.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM18.5 18.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"/></svg>,
  map: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4zM8 2v16M16 6v16"/></svg>,
};

export default function CrossBorder() {
  const { lang } = useLanguage();
  const t = content[lang];
  const heroRef = useScrollVisible();
  const statsRef = useScrollVisible();
  const servicesRef = useScrollVisible();
  const processRef = useScrollVisible();
  const faqRef = useScrollVisible();

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FFFFFF", fontFamily: '"Geist", "Noto Sans TC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif' }}>
      <Header />

      {/* Hero: Asymmetric 60/40 */}
      <section style={{ paddingTop: "120px", paddingBottom: "80px", backgroundColor: "#FFFFFF" }}>
        <div ref={heroRef.ref} style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "64px", alignItems: "center", opacity: heroRef.visible ? 1 : 0, transform: heroRef.visible ? "translateY(0)" : "translateY(24px)", transition: "all 500ms cubic-bezier(0.23,1,0.32,1)" }} className="hero-grid">
          <div>
            <p style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#00C4A7", marginBottom: "16px" }}>{t.eyebrow}</p>
            <h1 style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 700, color: "#0A1628", lineHeight: 1.15, marginBottom: "20px", letterSpacing: "-0.02em" }}>{t.headline}</h1>
            <p style={{ fontSize: "17px", lineHeight: 1.7, color: "#475569", marginBottom: "32px", maxWidth: "520px" }}>{t.subheadline}</p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href="/#contact" style={{ display: "inline-flex", alignItems: "center", padding: "14px 28px", backgroundColor: "#0A1628", color: "#FFFFFF", borderRadius: "6px", fontSize: "14px", fontWeight: 600, textDecoration: "none", transition: "background-color 200ms" }} onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#1E293B")} onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#0A1628")}>{t.ctaPrimary}</a>
              <a href="/#services" style={{ display: "inline-flex", alignItems: "center", padding: "14px 28px", border: "1px solid #E2E8F0", color: "#0A1628", borderRadius: "6px", fontSize: "14px", fontWeight: 600, textDecoration: "none", transition: "border-color 200ms" }} onMouseEnter={e => (e.currentTarget.style.borderColor = "#0A1628")} onMouseLeave={e => (e.currentTarget.style.borderColor = "#E2E8F0")}>{t.ctaSecondary}</a>
            </div>
          </div>
          {/* Right visual: abstract network graphic */}
          <div style={{ height: "360px", borderRadius: "8px", background: "linear-gradient(135deg, #F0FDFB 0%, #E0F7F4 50%, #F8FAFC 100%)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
            <svg width="200" height="200" viewBox="0 0 200 200" fill="none" style={{ opacity: 0.6 }}>
              <circle cx="100" cy="100" r="80" stroke="#00C4A7" strokeWidth="1" strokeDasharray="4 4"/>
              <circle cx="100" cy="100" r="50" stroke="#0A1628" strokeWidth="1" strokeDasharray="4 4"/>
              <circle cx="60" cy="60" r="6" fill="#00C4A7"/>
              <circle cx="140" cy="60" r="6" fill="#0A1628"/>
              <circle cx="100" cy="150" r="6" fill="#00C4A7"/>
              <circle cx="40" cy="120" r="4" fill="#A0AEC0"/>
              <circle cx="160" cy="130" r="4" fill="#A0AEC0"/>
              <line x1="60" y1="60" x2="140" y2="60" stroke="#E2E8F0" strokeWidth="1"/>
              <line x1="60" y1="60" x2="100" y2="150" stroke="#E2E8F0" strokeWidth="1"/>
              <line x1="140" y1="60" x2="100" y2="150" stroke="#E2E8F0" strokeWidth="1"/>
            </svg>
            <div style={{ position: "absolute", bottom: "24px", right: "24px", fontSize: "11px", color: "#94A3B8", fontWeight: 500 }}>HK - CN - GLOBAL</div>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section style={{ backgroundColor: "#F8FAFC", padding: "56px 0" }}>
        <div ref={statsRef.ref} style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px", opacity: statsRef.visible ? 1 : 0, transform: statsRef.visible ? "translateY(0)" : "translateY(16px)", transition: "all 500ms cubic-bezier(0.23,1,0.32,1) 100ms" }} className="stats-grid">
          {t.stats.map((stat, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "clamp(28px, 3vw, 40px)", fontWeight: 700, color: "#0A1628", marginBottom: "4px" }}>{stat.value}</div>
              <div style={{ fontSize: "13px", color: "#64748B", fontWeight: 500 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services: 2-col grid (NOT 3 equal cards) */}
      <section id="services" style={{ backgroundColor: "#FFFFFF", padding: "80px 0" }}>
        <div ref={servicesRef.ref} style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", opacity: servicesRef.visible ? 1 : 0, transform: servicesRef.visible ? "translateY(0)" : "translateY(20px)", transition: "all 500ms cubic-bezier(0.23,1,0.32,1)" }}>
          <p style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#00C4A7", marginBottom: "12px" }}>{t.eyebrow}</p>
          <h2 style={{ fontSize: "clamp(28px, 3vw, 40px)", fontWeight: 700, color: "#0A1628", marginBottom: "12px" }}>{t.servicesTitle}</h2>
          <p style={{ fontSize: "16px", color: "#64748B", marginBottom: "48px", maxWidth: "560px" }}>{t.servicesDesc}</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }} className="services-detail-grid">
            {t.services.map((svc, i) => (
              <div key={i} style={{ padding: "32px", borderRadius: "8px", border: "1px solid #E2E8F0", backgroundColor: i % 2 === 0 ? "#FFFFFF" : "#F8FAFC", transition: "box-shadow 200ms, transform 200ms", cursor: "default" }} onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.06)"; e.currentTarget.style.transform = "translateY(-2px)"; }} onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}>
                <div style={{ color: "#00C4A7", marginBottom: "16px" }}>{ICONS[svc.icon]}</div>
                <h3 style={{ fontSize: "18px", fontWeight: 600, color: "#0A1628", marginBottom: "10px" }}>{svc.title}</h3>
                <p style={{ fontSize: "14px", lineHeight: 1.7, color: "#64748B" }}>{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process: Vertical timeline */}
      <section style={{ backgroundColor: "#F8FAFC", padding: "80px 0" }}>
        <div ref={processRef.ref} style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px", opacity: processRef.visible ? 1 : 0, transform: processRef.visible ? "translateY(0)" : "translateY(20px)", transition: "all 500ms cubic-bezier(0.23,1,0.32,1)" }}>
          <h2 style={{ fontSize: "clamp(28px, 3vw, 36px)", fontWeight: 700, color: "#0A1628", marginBottom: "48px", textAlign: "center" }}>{t.processTitle}</h2>
          <div style={{ position: "relative", paddingLeft: "48px" }}>
            {/* Vertical line */}
            <div style={{ position: "absolute", left: "15px", top: "8px", bottom: "8px", width: "2px", backgroundColor: "#E2E8F0" }} />
            {t.processSteps.map((step, i) => (
              <div key={i} style={{ position: "relative", marginBottom: i < t.processSteps.length - 1 ? "40px" : "0" }}>
                <div style={{ position: "absolute", left: "-48px", top: "2px", width: "32px", height: "32px", borderRadius: "50%", backgroundColor: "#0A1628", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 700 }}>{step.step}</div>
                <h3 style={{ fontSize: "18px", fontWeight: 600, color: "#0A1628", marginBottom: "8px" }}>{step.title}</h3>
                <p style={{ fontSize: "14px", lineHeight: 1.7, color: "#64748B" }}>{step.desc}</p>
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
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "24px" }} className="cross-border-cases-grid">
            {t.cases.map((item, idx) => (
              <div key={idx} style={{ backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "10px", padding: "32px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                <span style={{ display: "inline-block", backgroundColor: "#E0F2FE", color: "#0369A1", fontSize: "12px", fontWeight: 600, padding: "4px 10px", borderRadius: "4px", marginBottom: "14px" }}>{item.tag}</span>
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
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" style={{ transform: openFaq === i ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 200ms" }}><path d="M5 8l5 5 5-5"/></svg>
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
          .hero-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .services-detail-grid { grid-template-columns: 1fr !important; }
          .cross-border-cases-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
