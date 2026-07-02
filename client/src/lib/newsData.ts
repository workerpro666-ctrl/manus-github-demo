/**
 * News Data Management System
 * Centralized news data structure for easy editing and management
 */

export type NewsCategory = "company" | "industry" | "case-study";

export interface News {
  id: string;
  title: string;
  titleZH: string;
  titleZHSimp: string;
  description: string;
  descriptionZH: string;
  descriptionZHSimp: string;
  category: NewsCategory;
  categoryLabel: string;
  categoryLabelZH: string;
  categoryLabelZHSimp: string;
  date: string; // YYYY-MM-DD format
  link: string;
  image?: string; // Optional image URL
}

// Default news data - easily editable
export const DEFAULT_NEWS: News[] = [
  {
    id: "news-001",
    title: "Neo-Singularity Expands Cross-Border Services to Southeast Asia",
    titleZH: "新奇點控股擴展跨境服務至東南亞",
    titleZHSimp: "新奇点控股扩展跨境服务至东南亚",
    description:
      "Announced new regional headquarters in Singapore to strengthen market presence and service delivery across ASEAN nations.",
    descriptionZH:
      "宣布在新加坡設立區域總部，加強東盟地區的市場存在和服務能力。",
    descriptionZHSimp:
      "宣布在新加坡设立区域总部，加强东盟地区的市场存在和服务能力。",
    category: "company",
    categoryLabel: "Company News",
    categoryLabelZH: "公司動態",
    categoryLabelZHSimp: "公司动态",
    date: "2026-06-10",
    link: "#",
  },
  {
    id: "news-002",
    title: "Industry Report: Digital Transformation in Enterprise Services",
    titleZH: "行業報告：企業服務中的數位轉型",
    titleZHSimp: "行业报告：企业服务中的数字转型",
    description:
      "Our latest insights on how enterprises are leveraging technology to optimize cross-border operations and compliance.",
    descriptionZH:
      "我們最新的洞見，探討企業如何利用科技優化跨境營運和合規性。",
    descriptionZHSimp:
      "我们最新的洞见，探讨企业如何利用科技优化跨境运营和合规性。",
    category: "industry",
    categoryLabel: "Industry Insights",
    categoryLabelZH: "行業洞見",
    categoryLabelZHSimp: "行业洞见",
    date: "2026-06-05",
    link: "#",
  },
  {
    id: "news-003",
    title: "Case Study: Successful Market Entry Strategy for Fortune 500 Client",
    titleZH: "案例研究：財富 500 強客戶的成功進市策略",
    titleZHSimp: "案例研究：财富 500 强客户的成功进市策略",
    description:
      "How we guided a multinational corporation through complex regulatory frameworks to achieve rapid market penetration.",
    descriptionZH:
      "我們如何引導一家跨國公司通過複雜的監管框架實現快速市場滲透。",
    descriptionZHSimp:
      "我们如何引导一家跨国公司通过复杂的监管框架实现快速市场渗透。",
    category: "case-study",
    categoryLabel: "Case Study",
    categoryLabelZH: "案例研究",
    categoryLabelZHSimp: "案例研究",
    date: "2026-05-28",
    link: "#",
  },
  {
    id: "news-004",
    title: "Partnership Announcement: Strategic Alliance with Leading Tech Provider",
    titleZH: "合作公告：與領先科技供應商的戰略聯盟",
    titleZHSimp: "合作公告：与领先科技供应商的战略联盟",
    description:
      "Joining forces to deliver integrated solutions for enterprise digital transformation and compliance automation.",
    descriptionZH:
      "聯手為企業數位轉型和合規自動化提供整合解決方案。",
    descriptionZHSimp:
      "联手为企业数字转型和合规自动化提供整合解决方案。",
    category: "company",
    categoryLabel: "Company News",
    categoryLabelZH: "公司動態",
    categoryLabelZHSimp: "公司动态",
    date: "2026-05-20",
    link: "#",
  },
  {
    id: "news-005",
    title: "Hong Kong Labor Market Trends: Q2 2026 Analysis",
    titleZH: "香港勞工市場趨勢：2026 年第二季分析",
    titleZHSimp: "香港劳工市场趋势：2026 年第二季分析",
    description:
      "Deep dive into employment regulations, talent acquisition strategies, and compliance requirements for Hong Kong operations.",
    descriptionZH:
      "深入探討香港就業法規、人才招聘策略和營運合規要求。",
    descriptionZHSimp:
      "深入探讨香港就业法规、人才招聘策略和运营合规要求。",
    category: "industry",
    categoryLabel: "Industry Insights",
    categoryLabelZH: "行業洞見",
    categoryLabelZHSimp: "行业洞见",
    date: "2026-05-15",
    link: "#",
  },
  {
    id: "news-006",
    title: "Award Recognition: Best Cross-Border Service Provider 2026",
    titleZH: "獎項認可：2026 年最佳跨境服務提供商",
    titleZHSimp: "奖项认可：2026 年最佳跨境服务提供商",
    description:
      "Recognized by industry leaders for excellence in cross-border service delivery and customer satisfaction.",
    descriptionZH:
      "因在跨境服務交付和客戶滿意度方面的卓越表現而獲得業界認可。",
    descriptionZHSimp:
      "因在跨境服务交付和客户满意度方面的卓越表现而获得业界认可。",
    category: "company",
    categoryLabel: "Company News",
    categoryLabelZH: "公司動態",
    categoryLabelZHSimp: "公司动态",
    date: "2026-05-10",
    link: "#",
  },
];

/**
 * Get news by category
 */
export function getNewsByCategory(category: NewsCategory): News[] {
  return DEFAULT_NEWS.filter((news) => news.category === category);
}

/**
 * Get all news sorted by date (newest first)
 */
export function getAllNewsSorted(): News[] {
  return [...DEFAULT_NEWS].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

/**
 * Get news by ID
 */
export function getNewsById(id: string): News | undefined {
  return DEFAULT_NEWS.find((news) => news.id === id);
}
