import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { formatDate } from "@/lib/utils";
import { FileText, Download, ArrowRight, CheckCircle2, ShieldCheck, Users, Briefcase, FileCheck, Building2, ChevronRight } from "lucide-react";
import { FINDGETFAST_PRACTICE_NOTICE } from "@/lib/findGetFast";
import { Link } from "wouter";

export default function HKLabor() {
  const { lang } = useLanguage();
  const currentLang = ["zh-TW", "zh-CN", "en"].includes(lang) ? lang : "zh-TW";
  const { data: allNews, isLoading: newsLoading } = trpc.news.list.useQuery();

  // Filter news related to labor services
  const laborNews = (allNews ?? []).filter(item => {
    const cat = item.categoryZhTW;
    return cat.includes("勞工") || cat.includes("輸入勞工") || cat.includes("補充勞工");
  }).slice(0, 3);

  const FINDGETFAST_HERO_IMAGE = "/manus-storage/findgetfast-labor-hero_f338084d.jpg";

  const content = {
    "zh-TW": {
      badge: "搵得迅勞務 · 專業勞務品牌",
      heroTitle: "全方位香港勞務與輸入勞工解決方案",
      heroDesc: "「搵得迅勞務」是新奇點控股旗下的專業勞務服務品牌。我們專注於香港補充勞工優化計劃申請、人才招聘配對、僱主合規審查、到港後生活與工作安頓，以及續期與轉換管理，為企業打造快速、合規、省心的人力資源後盾。",
      ctaPrimary: "立即諮詢勞務方案",
      ctaSecondary: "下載勞工白皮書",
      servicesBadge: "核心業務範疇",
      servicesTitle: "從計劃申請到合規管理，一站式專業交付",
      servicesDesc: "針對香港企業面臨的人手短缺與法規挑戰，提供精準、高效的落地服務。",
      services: [
        {
          title: "輸入勞工計劃申請支援",
          desc: "全面跟進補充勞工優化計劃（ESS）及各專項人才計劃的申請流程、職位空缺解說、勞工處招聘程序與審批對接。",
          icon: FileCheck,
        },
        {
          title: "跨境人才招聘與嚴格配對",
          desc: "憑藉強大的內地與海外勞動力資源網絡，按照企業崗位要求進行精準資格審查、面試甄選與背景核實。",
          icon: Users,
        },
        {
          title: "僱主合規與薪酬勞動審查",
          desc: "確保輸入勞工薪酬符合香港法定工資水平，並严格遵守《僱傭條例》與強積金（MPF）等各項法定要求。",
          icon: ShieldCheck,
        },
        {
          title: "到港後生活與工作安頓",
          desc: "提供一條龍到港支援，包括交通接駁、簽證註冊、香港身份證辦理協助及合規住宿諮詢，讓員工安心上崗。",
          icon: Building2,
        },
        {
          title: "勞資關係與合規續期管理",
          desc: "協助企業處理日常勞資溝通、考勤與合約續期、工作簽證延期申請，降低合規與法律風險。",
          icon: Briefcase,
        },
        {
          title: "勞工爭議與危機調解",
          desc: "由資深勞工法顧問領軍，為企業提供工傷補償、勞資糾紛的專業調解與危機應對策略。",
          icon: CheckCircle2,
        },
      ],
      advantagesBadge: "品牌優勢",
      advantagesTitle: "為什麼香港企業信賴「搵得迅勞務」",
      advantages: [
        {
          title: "100% 緊貼勞工處與政策動向",
          desc: "團隊隨時掌握最新補充勞工優化計劃及各行業輸入法規，確保申報文件一次到位，減少審批延誤。",
        },
        {
          title: "嚴謹的合規風控體系",
          desc: "堅守香港法例底線，杜絕違規用工與超時工作隱患，保障僱主品牌聲譽與企業合法權益。",
        },
        {
          title: "高效的配對與交付速度",
          desc: "依託龐大且經過驗證的人才儲備池，將傳統數月的招聘與審批週期大幅縮短。",
        },
        {
          title: "全週期無憂跟進",
          desc: "從審批前的職位申報到上崗後的長期續期管理，均有專屬顧問團隊一對一跟進。",
        },
      ],
      casesBadge: "實務應用架構",
      casesTitle: "企業服務實務框架與標準流程",
      challengeLabel: "企業面臨挑戰",
      solutionLabel: "勞務解決方案",
      deliveryLabel: "標準交付重點",
      casesDesc: `我們嚴格遵循香港勞工處與相關法規，為企業提供標準化、高透明度的專業勞務對接流程。${FINDGETFAST_PRACTICE_NOTICE}`,
      cases: [
        {
          sector: "餐飲零售業實務框架",
          challenge: "前線服務與廚房幫工長期嚴重短缺，傳統本地招聘流失率高，影響分店擴展速度。",
          solution: "透過補充勞工優化計劃申報合規職位，並於內地指定基地進行第一輪嚴格過濾與技能實測。",
          result: "標準交付重點：完成招聘與批核對接，建立到港後上崗及持續跟進流程。", 
        },
        {
          sector: "建造與工程業實務框架",
          challenge: "技術工程及大型項目面臨嚴苛工期壓力，本地專業技工嚴重不足。",
          solution: "對接合資格工程專項輸入方案，處理從勞工處申請、工作簽證到集體接送與住宿指引的全套手續。",
          result: "標準交付重點：建立申請、簽證、接送與住宿指引的完整作業流程，並對照法定要求進行審查。", 
        },
      ],
      newsBadge: "行業動態",
      newsTitle: "勞工服務與政策最新動態",
      newsDesc: "洞悉香港勞工市場與輸入計劃的政策變革，掌握最新合規要點。",
      readMore: "閱讀全文",
      viewAllNews: "查看全部新聞",
      reportBadge: "專業智庫",
      reportTitle: "下載搵得迅勞務深度白皮書",
      reportDesc: "深入解讀最新補充勞工計劃實務與企業合規指引，助您搶佔人力先機。",
      downloadBtn: "下載 PDF 白皮書",
      reportPages: "5 頁",
      reportSize: "155 KB",
      ctaTitle: "準備好為您的企業解決人手缺口了嗎？",
      ctaDesc: "立即聯繫「搵得迅勞務」專屬顧問，取得針對您行業的勞務配置方案。",
      ctaBtn: "聯絡我們的專家團隊",
    },
    "zh-CN": {
      badge: "搵得迅劳务 · 专业劳务品牌",
      heroTitle: "全方位香港劳务与输入劳工解决方案",
      heroDesc: "「搵得迅劳务」是新奇点控股旗下的专业劳务服务品牌。我们专注于香港补充劳工优化计划申请、人才招聘配对、雇主合规审查、到港后生活与工作安顿，以及续期与转换管理，为企业打造快速、合规、省心的人力资源后盾。",
      ctaPrimary: "立即咨询劳务方案",
      ctaSecondary: "下载劳工白皮书",
      servicesBadge: "核心业务范畴",
      servicesTitle: "从计划申请到合规管理，一站式专业交付",
      servicesDesc: "针对香港企业面临的人手短缺与法规挑战，提供精准、高效的落地服务。",
      services: [
        {
          title: "输入劳工计划申请支持",
          desc: "全面跟进补充劳工优化计划（ESS）及各专项人才计划的申请流程、职位空缺解说、劳工处招聘程序与审批对接。",
          icon: FileCheck,
        },
        {
          title: "跨境人才招聘与严格配对",
          desc: "凭借强大的内地与海外劳动力资源网络，按照企业岗位要求进行精准资格审查、面试甄选与背景核实。",
          icon: Users,
        },
        {
          title: "雇主合规与薪酬劳动审查",
          desc: "确保输入劳工薪酬符合香港法定工资水平，并严格遵守《雇佣条例》与强积金（MPF）等各项法定要求。",
          icon: ShieldCheck,
        },
        {
          title: "到港后生活与工作安顿",
          desc: "提供一条龙到港支持，包括交通接驳、签证注册、香港身份证办理协助及合规住宿咨询，让员工安心上岗。",
          icon: Building2,
        },
        {
          title: "劳资关系与合规续期管理",
          desc: "协助企业处理日常劳资沟通、考勤与合约续期、工作签证延期申请，降低合规与法律风险。",
          icon: Briefcase,
        },
        {
          title: "劳工争议与危机调解",
          desc: "由资深劳工法顾问领军，为企业提供工伤赔偿、劳资纠纷的专业调解与危机应对策略。",
          icon: CheckCircle2,
        },
      ],
      advantagesBadge: "品牌优势",
      advantagesTitle: "为什么香港企业信赖「搵得迅劳务」",
      advantages: [
        {
          title: "100% 紧贴劳工处与政策动向",
          desc: "团队随时掌握最新补充劳工优化计划及各行业输入法规，确保申报文件一次到位，减少审批延误。",
        },
        {
          title: "严谨的合规风控体系",
          desc: "坚守香港法例底线，杜绝违规用工与超时工作隐患，保障雇主品牌声誉与企业合法权益。",
        },
        {
          title: "高效的配对与交付速度",
          desc: "依托庞大且经过验证的人才储备池，将传统数月的招聘与审批周期大幅缩短。",
        },
        {
          title: "全周期无忧跟进",
          desc: "从审批前的职位申报到上岗后的长期续期管理，均有专属顾问团队一对一跟进。",
      },
      ],
      casesBadge: "实务应用架构",
      casesTitle: "企业服务实务框架与标准流程",
      challengeLabel: "企业面临挑战",
      solutionLabel: "劳务解决方案",
      deliveryLabel: "标准交付重点",
      casesDesc: "我们严格遵循香港劳工处与相关法规，为企业提供标准化、高透明度的专业劳务对接流程。以下为可编辑的行业服务框架示例，不代表特定客户见证或承诺的实际成果。",
      cases: [
        {
          sector: "餐饮零售业实务框架",
          challenge: "前线服务与厨房帮工长期严重短缺，传统本地招聘流失率高，影响分店扩展速度。",
          solution: "透过补充劳工优化计划申报合规职位，并于内地指定基地进行第一轮严格过滤与技能实测。",
          result: "标准交付重点：完成招聘与批核对接，建立到港后上岗及持续跟进流程。", 
        },
        {
          sector: "建造与工程业实务框架",
          challenge: "技术工程及大型项目面临严苛工期压力，本地专业技工严重不足。",
          solution: "对接合资格工程专项输入方案，处理从劳工处申请、工作签证到集体接送与住宿指引的全套手续。",
          result: "标准交付重点：建立申请、签证、接送与住宿指引的完整作业流程，并对照法定要求进行审查。", 
        },
      ],
      newsBadge: "行业动态",
      newsTitle: "劳工服务与政策最新动态",
      newsDesc: "洞悉香港劳工市场与输入计划的政策变革，掌握最新合规要点。",
      readMore: "阅读全文",
      viewAllNews: "查看全部新闻",
      reportBadge: "专业智库",
      reportTitle: "下载搵得迅劳务深度白皮书",
      reportDesc: "深入解读最新补充劳工计划实务与企业合规指引，助您抢占人力先机。",
      downloadBtn: "下载 PDF 白皮书",
      reportPages: "5 页",
      reportSize: "155 KB",
      ctaTitle: "准备好为您的企业解决人手缺口了吗？",
      ctaDesc: "立即联系「搵得迅劳务」专属顾问，取得针对您行业的劳务配置方案。",
      ctaBtn: "联络我们的专家团队",
    },
    en: {
      badge: "FindGetFast · Labor Services",
      heroTitle: "Comprehensive Labor & Imported Worker Solutions in Hong Kong",
      heroDesc: "\"FindGetFast\" is the specialized labor service brand under Neo-Singularity Holdings. We focus on Supplementary Labor Scheme applications, talent recruitment matching, employer compliance audits, post-arrival settlement, and renewal management to provide secure HR backing.",
      ctaPrimary: "Consult Labor Solutions",
      ctaSecondary: "Download Labor Whitepaper",
      servicesBadge: "Core Services",
      servicesTitle: "End-to-End Professional Delivery",
      servicesDesc: "Addressing labor shortages and regulatory challenges for enterprises operating in Hong Kong.",
      services: [
        {
          title: "Imported Labor Scheme Applications",
          desc: "Full support for the Enhanced Supplementary Labor Scheme (ESS) and specialized talent scheme applications, vacancy filing, and Labour Department liaison.",
          icon: FileCheck,
        },
        {
          title: "Cross-Border Talent Recruitment",
          desc: "Leveraging extensive talent networks in Mainland China and overseas to perform rigorous qualification screening, interviews, and background checks.",
          icon: Users,
        },
        {
          title: "Employer Compliance & Labor Audits",
          desc: "Ensuring imported worker compensation aligns with statutory wage levels and fully complies with the Employment Ordinance and MPF.",
          icon: ShieldCheck,
        },
        {
          title: "Post-Arrival Settlement Support",
          desc: "One-stop arrival support including transport logistics, visa registration, HKID assistance, and compliant accommodation guidance.",
          icon: Building2,
        },
        {
          title: "Employee Relations & Renewal Management",
          desc: "Assisting enterprises with daily labor relations, attendance tracking, contract renewals, and work visa extensions.",
          icon: Briefcase,
        },
        {
          title: "Labor Dispute & Crisis Mediation",
          desc: "Led by senior labor law advisors, providing professional mediation and crisis management strategies for workplace claims.",
          icon: CheckCircle2,
        },
      ],
      advantagesBadge: "Brand Advantages",
      advantagesTitle: "Why Hong Kong Enterprises Trust FindGetFast",
      advantages: [
        {
          title: "Aligned with Labour Department Policies",
          desc: "Our team stays abreast of the latest supplementary labor schemes and sector regulations to ensure error-free filings.",
        },
        {
          title: "Rigorous Compliance & Risk Control",
          desc: "Strictly adhering to Hong Kong legislation to eliminate non-compliance risks and protect employer reputation.",
        },
        {
          title: "High Delivery Velocity",
          desc: "Leveraging verified talent pools to significantly shorten traditional recruitment and approval cycles.",
        },
        {
          title: "Full-Lifecycle Dedicated Support",
          desc: "From pre-approval vacancy filings to post-arrival renewal management with dedicated advisory support.",
      },
      ],
      casesBadge: "Practice Frameworks",
      casesTitle: "Service Frameworks & Standard Workflows",
      challengeLabel: "Enterprise challenge",
      solutionLabel: "Labor solution",
      deliveryLabel: "Standard delivery focus",
      casesDesc: "We adhere strictly to Labour Department standards, delivering transparent and standardized professional workflows. These are editable practice-framework examples, not named client testimonials or guaranteed outcomes.",
      cases: [
        {
          sector: "F&B & Retail Framework",
          challenge: "Chronic shortages in frontline service and kitchen staff, with high local turnover impacting branch expansion.",
          solution: "Filing compliant vacancies via the Supplementary Labor Scheme and conducting rigorous preliminary screening in Mainland China.",
          result: "Standard delivery focus: complete recruitment and approval integration, then establish post-arrival onboarding and follow-up workflows.", 
        },
        {
          sector: "Construction & Engineering Framework",
          challenge: "Strict project timelines facing severe shortages of specialized technical workers locally.",
          solution: "Connecting with qualified project import schemes, handling Labour Department applications, work visas, and group logistics.",
          result: "Standard delivery focus: establish the application, visa, transport, and accommodation workflow with a documented compliance review.", 
        },
      ],
      newsBadge: "Industry News",
      newsTitle: "Latest Labor Policy Updates",
      newsDesc: "Stay ahead of regulatory shifts in Hong Kong's labor market and importation policies.",
      readMore: "Read Article",
      viewAllNews: "View All News",
      reportBadge: "Think Tank",
      reportTitle: "Download FindGetFast Labor Whitepaper",
      reportDesc: "In-depth insights into supplementary labor scheme practices and enterprise compliance guidelines.",
      downloadBtn: "Download PDF",
      reportPages: "5 Pages",
      reportSize: "155 KB",
      ctaTitle: "Ready to solve your enterprise labor shortage?",
      ctaDesc: "Contact our dedicated FindGetFast advisors for a tailored labor deployment strategy.",
      ctaBtn: "Contact Our Expert Team",
    },
  }[currentLang];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section style={{ backgroundColor: "#0A1628", padding: "80px 0 96px", color: "#FFFFFF", position: "relative", overflow: "hidden" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 10 }}>
            <div className="labor-hero-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.05fr) minmax(360px, 0.95fr)", alignItems: "center", gap: "64px" }}>
            <div style={{ maxWidth: "760px" }}>
              <span className="ns-badge ns-badge-dot" style={{ backgroundColor: "rgba(0,196,167,0.15)", color: "#00C4A7", border: "1px solid rgba(0,196,167,0.3)", marginBottom: "20px", display: "inline-block" }}>
                {content.badge}
              </span>
              <h1 style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 800, lineHeight: 1.15, marginBottom: "24px", letterSpacing: "-0.02em" }}>
                {content.heroTitle}
              </h1>
              <p style={{ fontSize: "17px", lineHeight: 1.7, color: "#CBD5E1", marginBottom: "36px" }}>
                {content.heroDesc}
              </p>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <a
                  href="#contact"
                  style={{
                    backgroundColor: "#00C4A7",
                    color: "#0A1628",
                    fontWeight: 700,
                    padding: "14px 28px",
                    borderRadius: "6px",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    transition: "background-color 150ms ease",
                  }}
                  className="ns-hero-cta"
                >
                  <span>{content.ctaPrimary}</span>
                  <ArrowRight size={18} />
                </a>
                <a
                  href="#reports"
                  style={{
                    backgroundColor: "transparent",
                    color: "#FFFFFF",
                    fontWeight: 600,
                    padding: "14px 28px",
                    borderRadius: "6px",
                    border: "1px solid rgba(255,255,255,0.3)",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span>{content.ctaSecondary}</span>
                </a>
              </div>
            </div>
            <div className="labor-hero-image" style={{ minHeight: "390px", borderRadius: "12px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.14)", boxShadow: "0 18px 50px rgba(0,0,0,0.24)", backgroundColor: "#12243A" }}>
              <img src={FINDGETFAST_HERO_IMAGE} alt={currentLang === "en" ? "FindGetFast labor services consultant with a diverse workforce in Hong Kong" : currentLang === "zh-CN" ? "搵得迅劳务顾问与香港多元化工作团队" : "搵得迅勞務顧問與香港多元化工作團隊"} style={{ width: "100%", height: "100%", minHeight: "390px", objectFit: "cover", objectPosition: "center", display: "block" }} />
            </div>
            </div>
          </div>
        </section>

        {/* Core Services Bento Grid */}
        <section style={{ padding: "96px 0", backgroundColor: "#F8FAFC" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
            <div style={{ textAlign: "center", marginBottom: "64px" }}>
              <span className="ns-badge ns-badge-dot" style={{ marginBottom: "16px", display: "inline-block" }}>
                {content.servicesBadge}
              </span>
              <h2 style={{ fontSize: "clamp(28px, 3vw, 38px)", fontWeight: 700, color: "#0A1628", marginBottom: "16px", letterSpacing: "-0.02em" }}>
                {content.servicesTitle}
              </h2>
              <p style={{ fontSize: "16px", color: "#64748B", maxWidth: "640px", margin: "0 auto", lineHeight: 1.6 }}>
                {content.servicesDesc}
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "24px" }} className="services-grid">
              {content.services.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <div
                    key={index}
                    style={{
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderRadius: "12px",
                      padding: "36px 32px",
                      display: "flex",
                      flexDirection: "column",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                      transition: "transform 200ms ease, box-shadow 200ms ease",
                    }}
                    className="service-card"
                  >
                    <div style={{ width: "48px", height: "48px", borderRadius: "8px", backgroundColor: "#E6FFFA", color: "#00C4A7", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px" }}>
                      <IconComponent size={24} />
                    </div>
                    <h3 style={{ fontSize: "19px", fontWeight: 700, color: "#0A1628", marginBottom: "12px", lineHeight: 1.4 }}>
                      {service.title}
                    </h3>
                    <p style={{ fontSize: "14px", lineHeight: 1.7, color: "#475569", margin: 0 }}>
                      {service.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Brand Advantages */}
        <section style={{ padding: "96px 0", backgroundColor: "#FFFFFF", borderTop: "1px solid #E2E8F0", borderBottom: "1px solid #E2E8F0" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
            <div style={{ textAlign: "center", marginBottom: "64px" }}>
              <span className="ns-badge ns-badge-dot" style={{ marginBottom: "16px", display: "inline-block" }}>
                {content.advantagesBadge}
              </span>
              <h2 style={{ fontSize: "clamp(28px, 3vw, 38px)", fontWeight: 700, color: "#0A1628", letterSpacing: "-0.02em" }}>
                {content.advantagesTitle}
              </h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px" }} className="advantages-grid">
              {content.advantages.map((adv, idx) => (
                <div key={idx} style={{ display: "flex", gap: "20px", padding: "28px", backgroundColor: "#F8FAFC", borderRadius: "10px", border: "1px solid #E2E8F0" }}>
                  <div style={{ flexShrink: 0, width: "36px", height: "36px", borderRadius: "50%", backgroundColor: "#0A1628", color: "#00C4A7", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "15px" }}>
                    0{idx + 1}
                  </div>
                  <div>
                    <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#0A1628", marginBottom: "8px" }}>{adv.title}</h3>
                    <p style={{ fontSize: "14px", lineHeight: 1.7, color: "#475569", margin: 0 }}>{adv.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Practice Frameworks / Cases */}
        <section style={{ padding: "96px 0", backgroundColor: "#F8FAFC" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
            <div style={{ textAlign: "center", marginBottom: "64px" }}>
              <span className="ns-badge ns-badge-dot" style={{ marginBottom: "16px", display: "inline-block" }}>
                {content.casesBadge}
              </span>
              <h2 style={{ fontSize: "clamp(28px, 3vw, 38px)", fontWeight: 700, color: "#0A1628", marginBottom: "16px", letterSpacing: "-0.02em" }}>
                {content.casesTitle}
              </h2>
              <p style={{ fontSize: "16px", color: "#64748B", maxWidth: "640px", margin: "0 auto", lineHeight: 1.6 }}>
                {content.casesDesc}
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px" }} className="cases-grid">
              {content.cases.map((item, idx) => (
                <div key={idx} style={{ backgroundColor: "#FFFFFF", borderRadius: "12px", border: "1px solid #E2E8F0", padding: "36px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <span style={{ display: "inline-block", backgroundColor: "#E6FFFA", color: "#007A65", fontSize: "13px", fontWeight: 700, padding: "4px 12px", borderRadius: "4px", marginBottom: "16px" }}>
                      {item.sector}
                    </span>
                    <div style={{ marginBottom: "16px" }}>
                      <strong style={{ display: "block", color: "#0A1628", fontSize: "14px", marginBottom: "4px" }}>{content.challengeLabel}：</strong>
                      <p style={{ color: "#475569", fontSize: "14px", lineHeight: 1.6, margin: 0 }}>{item.challenge}</p>
                    </div>
                    <div style={{ marginBottom: "16px" }}>
                      <strong style={{ display: "block", color: "#0A1628", fontSize: "14px", marginBottom: "4px" }}>{content.solutionLabel}：</strong>
                      <p style={{ color: "#475569", fontSize: "14px", lineHeight: 1.6, margin: 0 }}>{item.solution}</p>
                    </div>
                  </div>
                  <div style={{ borderTop: "1px solid #F1F5F9", paddingTop: "16px", marginTop: "16px" }}>
                    <strong style={{ display: "block", color: "#007A65", fontSize: "14px", marginBottom: "4px" }}>{content.deliveryLabel}：</strong>
                    <p style={{ color: "#1E293B", fontSize: "14px", fontWeight: 600, lineHeight: 1.6, margin: 0 }}>{item.result}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Integrated Labor News Section */}
        <section style={{ padding: "96px 0", backgroundColor: "#FFFFFF", borderTop: "1px solid #E2E8F0" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "48px", flexWrap: "wrap", gap: "20px" }}>
              <div>
                <span className="ns-badge ns-badge-dot" style={{ marginBottom: "16px", display: "inline-block" }}>
                  {content.newsBadge}
                </span>
                <h2 style={{ fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 700, color: "#0A1628", margin: 0 }}>
                  {content.newsTitle}
                </h2>
              </div>
              <Link href="/#news" style={{ color: "#00C4A7", fontWeight: 600, fontSize: "15px", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <span>{content.viewAllNews}</span>
                <ChevronRight size={16} />
              </Link>
            </div>

            {newsLoading ? (
              <div style={{ textAlign: "center", padding: "40px", color: "#64748B" }}>載入中...</div>
            ) : laborNews.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px", color: "#64748B" }}>暫無相關勞工新聞</div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "24px" }} className="news-grid">
                {laborNews.map((newsItem) => {
                  const title = currentLang === "zh-CN" ? newsItem.titleZhCN : currentLang === "en" ? newsItem.titleEn : newsItem.titleZhTW;
                  const desc = currentLang === "zh-CN" ? newsItem.descriptionZhCN : currentLang === "en" ? newsItem.descriptionEn : newsItem.descriptionZhTW;
                  const category = currentLang === "zh-CN" ? newsItem.categoryZhCN : currentLang === "en" ? newsItem.categoryEn : newsItem.categoryZhTW;

                  return (
                    <Link
                      key={newsItem.id}
                      href={`/news/${newsItem.id}`}
                      style={{
                        backgroundColor: "#F8FAFC",
                        border: "1px solid #E2E8F0",
                        borderRadius: "10px",
                        padding: "24px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        textDecoration: "none",
                        transition: "transform 150ms ease, box-shadow 150ms ease",
                      }}
                      className="news-card"
                    >
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                          <span style={{ backgroundColor: "#E6FFFA", color: "#007A65", fontSize: "12px", fontWeight: 600, padding: "2px 8px", borderRadius: "4px" }}>
                            {category}
                          </span>
                          <span style={{ fontSize: "12px", color: "#94A3B8" }}>{formatDate(newsItem.publishedAt, currentLang)}</span>
                        </div>
                        <h3 style={{ fontSize: "17px", fontWeight: 700, color: "#0A1628", marginBottom: "10px", lineHeight: 1.4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                          {title}
                        </h3>
                        <p style={{ fontSize: "13px", color: "#64748B", lineHeight: 1.6, margin: 0, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                          {desc}
                        </p>
                      </div>
                      <div style={{ marginTop: "20px", display: "inline-flex", alignItems: "center", gap: "6px", color: "#0A1628", fontSize: "13px", fontWeight: 700 }}>
                        <span>{content.readMore}</span>
                        <ArrowRight size={14} />
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Integrated Labor Whitepaper Download */}
        <section id="reports" style={{ padding: "96px 0", backgroundColor: "#F8FAFC", borderTop: "1px solid #E2E8F0" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
            <div style={{ textAlign: "center", marginBottom: "56px" }}>
              <span className="ns-badge ns-badge-dot" style={{ marginBottom: "16px", display: "inline-block" }}>
                {content.reportBadge}
              </span>
              <h2 style={{ fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 700, color: "#0A1628", marginBottom: "12px" }}>
                {content.reportTitle}
              </h2>
              <p style={{ fontSize: "16px", color: "#64748B", maxWidth: "640px", margin: "0 auto", lineHeight: 1.6 }}>
                {content.reportDesc}
              </p>
            </div>

            <div style={{ maxWidth: "720px", margin: "0 auto", backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "12px", padding: "40px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)", display: "flex", flexDirection: "column", gap: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
                <span style={{ backgroundColor: "#E6FFFA", color: "#007A65", fontSize: "13px", fontWeight: 600, padding: "4px 10px", borderRadius: "4px" }}>
                  勞工服務專題白皮書
                </span>
                <span style={{ fontSize: "13px", color: "#94A3B8" }}>2026年6月 · {content.reportPages} · {content.reportSize}</span>
              </div>
              <h3 style={{ fontSize: "22px", fontWeight: 700, color: "#0A1628", margin: 0 }}>
                香港勞工市場與輸入勞工計劃白皮書
              </h3>
              <p style={{ fontSize: "15px", lineHeight: 1.7, color: "#475569", margin: 0 }}>
                深入分析最新補充勞工優化計劃、行業缺口與企業合規管理實務，助您順利對接香港人力資源。
              </p>
              <div>
                <a
                  href="/manus-storage/main_4a56c4f3.pdf"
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
                    fontSize: "15px",
                    fontWeight: 600,
                    padding: "14px 24px",
                    borderRadius: "6px",
                    textDecoration: "none",
                  }}
                  className="report-btn"
                >
                  <Download size={18} />
                  <span>{content.downloadBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section id="contact" style={{ padding: "96px 0", backgroundColor: "#0A1628", color: "#FFFFFF", textAlign: "center" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px" }}>
            <h2 style={{ fontSize: "clamp(28px, 3vw, 40px)", fontWeight: 700, marginBottom: "16px", letterSpacing: "-0.02em" }}>
              {content.ctaTitle}
            </h2>
            <p style={{ fontSize: "17px", color: "#CBD5E1", lineHeight: 1.6, marginBottom: "36px" }}>
              {content.ctaDesc}
            </p>
            <a
              href="/#contact"
              style={{
                backgroundColor: "#00C4A7",
                color: "#0A1628",
                fontWeight: 700,
                padding: "16px 36px",
                borderRadius: "6px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "16px",
              }}
            >
              <span>{content.ctaBtn}</span>
              <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>
      <Footer />

      <style>{`
        @media (max-width: 1024px) {
          .labor-hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .labor-hero-image { min-height: 300px !important; }
          .labor-hero-image img { min-height: 300px !important; }
          .services-grid, .news-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .advantages-grid, .cases-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 768px) {
          .services-grid, .news-grid {
            grid-template-columns: 1fr !important;
          }
        }
        .service-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px -5px rgba(10, 22, 40, 0.08) !important;
          border-color: #CBD5E1 !important;
        }
        .news-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.06);
          border-color: #CBD5E1 !important;
        }
        .report-btn:hover {
          background-color: #1E293B !important;
        }
        .ns-hero-cta:hover {
          background-color: #00A389 !important;
        }
      `}</style>
    </div>
  );
}
