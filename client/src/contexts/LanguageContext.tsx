/*
 * Language Context — Neo-Singularity Holdings Limited
 * Supports: Traditional Chinese (zh-TW), Simplified Chinese (zh-CN), English (en)
 * All copy follows UI framework spec: outcome-focused, no jargon, concrete language
 */

import React, { createContext, useContext, useState } from "react";

export type Lang = "zh-TW" | "zh-CN" | "en";

export interface Translations {
  // Meta
  siteTitle: string;
  siteDesc: string;

  // Nav
  nav: {
    services: string;
    about: string;
    insights: string;
    contact: string;
    cta: string;
  };

  // Hero
  hero: {
    badge: string;
    headline: string[];
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };

  // Services
  services: {
    eyebrow: string;
    title: string;
    description: string;
    learnMore: string;
    items: {
      id: string;
      icon: string;
      title: string;
      description: string;
    }[];
  };

  // How It Works
  howItWorks: {
    eyebrow: string;
    title: string;
    description: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };

  // Social Proof
  socialProof: {
    eyebrow: string;
    title: string;
    stats: {
      value: string;
      label: string;
    }[];
  };

  // Footer
  footer: {
    tagline: string;
    columns: {
      title: string;
      links: { label: string; href: string }[];
    }[];
    copyright: string;
    legal: { label: string; href: string }[];
  };
}

const translations: Record<Lang, Translations> = {
  "zh-TW": {
    siteTitle: "新奇點控股有限公司",
    siteDesc: "跨境服務、管理諮詢、科技與數位、香港勞工服務的企業集團夥伴",
    nav: {
      services: "服務",
      about: "關於我們",
      insights: "洞見",
      contact: "聯絡我們",
      cta: "立即諮詢",
    },
    hero: {
      badge: "跨境企業服務夥伴",
      headline: ["跨越邊界，", "驅動增長。"],
      subheadline:
        "從戰略規劃到落地執行——跨境服務、管理諮詢、科技數位與香港勞工服務，助您的企業進入新市場、實現可持續增長。",
      ctaPrimary: "立即諮詢",
      ctaSecondary: "了解服務",
    },
    services: {
      eyebrow: "核心服務",
      title: "從策略到執行，全程覆蓋",
      description:
        "我們提供四大核心服務領域，協助企業在複雜的跨境環境中建立競爭優勢。",
      learnMore: "了解詳情",
      items: [
        {
          id: "cross-border",
          icon: "Globe",
          title: "跨境服務",
          description:
            "跨境物流、支付合規、進出口申報——打通您的跨境業務全鏈路，降低合規風險，提升運營效率。",
        },
        {
          id: "consulting",
          icon: "BarChart3",
          title: "管理諮詢",
          description:
            "戰略規劃、組織設計、運營優化——以數據驅動的方法論，協助企業制定可執行的增長路徑。",
        },
        {
          id: "technology",
          icon: "Cpu",
          title: "科技與數位",
          description:
            "軟件開發、AI 應用、數位轉型——以技術賦能業務，構建面向未來的數位競爭力。",
        },
        {
          id: "labor",
          icon: "Users",
          title: "搵得迅勞務",
          description:
            "輸入勞工計劃申請、跨境人才招聘、僱主合規——搵得迅勞務專業處理香港勞工事務，助您快速解決人力資源難題。",
        },
      ],
    },
    howItWorks: {
      eyebrow: "合作流程",
      title: "四步驟，從問題到成果",
      description: "清晰、透明的合作流程，確保每個項目按時交付、超越預期。",
      steps: [
        {
          number: "01",
          title: "深度診斷",
          description:
            "與您的核心團隊進行深度訪談，精準識別業務痛點與增長機遇，建立共識基礎。",
        },
        {
          number: "02",
          title: "策略制定",
          description:
            "基於診斷結果，制定具體可執行的策略方案，包含明確的里程碑與可量化的成功指標。",
        },
        {
          number: "03",
          title: "落地執行",
          description:
            "專業團隊全程跟進，確保策略有效落地，即時應對執行過程中的挑戰與變化。",
        },
        {
          number: "04",
          title: "持續支持",
          description:
            "項目交付後提供持續的監測與優化支持，確保成果可持續，並隨業務發展迭代升級。",
        },
      ],
    },
    socialProof: {
      eyebrow: "信任數據",
      title: "企業客戶的共同選擇",
      stats: [
        { value: "200+", label: "企業客戶" },
        { value: "15", label: "服務市場" },
        { value: "98%", label: "客戶留存率" },
        { value: "$500M+", label: "交付價值" },
      ],
    },
    footer: {
      tagline: "跨越邊界，驅動增長",
      columns: [
        {
          title: "服務",
          links: [
            { label: "跨境服務", href: "#services" },
            { label: "管理諮詢", href: "#services" },
            { label: "科技與數位", href: "#services" },
            { label: "搵得迅勞務", href: "/services/hk-labor" },
          ],
        },
        {
          title: "公司",
          links: [
            { label: "關於我們", href: "#about" },
            { label: "團隊", href: "#about" },
            { label: "洞見", href: "#insights" },
            { label: "聯絡我們", href: "#contact" },
          ],
        },
        {
          title: "資源",
          links: [
            { label: "案例研究", href: "#insights" },
            { label: "行業報告", href: "#insights" },
            { label: "常見問題", href: "#contact" },
          ],
        },
        {
          title: "法律",
          links: [
            { label: "私隱政策", href: "#" },
            { label: "使用條款", href: "#" },
            { label: "免責聲明", href: "#" },
          ],
        },
      ],
      copyright: "© 2024 新奇點控股有限公司。保留所有權利。",
      legal: [
        { label: "私隱政策", href: "#" },
        { label: "使用條款", href: "#" },
      ],
    },
  },

  "zh-CN": {
    siteTitle: "新奇点控股有限公司",
    siteDesc: "跨境服务、管理咨询、科技与数字、香港劳工服务的企业集团伙伴",
    nav: {
      services: "服务",
      about: "关于我们",
      insights: "洞见",
      contact: "联系我们",
      cta: "立即咨询",
    },
    hero: {
      badge: "跨境企业服务伙伴",
      headline: ["跨越边界，", "驱动增长。"],
      subheadline:
        "从战略规划到落地执行——跨境服务、管理咨询、科技数字与香港劳工服务，助您的企业进入新市场、实现可持续增长。",
      ctaPrimary: "立即咨询",
      ctaSecondary: "了解服务",
    },
    services: {
      eyebrow: "核心服务",
      title: "从策略到执行，全程覆盖",
      description:
        "我们提供四大核心服务领域，协助企业在复杂的跨境环境中建立竞争优势。",
      learnMore: "了解详情",
      items: [
        {
          id: "cross-border",
          icon: "Globe",
          title: "跨境服务",
          description:
            "跨境物流、支付合规、进出口申报——打通您的跨境业务全链路，降低合规风险，提升运营效率。",
        },
        {
          id: "consulting",
          icon: "BarChart3",
          title: "管理咨询",
          description:
            "战略规划、组织设计、运营优化——以数据驱动的方法论，协助企业制定可执行的增长路径。",
        },
        {
          id: "technology",
          icon: "Cpu",
          title: "科技与数字",
          description:
            "软件开发、AI 应用、数字转型——以技术赋能业务，构建面向未来的数字竞争力。",
        },
        {
          id: "labor",
          icon: "Users",
          title: "搵得迅劳务",
          description:
            "输入劳工计划申请、跨境人才招聘、雇主合规——搵得迅劳务专业处理香港劳工事务，助您快速解决人力资源难题。",
        },
      ],
    },
    howItWorks: {
      eyebrow: "合作流程",
      title: "四步骤，从问题到成果",
      description: "清晰、透明的合作流程，确保每个项目按时交付、超越预期。",
      steps: [
        {
          number: "01",
          title: "深度诊断",
          description:
            "与您的核心团队进行深度访谈，精准识别业务痛点与增长机遇，建立共识基础。",
        },
        {
          number: "02",
          title: "策略制定",
          description:
            "基于诊断结果，制定具体可执行的策略方案，包含明确的里程碑与可量化的成功指标。",
        },
        {
          number: "03",
          title: "落地执行",
          description:
            "专业团队全程跟进，确保策略有效落地，即时应对执行过程中的挑战与变化。",
        },
        {
          number: "04",
          title: "持续支持",
          description:
            "项目交付后提供持续的监测与优化支持，确保成果可持续，并随业务发展迭代升级。",
        },
      ],
    },
    socialProof: {
      eyebrow: "信任数据",
      title: "企业客户的共同选择",
      stats: [
        { value: "200+", label: "企业客户" },
        { value: "15", label: "服务市场" },
        { value: "98%", label: "客户留存率" },
        { value: "$500M+", label: "交付价值" },
      ],
    },
    footer: {
      tagline: "跨越边界，驱动增长",
      columns: [
        {
          title: "服务",
          links: [
            { label: "跨境服务", href: "#services" },
            { label: "管理咨询", href: "#services" },
            { label: "科技与数字", href: "#services" },
            { label: "搵得迅劳务", href: "/services/hk-labor" },
          ],
        },
        {
          title: "公司",
          links: [
            { label: "关于我们", href: "#about" },
            { label: "团队", href: "#about" },
            { label: "洞见", href: "#insights" },
            { label: "联系我们", href: "#contact" },
          ],
        },
        {
          title: "资源",
          links: [
            { label: "案例研究", href: "#insights" },
            { label: "行业报告", href: "#insights" },
            { label: "常见问题", href: "#contact" },
          ],
        },
        {
          title: "法律",
          links: [
            { label: "隐私政策", href: "#" },
            { label: "使用条款", href: "#" },
            { label: "免责声明", href: "#" },
          ],
        },
      ],
      copyright: "© 2024 新奇点控股有限公司。保留所有权利。",
      legal: [
        { label: "隐私政策", href: "#" },
        { label: "使用条款", href: "#" },
      ],
    },
  },

  en: {
    siteTitle: "Neo-Singularity Holdings Limited",
    siteDesc:
      "Cross-border services, management consulting, technology & digital, and Hong Kong labor services",
    nav: {
      services: "Services",
      about: "About",
      insights: "Insights",
      contact: "Contact",
      cta: "Get in Touch",
    },
    hero: {
      badge: "Cross-Border Enterprise Partner",
      headline: ["Navigate Complexity.", "Unlock Growth."],
      subheadline:
        "From strategy to execution — cross-border services, management consulting, technology, and Hong Kong labor solutions that scale your business into new markets.",
      ctaPrimary: "Get in Touch",
      ctaSecondary: "Explore Services",
    },
    services: {
      eyebrow: "Core Services",
      title: "From Strategy to Execution",
      description:
        "Four integrated service lines that help enterprises build competitive advantage in complex cross-border environments.",
      learnMore: "Learn more",
      items: [
        {
          id: "cross-border",
          icon: "Globe",
          title: "Cross-Border Services",
          description:
            "Logistics, payment compliance, import/export filing — streamline your cross-border operations, reduce compliance risk, and improve efficiency.",
        },
        {
          id: "consulting",
          icon: "BarChart3",
          title: "Management Consulting",
          description:
            "Strategy, org design, operations — data-driven methodology to build executable growth roadmaps for your business.",
        },
        {
          id: "technology",
          icon: "Cpu",
          title: "Technology & Digital",
          description:
            "Software development, AI applications, digital transformation — technology that empowers your business and builds future-ready capabilities.",
        },
        {
          id: "labor",
          icon: "Users",
          title: "FindGetFast Labor Services",
          description:
            "Imported worker scheme applications, cross-border talent recruitment, and employer compliance — professional support from FindGetFast.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Our Process",
      title: "Four Steps from Problem to Outcome",
      description:
        "A transparent engagement process that ensures every project is delivered on time and exceeds expectations.",
      steps: [
        {
          number: "01",
          title: "Discovery",
          description:
            "Deep-dive interviews with your core team to precisely identify business pain points and growth opportunities.",
        },
        {
          number: "02",
          title: "Strategy",
          description:
            "Develop concrete, actionable plans with clear milestones and measurable success metrics.",
        },
        {
          number: "03",
          title: "Implementation",
          description:
            "Our team drives execution end-to-end, adapting in real-time to challenges as they emerge.",
        },
        {
          number: "04",
          title: "Ongoing Support",
          description:
            "Post-delivery monitoring and optimization to ensure results are sustainable and scale with your business.",
        },
      ],
    },
    socialProof: {
      eyebrow: "By the Numbers",
      title: "Trusted by Enterprises Across Asia",
      stats: [
        { value: "200+", label: "Enterprise Clients" },
        { value: "15", label: "Markets Served" },
        { value: "98%", label: "Client Retention" },
        { value: "$500M+", label: "Value Delivered" },
      ],
    },
    footer: {
      tagline: "Navigate Complexity. Unlock Growth.",
      columns: [
        {
          title: "Services",
          links: [
            { label: "Cross-Border Services", href: "#services" },
            { label: "Management Consulting", href: "#services" },
            { label: "Technology & Digital", href: "#services" },
            { label: "FindGetFast Labor Services", href: "/services/hk-labor" },
          ],
        },
        {
          title: "Company",
          links: [
            { label: "About Us", href: "#about" },
            { label: "Team", href: "#about" },
            { label: "Insights", href: "#insights" },
            { label: "Contact", href: "#contact" },
          ],
        },
        {
          title: "Resources",
          links: [
            { label: "Case Studies", href: "#insights" },
            { label: "Industry Reports", href: "#insights" },
            { label: "FAQ", href: "#contact" },
          ],
        },
        {
          title: "Legal",
          links: [
            { label: "Privacy Policy", href: "#" },
            { label: "Terms of Use", href: "#" },
            { label: "Disclaimer", href: "#" },
          ],
        },
      ],
      copyright: "© 2024 Neo-Singularity Holdings Limited. All rights reserved.",
      legal: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Use", href: "#" },
      ],
    },
  },
};

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("zh-TW");

  const value: LanguageContextValue = {
    lang,
    setLang,
    t: translations[lang],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

export { translations };
