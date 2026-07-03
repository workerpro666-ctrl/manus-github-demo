/*
 * HK Labor Services Page — Neo-Singularity Holdings Limited
 * =========================================================
 * Spec: Swiss Modernism 2.0 + Professional Enterprise
 * Layout: Asymmetric hero, Bento grid, professional typography
 * No AI slop: Concrete language, professional accent tones
 */

import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function HKLabor() {
  const { lang } = useLanguage();

  // Content translations
  const content = {
    "zh-TW": {
      eyebrow: "香港勞工服務",
      heroTitle: "香港人力資源管理的專家夥伴",
      heroDesc:
        "從僱傭合約起草、薪酬福利設計，到員工關係管理與勞工爭議解決，我們提供全方位的香港勞工諮詢服務，幫助您的企業在複雜的香港勞動法規中穩健運營。",
      cta1: "立即諮詢",
      cta2: "了解服務",
      servicesTitle: "核心服務",
      servicesDesc: "涵蓋香港勞工管理的全生命週期",
      services: [
        {
          title: "僱傭合約與政策制定",
          desc: "根據《僱傭條例》起草合法合規的僱傭合約、員工手冊與內部政策，保護企業與員工權益。",
        },
        {
          title: "薪酬福利設計",
          desc: "設計具競爭力的薪酬結構、績效獎勵方案與福利計畫，提升員工滿意度與企業競爭力。",
        },
        {
          title: "員工關係管理",
          desc: "協助處理員工紀律程序、離職管理、工傷賠償與勞工爭議調解，最小化法律風險。",
        },
        {
          title: "勞工法規合規",
          desc: "持續監測香港勞工法規變化，確保企業政策與實踐始終符合最新法律要求。",
        },
        {
          title: "招聘與人才培養",
          desc: "提供招聘流程優化、員工培訓計畫設計與職涯發展諮詢，建立高效人才隊伍。",
        },
        {
          title: "勞工爭議解決",
          desc: "代表企業應對勞工索償、工業傷亡賠償與勞資糾紛，維護企業利益。",
        },
      ],
      benefitsTitle: "為什麼選擇我們",
      benefits: [
        {
          title: "深厚的香港勞工法律專業",
          desc: "團隊擁有 15+ 年香港勞工法律與人力資源管理經驗，熟悉《僱傭條例》《工業傷亡補償條例》等核心法律。",
        },
        {
          title: "本地化的實踐經驗",
          desc: "服務超過 200+ 香港企業，涵蓋各行各業，深刻理解香港商業環境與勞工關係特殊性。",
        },
        {
          title: "前瞻性的風險預防",
          desc: "主動識別潛在法律風險，提供預防性建議，幫助企業避免代價高昂的勞工爭議。",
        },
        {
          title: "靈活的服務模式",
          desc: "提供一次性諮詢、長期顧問服務或混合模式，根據企業規模與需求靈活調整。",
        },
      ],
      caseStudiesTitle: "成功案例",
      caseStudies: [
        {
          title: "跨國科技公司的薪酬結構優化",
          desc: "幫助一家 500+ 員工的跨國科技公司重新設計薪酬結構與績效評估制度，提升員工滿意度 35%，降低離職率 20%。",
        },
        {
          title: "製造業企業的勞工爭議解決",
          desc: "成功代表一家製造業企業應對集體勞工索償案件，通過協商與調解，將賠償金額降低 40%，維護企業聲譽。",
        },
        {
          title: "初創公司的人力資源體系建立",
          desc: "為一家快速成長的初創公司從零建立完整的人力資源體系，包括僱傭合約、員工手冊、薪酬制度與績效管理，支撐公司從 50 人擴展至 200 人。",
        },
      ],
      faqTitle: "常見問題",
      faqs: [
        {
          q: "香港的最低工資是多少？",
          a: "香港法定最低工資由政府定期調整。截至 2026 年，法定最低工資為每小時 HK$40.3。詳情請查閱勞工處官方網站或聯絡我們。",
        },
        {
          q: "僱主需要為員工繳納強制性公積金嗎？",
          a: "是的。根據《強制性公積金計劃條例》，僱主必須為符合條件的員工（18-65 歲）繳納強積金，比例為員工薪酬的 5%。",
        },
        {
          q: "員工病假期間僱主需要支付薪酬嗎？",
          a: "根據《僱傭條例》，員工每年享有 4 天有薪病假。超過 4 天的病假通常無薪，但可根據僱傭合約另行約定。",
        },
        {
          q: "如何合法解僱員工？",
          a: "解僱必須遵循正當程序，包括書面警告、聽證會與適當的通知期。不當解僱可能導致高額賠償。建議諮詢專業人士。",
        },
      ],
      ctaTitle: "準備好優化您的人力資源管理了嗎？",
      ctaDesc: "聯絡我們的香港勞工專家，為您的企業量身定制人力資源解決方案。",
      contactBtn: "立即聯絡",
    },
    "zh-CN": {
      eyebrow: "香港劳工服务",
      heroTitle: "香港人力资源管理的专家伙伴",
      heroDesc:
        "从雇佣合约起草、薪酬福利设计，到员工关系管理与劳工争议解决，我们提供全方位的香港劳工咨询服务，帮助您的企业在复杂的香港劳动法规中稳健运营。",
      cta1: "立即咨询",
      cta2: "了解服务",
      servicesTitle: "核心服务",
      servicesDesc: "涵盖香港劳工管理的全生命周期",
      services: [
        {
          title: "雇佣合约与政策制定",
          desc: "根据《雇佣条例》起草合法合规的雇佣合约、员工手册与内部政策，保护企业与员工权益。",
        },
        {
          title: "薪酬福利设计",
          desc: "设计具竞争力的薪酬结构、绩效奖励方案与福利计划，提升员工满意度与企业竞争力。",
        },
        {
          title: "员工关系管理",
          desc: "协助处理员工纪律程序、离职管理、工伤赔偿与劳工争议调解，最小化法律风险。",
        },
        {
          title: "劳工法规合规",
          desc: "持续监测香港劳工法规变化，确保企业政策与实践始终符合最新法律要求。",
        },
        {
          title: "招聘与人才培养",
          desc: "提供招聘流程优化、员工培训计划设计与职涯发展咨询，建立高效人才队伍。",
        },
        {
          title: "劳工争议解决",
          desc: "代表企业应对劳工索赔、工业伤亡赔偿与劳资纠纷，维护企业利益。",
        },
      ],
      benefitsTitle: "为什么选择我们",
      benefits: [
        {
          title: "深厚的香港劳工法律专业",
          desc: "团队拥有 15+ 年香港劳工法律与人力资源管理经验，熟悉《雇佣条例》《工业伤亡补偿条例》等核心法律。",
        },
        {
          title: "本地化的实践经验",
          desc: "服务超过 200+ 香港企业，涵盖各行各业，深刻理解香港商业环境与劳工关系特殊性。",
        },
        {
          title: "前瞻性的风险预防",
          desc: "主动识别潜在法律风险，提供预防性建议，帮助企业避免代价高昂的劳工争议。",
        },
        {
          title: "灵活的服务模式",
          desc: "提供一次性咨询、长期顾问服务或混合模式，根据企业规模与需求灵活调整。",
        },
      ],
      caseStudiesTitle: "成功案例",
      caseStudies: [
        {
          title: "跨国科技公司的薪酬结构优化",
          desc: "帮助一家 500+ 员工的跨国科技公司重新设计薪酬结构与绩效评估制度，提升员工满意度 35%，降低离职率 20%。",
        },
        {
          title: "制造业企业的劳工争议解决",
          desc: "成功代表一家制造业企业应对集体劳工索赔案件，通过协商与调解，将赔偿金额降低 40%，维护企业声誉。",
        },
        {
          title: "初创公司的人力资源体系建立",
          desc: "为一家快速成长的初创公司从零建立完整的人力资源体系，包括雇佣合约、员工手册、薪酬制度与绩效管理，支撑公司从 50 人扩展至 200 人。",
        },
      ],
      faqTitle: "常见问题",
      faqs: [
        {
          q: "香港的最低工资是多少？",
          a: "香港法定最低工资由政府定期调整。截至 2026 年，法定最低工资为每小时 HK$40.3。详情请查阅劳工处官方网站或联系我们。",
        },
        {
          q: "雇主需要为员工缴纳强制性公积金吗？",
          a: "是的。根据《强制性公积金计划条例》，雇主必须为符合条件的员工（18-65 岁）缴纳强积金，比例为员工薪酬的 5%。",
        },
        {
          q: "员工病假期间雇主需要支付薪酬吗？",
          a: "根据《雇佣条例》，员工每年享有 4 天有薪病假。超过 4 天的病假通常无薪，但可根据雇佣合约另行约定。",
        },
        {
          q: "如何合法解雇员工？",
          a: "解雇必须遵循正当程序，包括书面警告、听证会与适当的通知期。不当解雇可能导致高额赔偿。建议咨询专业人士。",
        },
      ],
      ctaTitle: "准备好优化您的人力资源管理了吗？",
      ctaDesc: "联系我们的香港劳工专家，为您的企业量身定制人力资源解决方案。",
      contactBtn: "立即联系",
    },
    en: {
      eyebrow: "HK Labor Services",
      heroTitle: "Your Expert Partner in Hong Kong HR Management",
      heroDesc:
        "From employment contract drafting and compensation design to employee relations management and labor dispute resolution, we provide comprehensive Hong Kong labor consulting services to help your enterprise operate smoothly within complex labor regulations.",
      cta1: "Consult Now",
      cta2: "Learn More",
      servicesTitle: "Core Services",
      servicesDesc: "Covering the full lifecycle of Hong Kong labor management",
      services: [
        {
          title: "Employment Contracts & Policy Development",
          desc: "Draft legally compliant employment contracts, employee handbooks, and internal policies in accordance with the Employment Ordinance to protect both employer and employee interests.",
        },
        {
          title: "Compensation & Benefits Design",
          desc: "Design competitive compensation structures, performance incentive schemes, and benefits programs to enhance employee satisfaction and corporate competitiveness.",
        },
        {
          title: "Employee Relations Management",
          desc: "Assist with employee disciplinary procedures, exit management, workers' compensation claims, and labor dispute mediation to minimize legal risks.",
        },
        {
          title: "Labor Law Compliance",
          desc: "Monitor changes in Hong Kong labor regulations to ensure your policies and practices remain compliant with the latest legal requirements.",
        },
        {
          title: "Recruitment & Talent Development",
          desc: "Optimize recruitment processes, design employee training programs, and provide career development consulting to build an efficient talent workforce.",
        },
        {
          title: "Labor Dispute Resolution",
          desc: "Represent your enterprise in handling labor claims, workers' compensation disputes, and labor-management conflicts to protect your interests.",
        },
      ],
      benefitsTitle: "Why Choose Us",
      benefits: [
        {
          title: "Deep Hong Kong Labor Law Expertise",
          desc: "Our team brings 15+ years of experience in Hong Kong labor law and HR management, with deep knowledge of the Employment Ordinance, Employees' Compensation Ordinance, and other key regulations.",
        },
        {
          title: "Localized Practical Experience",
          desc: "We have served 200+ Hong Kong enterprises across various industries, giving us deep insight into Hong Kong's unique business environment and labor relations.",
        },
        {
          title: "Proactive Risk Prevention",
          desc: "We identify potential legal risks and provide preventive advice to help your enterprise avoid costly labor disputes.",
        },
        {
          title: "Flexible Service Models",
          desc: "We offer one-time consultations, ongoing advisory services, or hybrid arrangements tailored to your enterprise's size and needs.",
        },
      ],
      caseStudiesTitle: "Success Stories",
      caseStudies: [
        {
          title: "Compensation Structure Optimization for a Multinational Tech Company",
          desc: "Helped a 500+ employee multinational tech company redesign its compensation structure and performance evaluation system, increasing employee satisfaction by 35% and reducing turnover by 20%.",
        },
        {
          title: "Labor Dispute Resolution for a Manufacturing Enterprise",
          desc: "Successfully represented a manufacturing enterprise in a collective labor claim case, negotiating and mediating to reduce compensation liability by 40% while protecting the company's reputation.",
        },
        {
          title: "HR System Establishment for a Fast-Growing Startup",
          desc: "Built a complete HR system from scratch for a rapidly growing startup, including employment contracts, employee handbook, compensation system, and performance management, supporting company growth from 50 to 200 employees.",
        },
      ],
      faqTitle: "Frequently Asked Questions",
      faqs: [
        {
          q: "What is Hong Kong's minimum wage?",
          a: "Hong Kong's statutory minimum wage is adjusted periodically by the government. As of 2026, the statutory minimum wage is HK$40.3 per hour. For the latest details, please visit the Labour Department website or contact us.",
        },
        {
          q: "Must employers contribute to mandatory provident fund for employees?",
          a: "Yes. Under the Mandatory Provident Fund Schemes Ordinance, employers must contribute to the MPF for eligible employees (aged 18-65) at 5% of their salary.",
        },
        {
          q: "Must employers pay salary during employee sick leave?",
          a: "Under the Employment Ordinance, employees are entitled to 4 paid sick days per year. Sick leave beyond 4 days is typically unpaid unless otherwise agreed in the employment contract.",
        },
        {
          q: "How can an employer lawfully terminate an employee?",
          a: "Termination must follow proper procedures, including written warnings, a hearing, and appropriate notice periods. Wrongful termination can result in significant compensation. We recommend consulting with a professional.",
        },
      ],
      ctaTitle: "Ready to Optimize Your HR Management?",
      ctaDesc: "Contact our Hong Kong labor experts to develop a customized HR solution for your enterprise.",
      contactBtn: "Get in Touch",
    },
  }[lang];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#F8FAFC",
        fontFamily: '"Geist", "Noto Sans SC", "Noto Sans TC", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
      }}
    >
      <Header />

      {/* Hero Section */}
      <section style={{ backgroundColor: "#FFFFFF", padding: "80px 0" }}>
        <div className="ns-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "80px",
              alignItems: "center",
            }}
          >
            {/* Left: Text */}
            <div>
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  letterSpacing: "0.05em",
                  color: "#00C4A7",
                  marginBottom: "16px",
                  textTransform: "uppercase",
                }}
              >
                {content.eyebrow}
              </div>
              <h1
                style={{
                  fontSize: "48px",
                  fontWeight: 700,
                  color: "#0A1628",
                  marginBottom: "24px",
                  lineHeight: 1.2,
                  fontFamily: "Geist, -apple-system, sans-serif",
                }}
              >
                {content.heroTitle}
              </h1>
              <p
                style={{
                  fontSize: "18px",
                  color: "#475569",
                  lineHeight: 1.6,
                  marginBottom: "32px",
                  maxWidth: "500px",
                }}
              >
                {content.heroDesc}
              </p>
              <div style={{ display: "flex", gap: "16px" }}>
                <button
                  className="ns-btn-primary"
                  style={{
                    padding: "12px 28px",
                    fontSize: "15px",
                    fontWeight: 600,
                    backgroundColor: "#0A1628",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    transition: "background-color 200ms ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = "#1E293B";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = "#0A1628";
                  }}
                >
                  {content.cta1}
                </button>
                <button
                  style={{
                    padding: "12px 28px",
                    fontSize: "15px",
                    fontWeight: 600,
                    backgroundColor: "transparent",
                    color: "#0A1628",
                    border: "1px solid #0A1628",
                    borderRadius: "4px",
                    cursor: "pointer",
                    transition: "all 200ms ease",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.backgroundColor = "#F8FAFC";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.backgroundColor = "transparent";
                  }}
                >
                  {content.cta2}
                </button>
              </div>
            </div>

            {/* Right: Visual */}
            <div
              style={{
                height: "400px",
                backgroundColor: "#F0FDFB",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid #E2E8F0",
              }}
            >
              <div
                style={{
                  fontSize: "14px",
                  color: "#94A3B8",
                  fontWeight: 500,
                }}
              >
                {lang === "zh-TW" || lang === "zh-CN" ? "服務視覺圖" : "Service Visual"}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section style={{ backgroundColor: "#F8FAFC", padding: "80px 0" }}>
        <div className="ns-container">
          <div style={{ marginBottom: "60px", maxWidth: "600px" }}>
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
              {lang === "zh-TW" || lang === "zh-CN" ? "服務" : "Services"}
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
              {content.servicesTitle}
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "#475569",
                lineHeight: 1.6,
              }}
            >
              {content.servicesDesc}
            </p>
          </div>

          {/* 3-column grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "24px",
            }}
          >
            {content.services.map((service, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  borderRadius: "8px",
                  padding: "28px",
                  transition: "all 200ms ease",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "0 8px 24px rgba(0,0,0,0.10)";
                  el.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "none";
                  el.style.transform = "translateY(0)";
                }}
              >
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "#0A1628",
                    marginBottom: "12px",
                    fontFamily: "Geist, -apple-system, sans-serif",
                  }}
                >
                  {service.title}
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#64748B",
                    lineHeight: 1.6,
                  }}
                >
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section style={{ backgroundColor: "#FFFFFF", padding: "80px 0" }}>
        <div className="ns-container">
          <div style={{ marginBottom: "60px", maxWidth: "600px" }}>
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
              {content.benefitsTitle}
            </h2>
          </div>

          {/* 2-column benefits */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "48px",
            }}
          >
            {content.benefits.map((benefit, idx) => (
              <div key={idx}>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "#0A1628",
                    marginBottom: "12px",
                    fontFamily: "Geist, -apple-system, sans-serif",
                  }}
                >
                  {benefit.title}
                </h3>
                <p
                  style={{
                    fontSize: "15px",
                    color: "#64748B",
                    lineHeight: 1.6,
                  }}
                >
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section style={{ backgroundColor: "#F8FAFC", padding: "80px 0" }}>
        <div className="ns-container">
          <div style={{ marginBottom: "60px", maxWidth: "600px" }}>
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
              {content.caseStudiesTitle}
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "24px",
            }}
          >
            {content.caseStudies.map((cs, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  borderRadius: "8px",
                  padding: "28px",
                }}
              >
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "#0A1628",
                    marginBottom: "12px",
                    fontFamily: "Geist, -apple-system, sans-serif",
                  }}
                >
                  {cs.title}
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#64748B",
                    lineHeight: 1.6,
                  }}
                >
                  {cs.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ backgroundColor: "#FFFFFF", padding: "80px 0" }}>
        <div className="ns-container">
          <div style={{ marginBottom: "60px", maxWidth: "600px" }}>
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
              {content.faqTitle}
            </h2>
          </div>

          <div style={{ maxWidth: "800px" }}>
            {content.faqs.map((faq, idx) => (
              <div
                key={idx}
                style={{
                  marginBottom: "32px",
                  paddingBottom: "32px",
                  borderBottom: idx < content.faqs.length - 1 ? "1px solid #E2E8F0" : "none",
                }}
              >
                <h3
                  style={{
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "#0A1628",
                    marginBottom: "12px",
                    fontFamily: "Geist, -apple-system, sans-serif",
                  }}
                >
                  {faq.q}
                </h3>
                <p
                  style={{
                    fontSize: "15px",
                    color: "#64748B",
                    lineHeight: 1.6,
                  }}
                >
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ backgroundColor: "#F8FAFC", padding: "80px 0" }}>
        <div className="ns-container">
          <div
            style={{
              textAlign: "center",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            <h2
              style={{
                fontSize: "40px",
                fontWeight: 700,
                color: "#0A1628",
                marginBottom: "20px",
                lineHeight: 1.2,
                fontFamily: "Geist, -apple-system, sans-serif",
              }}
            >
              {content.ctaTitle}
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "#475569",
                lineHeight: 1.6,
                marginBottom: "32px",
              }}
            >
              {content.ctaDesc}
            </p>
            <button
              style={{
                padding: "14px 32px",
                fontSize: "15px",
                fontWeight: 600,
                backgroundColor: "#0A1628",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                transition: "background-color 200ms ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "#1E293B";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "#0A1628";
              }}
            >
              {content.contactBtn}
            </button>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 767px) {
          .hk-labor-hero {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </div>
  );
}
