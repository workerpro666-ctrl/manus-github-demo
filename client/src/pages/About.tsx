/*
 * About Page — Neo-Singularity Holdings Limited
 * ===============================================
 * Spec: Swiss Modernism 2.0 + Professional Enterprise
 * VI: Deep Navy #0A1628 | Silver Grey #A0AEC0 | Teal #00C4A7
 *
 * Sections (alternating white / #F8FAFC):
 * 1. Page Hero          — #FFFFFF  — asymmetric, left-aligned
 * 2. Company Overview   — #F8FAFC  — 2-col: text left, stats right
 * 3. Mission & Vision   — #FFFFFF  — split-screen, teal accent
 * 4. Core Values        — #F8FAFC  — asymmetric bento grid (never 3-equal)
 * 5. Leadership Team    — #FFFFFF  — placeholder cards (editable)
 * 6. Milestones         — #F8FAFC  — vertical timeline, left-aligned
 * 7. CTA Banner         — #0A1628  — dark, teal accent, left-aligned
 */

import { useEffect, useRef, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";

// ─── Scroll animation hook ───────────────────────────────────────────────────
function useScrollVisible(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

// ─── Translations ─────────────────────────────────────────────────────────────
const COPY = {
  "zh-TW": {
    heroEyebrow: "關於我們",
    heroTitle: ["新奇點控股", "有限公司"],
    heroSubtitle: "我們是一家立足香港、面向大灣區及東南亞的跨境企業服務集團，致力於協助企業突破地域邊界，實現可持續增長。",
    overviewEyebrow: "公司概況",
    overviewTitle: "跨越邊界的企業服務集團",
    overviewBody: "新奇點控股有限公司（Neo-Singularity Holdings Limited）成立於香港，以「奇點」為名，象徵企業發展的關鍵轉折點。我們整合跨境服務、管理諮詢、科技數位與香港勞工服務四大核心業務，為客戶提供一站式、全鏈條的企業增長解決方案。\n\n我們深信，每一家企業都有其獨特的「奇點時刻」——當正確的策略、資源與執行力交匯，便能實現質的飛躍。我們的使命，正是成為這一時刻的催化劑。",
    overviewStats: [
      { value: "200+", label: "企業客戶" },
      { value: "15", label: "服務市場" },
      { value: "98%", label: "客戶留存率" },
      { value: "$500M+", label: "交付價值" },
    ],
    missionEyebrow: "使命與願景",
    missionTitle: "我們的使命",
    missionBody: "協助企業在複雜的跨境環境中建立競爭優勢，透過深度洞察、精準策略與落地執行，將每一個業務挑戰轉化為可量化的增長成果。",
    visionTitle: "我們的願景",
    visionBody: "成為大灣區最受信賴的跨境企業服務集團，連接亞太區最具活力的商業生態，推動企業在全球化浪潮中持續進化。",
    valuesEyebrow: "核心價值",
    valuesTitle: "驅動我們前行的信念",
    values: [
      { id: "integrity", title: "誠信為本", description: "以透明、誠實的態度與客戶建立長期信任關係，是我們一切業務的基礎。" },
      { id: "excellence", title: "卓越執行", description: "對每一個項目精益求精，以可量化的成果衡量我們的工作品質。" },
      { id: "innovation", title: "持續創新", description: "擁抱變化，以科技與數據驅動服務升級，為客戶創造超越預期的價值。" },
      { id: "partnership", title: "深度夥伴", description: "不止於顧問，更是客戶業務增長的長期戰略夥伴，與客戶共同成長。" },
    ],
    teamEyebrow: "領導團隊",
    teamTitle: "引領方向的核心團隊",
    teamPlaceholder: "（領導團隊資料待補充）",
    teamMembers: [
      { name: "待補充", title: "行政總裁 CEO", bio: "領導團隊成員資料將於近期更新。" },
      { name: "待補充", title: "首席運營官 COO", bio: "領導團隊成員資料將於近期更新。" },
      { name: "待補充", title: "首席策略官 CSO", bio: "領導團隊成員資料將於近期更新。" },
    ],
    milestonesEyebrow: "發展歷程",
    milestonesTitle: "奇點時刻，步步為營",
    milestones: [
      { year: "2020", title: "公司成立", description: "新奇點控股有限公司於香港正式成立，聚焦跨境企業服務市場。" },
      { year: "2021", title: "業務起步", description: "完成首批企業客戶服務，建立跨境服務核心方法論。" },
      { year: "2022", title: "規模擴張", description: "服務版圖擴展至大灣區，管理諮詢業務正式啟動。" },
      { year: "2023", title: "科技賦能", description: "科技與數位業務線成立，以數據驅動服務升級。" },
      { year: "2024", title: "持續深化", description: "香港勞工服務業務正式推出，形成四大業務協同格局。" },
      { year: "2025+", title: "邁向未來", description: "持續深化東南亞市場佈局，構建亞太區跨境服務生態。" },
    ],
    ctaTitle: "準備好迎接您的奇點時刻了嗎？",
    ctaBody: "與我們的顧問團隊深度交流，探索最適合您企業的增長路徑。",
    ctaBtn: "立即諮詢",
  },
  "zh-CN": {
    heroEyebrow: "关于我们",
    heroTitle: ["新奇点控股", "有限公司"],
    heroSubtitle: "我们是一家立足香港、面向大湾区及东南亚的跨境企业服务集团，致力于协助企业突破地域边界，实现可持续增长。",
    overviewEyebrow: "公司概况",
    overviewTitle: "跨越边界的企业服务集团",
    overviewBody: "新奇点控股有限公司（Neo-Singularity Holdings Limited）成立于香港，以「奇点」为名，象征企业发展的关键转折点。我们整合跨境服务、管理咨询、科技数位与香港劳工服务四大核心业务，为客户提供一站式、全链条的企业增长解决方案。\n\n我们深信，每一家企业都有其独特的「奇点时刻」——当正确的策略、资源与执行力交汇，便能实现质的飞跃。我们的使命，正是成为这一时刻的催化剂。",
    overviewStats: [
      { value: "200+", label: "企业客户" },
      { value: "15", label: "服务市场" },
      { value: "98%", label: "客户留存率" },
      { value: "$500M+", label: "交付价值" },
    ],
    missionEyebrow: "使命与愿景",
    missionTitle: "我们的使命",
    missionBody: "协助企业在复杂的跨境环境中建立竞争优势，透过深度洞察、精准策略与落地执行，将每一个业务挑战转化为可量化的增长成果。",
    visionTitle: "我们的愿景",
    visionBody: "成为大湾区最受信赖的跨境企业服务集团，连接亚太区最具活力的商业生态，推动企业在全球化浪潮中持续进化。",
    valuesEyebrow: "核心价值",
    valuesTitle: "驱动我们前行的信念",
    values: [
      { id: "integrity", title: "诚信为本", description: "以透明、诚实的态度与客户建立长期信任关系，是我们一切业务的基础。" },
      { id: "excellence", title: "卓越执行", description: "对每一个项目精益求精，以可量化的成果衡量我们的工作质量。" },
      { id: "innovation", title: "持续创新", description: "拥抱变化，以科技与数据驱动服务升级，为客户创造超越预期的价值。" },
      { id: "partnership", title: "深度伙伴", description: "不止于顾问，更是客户业务增长的长期战略伙伴，与客户共同成长。" },
    ],
    teamEyebrow: "领导团队",
    teamTitle: "引领方向的核心团队",
    teamPlaceholder: "（领导团队资料待补充）",
    teamMembers: [
      { name: "待补充", title: "行政总裁 CEO", bio: "领导团队成员资料将于近期更新。" },
      { name: "待补充", title: "首席运营官 COO", bio: "领导团队成员资料将于近期更新。" },
      { name: "待补充", title: "首席策略官 CSO", bio: "领导团队成员资料将于近期更新。" },
    ],
    milestonesEyebrow: "发展历程",
    milestonesTitle: "奇点时刻，步步为营",
    milestones: [
      { year: "2020", title: "公司成立", description: "新奇点控股有限公司于香港正式成立，聚焦跨境企业服务市场。" },
      { year: "2021", title: "业务起步", description: "完成首批企业客户服务，建立跨境服务核心方法论。" },
      { year: "2022", title: "规模扩张", description: "服务版图扩展至大湾区，管理咨询业务正式启动。" },
      { year: "2023", title: "科技赋能", description: "科技与数位业务线成立，以数据驱动服务升级。" },
      { year: "2024", title: "持续深化", description: "香港劳工服务业务正式推出，形成四大业务协同格局。" },
      { year: "2025+", title: "迈向未来", description: "持续深化东南亚市场布局，构建亚太区跨境服务生态。" },
    ],
    ctaTitle: "准备好迎接您的奇点时刻了吗？",
    ctaBody: "与我们的顾问团队深度交流，探索最适合您企业的增长路径。",
    ctaBtn: "立即咨询",
  },
  en: {
    heroEyebrow: "About Us",
    heroTitle: ["Neo-Singularity", "Holdings Limited"],
    heroSubtitle: "A Hong Kong-based cross-border enterprise services group serving the Greater Bay Area and Southeast Asia, dedicated to helping businesses transcend boundaries and achieve sustainable growth.",
    overviewEyebrow: "Company Overview",
    overviewTitle: "A Cross-Border Enterprise Services Group",
    overviewBody: "Neo-Singularity Holdings Limited was established in Hong Kong. Named after the concept of a 'singularity,' we represent the critical inflection point in business development. We integrate four core service lines — Cross-border Services, Management Consulting, Technology & Digital, and HK Labor Services — to provide clients with end-to-end enterprise growth solutions.\n\nWe believe every enterprise has its unique 'singularity moment' — when the right strategy, resources, and execution converge to achieve a quantum leap. Our mission is to be the catalyst for that moment.",
    overviewStats: [
      { value: "200+", label: "Enterprise Clients" },
      { value: "15", label: "Markets Served" },
      { value: "98%", label: "Client Retention" },
      { value: "$500M+", label: "Value Delivered" },
    ],
    missionEyebrow: "Mission & Vision",
    missionTitle: "Our Mission",
    missionBody: "To help enterprises build competitive advantages in complex cross-border environments — turning every business challenge into measurable growth through deep insight, precise strategy, and disciplined execution.",
    visionTitle: "Our Vision",
    visionBody: "To become the most trusted cross-border enterprise services group in the Greater Bay Area, connecting the most dynamic commercial ecosystems across Asia-Pacific.",
    valuesEyebrow: "Core Values",
    valuesTitle: "The Beliefs That Drive Us",
    values: [
      { id: "integrity", title: "Integrity First", description: "We build long-term trust with clients through transparency and honesty — the foundation of everything we do." },
      { id: "excellence", title: "Execution Excellence", description: "We pursue excellence in every engagement, measuring our work by quantifiable outcomes." },
      { id: "innovation", title: "Continuous Innovation", description: "We embrace change, leveraging technology and data to upgrade our services and create value beyond expectations." },
      { id: "partnership", title: "Deep Partnership", description: "More than advisors — we are long-term strategic partners committed to growing alongside our clients." },
    ],
    teamEyebrow: "Leadership",
    teamTitle: "The Team Behind the Vision",
    teamPlaceholder: "(Leadership profiles coming soon)",
    teamMembers: [
      { name: "TBC", title: "Chief Executive Officer", bio: "Leadership profile will be updated soon." },
      { name: "TBC", title: "Chief Operating Officer", bio: "Leadership profile will be updated soon." },
      { name: "TBC", title: "Chief Strategy Officer", bio: "Leadership profile will be updated soon." },
    ],
    milestonesEyebrow: "Our Journey",
    milestonesTitle: "Milestones, Step by Step",
    milestones: [
      { year: "2020", title: "Founded", description: "Neo-Singularity Holdings Limited officially established in Hong Kong, focusing on cross-border enterprise services." },
      { year: "2021", title: "First Clients", description: "Completed first enterprise client engagements and established core cross-border service methodology." },
      { year: "2022", title: "GBA Expansion", description: "Extended service coverage to the Greater Bay Area; Management Consulting practice launched." },
      { year: "2023", title: "Tech-Enabled", description: "Technology & Digital practice established, driving service upgrades through data." },
      { year: "2024", title: "Full Portfolio", description: "HK Labor Services launched, completing the four-pillar synergistic business model." },
      { year: "2025+", title: "Into the Future", description: "Deepening Southeast Asia presence and building an Asia-Pacific cross-border services ecosystem." },
    ],
    ctaTitle: "Ready for Your Singularity Moment?",
    ctaBody: "Connect with our consulting team to explore the right growth path for your business.",
    ctaBtn: "Get in Touch",
  },
};

// ─── Section: Page Hero ───────────────────────────────────────────────────────
function AboutHero({ copy }: { copy: typeof COPY["zh-TW"] }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), 80); return () => clearTimeout(t); }, []);

  return (
    <section style={{ backgroundColor: "#FFFFFF", paddingTop: "144px", paddingBottom: "72px" }}>
      <div className="ns-container">
        <div style={{ maxWidth: "720px" }}>
          <p
            className="ns-section-eyebrow"
            style={{
              opacity: visible ? 1 : 0,
              transition: "opacity 400ms ease 100ms",
            }}
          >
            {copy.heroEyebrow}
          </p>
          <h1
            className="ns-display-1"
            style={{
              marginBottom: "20px",
              color: "#0A1628",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 500ms cubic-bezier(0.23,1,0.32,1) 150ms, transform 500ms cubic-bezier(0.23,1,0.32,1) 150ms",
            }}
          >
            {copy.heroTitle.map((line, i) => (
              <span key={i} style={{ display: "block" }}>{line}</span>
            ))}
          </h1>
          <span
            className="ns-teal-line"
            style={{ opacity: visible ? 1 : 0, transition: "opacity 400ms ease 300ms" }}
          />
          <p
            className="ns-body-lg"
            style={{
              color: "#475569",
              maxWidth: "580px",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(12px)",
              transition: "opacity 500ms cubic-bezier(0.23,1,0.32,1) 250ms, transform 500ms cubic-bezier(0.23,1,0.32,1) 250ms",
            }}
          >
            {copy.heroSubtitle}
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Section: Company Overview ────────────────────────────────────────────────
function CompanyOverview({ copy }: { copy: typeof COPY["zh-TW"] }) {
  const { ref, visible } = useScrollVisible();
  return (
    <section style={{ backgroundColor: "#F8FAFC" }} className="ns-section">
      <div className="ns-container">
        <div
          ref={ref}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "start",
          }}
          className="overview-grid"
        >
          {/* Left: text */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 400ms cubic-bezier(0.23,1,0.32,1), transform 400ms cubic-bezier(0.23,1,0.32,1)",
            }}
          >
            <p className="ns-section-eyebrow">{copy.overviewEyebrow}</p>
            <h2 className="ns-display-2" style={{ marginBottom: "20px" }}>{copy.overviewTitle}</h2>
            <span className="ns-teal-line" />
            {copy.overviewBody.split("\n\n").map((para, i) => (
              <p key={i} className="ns-body" style={{ color: "#475569", marginBottom: "16px", lineHeight: 1.75 }}>
                {para}
              </p>
            ))}
          </div>

          {/* Right: stats 2x2 grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 400ms cubic-bezier(0.23,1,0.32,1) 150ms, transform 400ms cubic-bezier(0.23,1,0.32,1) 150ms",
            }}
          >
            {copy.overviewStats.map((stat, i) => (
              <div
                key={stat.label}
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  borderRadius: "4px",
                  padding: "28px 24px",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(16px)",
                  transition: `opacity 400ms cubic-bezier(0.23,1,0.32,1) ${i * 80 + 200}ms, transform 400ms cubic-bezier(0.23,1,0.32,1) ${i * 80 + 200}ms`,
                }}
              >
                <div
                  style={{
                    width: "20px",
                    height: "2px",
                    backgroundColor: "#00C4A7",
                    marginBottom: "16px",
                  }}
                />
                <div
                  style={{
                    fontSize: "clamp(28px, 3.5vw, 40px)",
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    color: "#0A1628",
                    lineHeight: 1.1,
                    marginBottom: "6px",
                  }}
                >
                  {stat.value}
                </div>
                <p style={{ fontSize: "13px", color: "#64748B", fontWeight: 500, margin: 0 }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 767px) { .overview-grid { grid-template-columns: 1fr !important; gap: 40px !important; } }
      `}</style>
    </section>
  );
}

// ─── Section: Mission & Vision ────────────────────────────────────────────────
function MissionVision({ copy }: { copy: typeof COPY["zh-TW"] }) {
  const { ref, visible } = useScrollVisible();
  return (
    <section style={{ backgroundColor: "#FFFFFF" }} className="ns-section">
      <div className="ns-container">
        <p
          ref={ref}
          className="ns-section-eyebrow"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 400ms ease",
          }}
        >
          {copy.missionEyebrow}
        </p>

        {/* Split: Mission left | Vision right — asymmetric */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "55% 45%",
            gap: "0",
            borderTop: "1px solid #E2E8F0",
            marginTop: "32px",
          }}
          className="mv-grid"
        >
          {/* Mission — left, larger */}
          <div
            style={{
              padding: "48px 48px 48px 0",
              borderRight: "1px solid #E2E8F0",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 400ms cubic-bezier(0.23,1,0.32,1) 100ms, transform 400ms cubic-bezier(0.23,1,0.32,1) 100ms",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ width: "32px", height: "2px", backgroundColor: "#00C4A7" }} />
              <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#00C4A7" }}>
                Mission
              </span>
            </div>
            <h2 className="ns-display-2" style={{ marginBottom: "20px", fontSize: "clamp(32px, 4vw, 48px)" }}>
              {copy.missionTitle}
            </h2>
            <p className="ns-body-lg" style={{ color: "#475569", lineHeight: 1.75 }}>
              {copy.missionBody}
            </p>
          </div>

          {/* Vision — right, smaller */}
          <div
            style={{
              padding: "48px 0 48px 48px",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 400ms cubic-bezier(0.23,1,0.32,1) 200ms, transform 400ms cubic-bezier(0.23,1,0.32,1) 200ms",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ width: "32px", height: "2px", backgroundColor: "#A0AEC0" }} />
              <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#A0AEC0" }}>
                Vision
              </span>
            </div>
            <h3 className="ns-title-1" style={{ marginBottom: "20px", color: "#0A1628" }}>
              {copy.visionTitle}
            </h3>
            <p className="ns-body-lg" style={{ color: "#475569", lineHeight: 1.75 }}>
              {copy.visionBody}
            </p>

            {/* VI brand geometric element */}
            <svg
              viewBox="0 0 120 120"
              width="80"
              height="80"
              style={{ marginTop: "32px", opacity: 0.12 }}
              aria-hidden="true"
            >
              <polygon points="60,5 108,32 108,88 60,115 12,88 12,32" fill="none" stroke="#0A1628" strokeWidth="2" />
              <polygon points="60,20 95,40 95,80 60,100 25,80 25,40" fill="none" stroke="#0A1628" strokeWidth="1" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => {
                const r = (a * Math.PI) / 180;
                return <line key={a} x1="60" y1="60" x2={60 + Math.cos(r) * 32} y2={60 + Math.sin(r) * 32} stroke="#0A1628" strokeWidth={i % 2 === 0 ? "1.5" : "1"} />;
              })}
              <circle cx="60" cy="60" r="4" fill="#0A1628" />
              <circle cx="60" cy="8" r="3" fill="#00C4A7" />
              <circle cx="60" cy="112" r="3" fill="#00C4A7" />
            </svg>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 767px) {
          .mv-grid { grid-template-columns: 1fr !important; }
          .mv-grid > div:first-child { padding: 32px 0 32px 0 !important; border-right: none !important; border-bottom: 1px solid #E2E8F0; }
          .mv-grid > div:last-child { padding: 32px 0 0 0 !important; }
        }
      `}</style>
    </section>
  );
}

// ─── Section: Core Values ─────────────────────────────────────────────────────
function CoreValues({ copy }: { copy: typeof COPY["zh-TW"] }) {
  const { ref, visible } = useScrollVisible();
  return (
    <section style={{ backgroundColor: "#F8FAFC" }} className="ns-section">
      <div className="ns-container">
        <div ref={ref} className="ns-section-header"
          style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "opacity 400ms cubic-bezier(0.23,1,0.32,1), transform 400ms cubic-bezier(0.23,1,0.32,1)" }}
        >
          <p className="ns-section-eyebrow">{copy.valuesEyebrow}</p>
          <h2 className="ns-display-2">{copy.valuesTitle}</h2>
        </div>

        {/* Asymmetric bento: 2 wide (2fr) left + 2 narrow (1fr) right stacked */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px" }} className="values-grid">
          {/* Left column: first 2 values stacked */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {copy.values.slice(0, 2).map((v, i) => (
              <div
                key={v.id}
                className="ns-card-service"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(20px)",
                  transition: `opacity 400ms cubic-bezier(0.23,1,0.32,1) ${i * 100 + 100}ms, transform 400ms cubic-bezier(0.23,1,0.32,1) ${i * 100 + 100}ms`,
                }}
              >
                <div style={{ width: "24px", height: "2px", backgroundColor: "#00C4A7", marginBottom: "16px" }} />
                <h3 className="ns-title-2" style={{ marginBottom: "10px", color: "#0A1628" }}>{v.title}</h3>
                <p className="ns-body" style={{ color: "#64748B", lineHeight: 1.7 }}>{v.description}</p>
              </div>
            ))}
          </div>

          {/* Right column: last 2 values stacked, dark style */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {copy.values.slice(2).map((v, i) => (
              <div
                key={v.id}
                className="ns-card-service"
                style={{
                  backgroundColor: i === 1 ? "#0A1628" : "#FFFFFF",
                  border: i === 1 ? "none" : "1px solid #E2E8F0",
                  flex: 1,
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(20px)",
                  transition: `opacity 400ms cubic-bezier(0.23,1,0.32,1) ${(i + 2) * 100 + 100}ms, transform 400ms cubic-bezier(0.23,1,0.32,1) ${(i + 2) * 100 + 100}ms`,
                }}
              >
                <div style={{ width: "24px", height: "2px", backgroundColor: "#00C4A7", marginBottom: "16px" }} />
                <h3 className="ns-title-2" style={{ marginBottom: "10px", color: i === 1 ? "#FFFFFF" : "#0A1628" }}>{v.title}</h3>
                <p className="ns-body" style={{ color: i === 1 ? "#94A3B8" : "#64748B", lineHeight: 1.7 }}>{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 767px) { .values-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

// ─── Section: Leadership Team ─────────────────────────────────────────────────
function LeadershipTeam({ copy }: { copy: typeof COPY["zh-TW"] }) {
  const { ref, visible } = useScrollVisible();
  return (
    <section style={{ backgroundColor: "#FFFFFF" }} className="ns-section">
      <div className="ns-container">
        <div ref={ref} className="ns-section-header"
          style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "opacity 400ms cubic-bezier(0.23,1,0.32,1), transform 400ms cubic-bezier(0.23,1,0.32,1)" }}
        >
          <p className="ns-section-eyebrow">{copy.teamEyebrow}</p>
          <h2 className="ns-display-2">{copy.teamTitle}</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }} className="team-grid">
          {copy.teamMembers.map((member, i) => (
            <div
              key={i}
              style={{
                border: "1px solid #E2E8F0",
                borderRadius: "4px",
                overflow: "hidden",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 400ms cubic-bezier(0.23,1,0.32,1) ${i * 100 + 100}ms, transform 400ms cubic-bezier(0.23,1,0.32,1) ${i * 100 + 100}ms`,
              }}
            >
              {/* Photo placeholder */}
              <div
                style={{
                  height: "200px",
                  backgroundColor: "#F1F5F9",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderBottom: "1px solid #E2E8F0",
                  position: "relative",
                }}
              >
                {/* Geometric placeholder matching VI brand */}
                <svg viewBox="0 0 80 80" width="56" height="56" aria-hidden="true">
                  <polygon points="40,4 72,22 72,58 40,76 8,58 8,22" fill="none" stroke="#A0AEC0" strokeWidth="1.5" />
                  <circle cx="40" cy="40" r="16" fill="none" stroke="#A0AEC0" strokeWidth="1.5" />
                  <circle cx="40" cy="40" r="4" fill="#A0AEC0" />
                  <circle cx="40" cy="6" r="2.5" fill="#00C4A7" />
                  <circle cx="40" cy="74" r="2.5" fill="#00C4A7" />
                </svg>
                <div
                  style={{
                    position: "absolute",
                    bottom: "12px",
                    right: "12px",
                    fontSize: "10px",
                    color: "#94A3B8",
                    fontWeight: 500,
                    letterSpacing: "0.04em",
                  }}
                >
                  Photo TBC
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: "20px 24px 24px" }}>
                <h3 className="ns-title-2" style={{ marginBottom: "4px", color: "#0A1628" }}>{member.name}</h3>
                <p style={{ fontSize: "13px", fontWeight: 600, color: "#00C4A7", letterSpacing: "0.02em", marginBottom: "12px" }}>
                  {member.title}
                </p>
                <p style={{ fontSize: "14px", color: "#64748B", lineHeight: 1.6 }}>{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 767px) { .team-grid { grid-template-columns: 1fr !important; } }
        @media (min-width: 768px) and (max-width: 1023px) { .team-grid { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </section>
  );
}

// ─── Section: Milestones ──────────────────────────────────────────────────────
function Milestones({ copy }: { copy: typeof COPY["zh-TW"] }) {
  const { ref, visible } = useScrollVisible();
  return (
    <section style={{ backgroundColor: "#F8FAFC" }} className="ns-section">
      <div className="ns-container">
        <div ref={ref} className="ns-section-header"
          style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "opacity 400ms cubic-bezier(0.23,1,0.32,1), transform 400ms cubic-bezier(0.23,1,0.32,1)" }}
        >
          <p className="ns-section-eyebrow">{copy.milestonesEyebrow}</p>
          <h2 className="ns-display-2">{copy.milestonesTitle}</h2>
        </div>

        {/* Vertical timeline — left-aligned */}
        <div style={{ position: "relative", paddingLeft: "32px" }}>
          {/* Vertical line */}
          <div
            style={{
              position: "absolute",
              left: "7px",
              top: "8px",
              bottom: "8px",
              width: "2px",
              backgroundColor: "#E2E8F0",
            }}
            aria-hidden="true"
          />

          {copy.milestones.map((m, i) => (
            <div
              key={m.year}
              style={{
                position: "relative",
                paddingBottom: i < copy.milestones.length - 1 ? "40px" : "0",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateX(0)" : "translateX(-16px)",
                transition: `opacity 400ms cubic-bezier(0.23,1,0.32,1) ${i * 80 + 100}ms, transform 400ms cubic-bezier(0.23,1,0.32,1) ${i * 80 + 100}ms`,
              }}
            >
              {/* Timeline dot */}
              <div
                style={{
                  position: "absolute",
                  left: "-28px",
                  top: "4px",
                  width: "16px",
                  height: "16px",
                  borderRadius: "50%",
                  backgroundColor: i === copy.milestones.length - 1 ? "#00C4A7" : "#FFFFFF",
                  border: `2px solid ${i === copy.milestones.length - 1 ? "#00C4A7" : "#CBD5E1"}`,
                  zIndex: 1,
                }}
              />

              <div style={{ display: "flex", gap: "24px", alignItems: "baseline" }}>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                    color: i === copy.milestones.length - 1 ? "#00C4A7" : "#94A3B8",
                    minWidth: "48px",
                    flexShrink: 0,
                  }}
                >
                  {m.year}
                </span>
                <div>
                  <h3 className="ns-title-3" style={{ marginBottom: "6px", color: "#0A1628" }}>{m.title}</h3>
                  <p className="ns-body" style={{ color: "#64748B", lineHeight: 1.65 }}>{m.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Section: CTA Banner ──────────────────────────────────────────────────────
function CTABanner({ copy }: { copy: typeof COPY["zh-TW"] }) {
  const { ref, visible } = useScrollVisible();
  return (
    <section
      style={{ backgroundColor: "#0A1628", paddingTop: "72px", paddingBottom: "72px" }}
    >
      <div className="ns-container">
        <div
          ref={ref}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "40px",
            flexWrap: "wrap",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 400ms cubic-bezier(0.23,1,0.32,1), transform 400ms cubic-bezier(0.23,1,0.32,1)",
          }}
        >
          <div style={{ maxWidth: "560px" }}>
            <div style={{ width: "32px", height: "2px", backgroundColor: "#00C4A7", marginBottom: "20px" }} />
            <h2
              className="ns-display-2"
              style={{ color: "#FFFFFF", marginBottom: "12px", fontSize: "clamp(28px, 4vw, 44px)" }}
            >
              {copy.ctaTitle}
            </h2>
            <p className="ns-body-lg" style={{ color: "#94A3B8" }}>{copy.ctaBody}</p>
          </div>
          <a href="/#contact" className="ns-btn-primary" style={{ flexShrink: 0 }}>
            {copy.ctaBtn}
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Page Assembly ────────────────────────────────────────────────────────────
export default function About() {
  const { lang } = useLanguage();
  const copy = COPY[lang];

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#F8FAFC" }}>
      <Header />
      <AboutHero copy={copy} />
      <CompanyOverview copy={copy} />
      <MissionVision copy={copy} />
      <CoreValues copy={copy} />
      <LeadershipTeam copy={copy} />
      <Milestones copy={copy} />
      <CTABanner copy={copy} />
      <Footer />
    </div>
  );
}
