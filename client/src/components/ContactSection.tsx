/*
 * Contact Section — Neo-Singularity Holdings Limited
 * ====================================================
 * Spec: Form inputs — underline only (no box border)
 * Background: #FFFFFF
 * Layout: 2-column (info left, form right)
 * Added: WeChat QR code section below contact info
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";

const CONTACT_INFO = {
  "zh-TW": {
    eyebrow: "聯絡我們",
    title: "開始您的增長之旅",
    description: "填寫表單，我們的顧問將在 24 小時內與您聯繫，討論您的業務需求。",
    nameLabel: "姓名",
    emailLabel: "電郵",
    companyLabel: "公司名稱",
    messageLabel: "業務需求簡述",
    submitLabel: "提交諮詢",
    submittedMsg: "感謝您的諮詢，我們將盡快聯繫您。",
    wechatTitle: "關注微信公眾號",
    wechatDesc: "掃描二維碼，關注我們的微信公眾號，獲取最新資訊和服務。",
    infoItems: [
      { label: "電郵", value: "jacky@gmahltd.com" },
      { label: "電話", value: "+852 6901 5448" },
      { label: "地址", value: "香港" },
    ],
  },
  "zh-CN": {
    eyebrow: "联系我们",
    title: "开始您的增长之旅",
    description: "填写表单，我们的顾问将在 24 小时内与您联系，讨论您的业务需求。",
    nameLabel: "姓名",
    emailLabel: "邮箱",
    companyLabel: "公司名称",
    messageLabel: "业务需求简述",
    submitLabel: "提交咨询",
    submittedMsg: "感谢您的咨询，我们将尽快联系您。",
    wechatTitle: "关注微信公众号",
    wechatDesc: "扫描二维码，关注我们的微信公众号，获取最新资讯和服务。",
    infoItems: [
      { label: "邮箱", value: "jacky@gmahltd.com" },
      { label: "电话", value: "+852 6901 5448" },
      { label: "地址", value: "香港" },
    ],
  },
  en: {
    eyebrow: "Contact",
    title: "Start Your Growth Journey",
    description: "Fill in the form and our consultants will reach out within 24 hours to discuss your business needs.",
    nameLabel: "Name",
    emailLabel: "Email",
    companyLabel: "Company",
    messageLabel: "Brief description of your needs",
    submitLabel: "Submit Inquiry",
    submittedMsg: "Thank you for your inquiry. We will be in touch shortly.",
    wechatTitle: "Follow Our WeChat Official Account",
    wechatDesc: "Scan the QR code to follow our WeChat official account for the latest updates and services.",
    infoItems: [
      { label: "Email", value: "jacky@gmahltd.com" },
      { label: "Phone", value: "+852 6901 5448" },
      { label: "Location", value: "Hong Kong" },
    ],
  },
};

export default function ContactSection() {
  const { lang } = useLanguage();
  const copy = CONTACT_INFO[lang];
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      style={{ backgroundColor: "#FFFFFF" }}
      className="ns-section"
    >
      <div className="ns-container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* Left: Info */}
          <div>
            <p className="ns-section-eyebrow">{copy.eyebrow}</p>
            <h2
              className="ns-display-2"
              style={{ marginBottom: "20px" }}
            >
              {copy.title}
            </h2>
            <span className="ns-teal-line" />
            <p
              className="ns-body-lg"
              style={{ color: "#64748B", marginBottom: "48px", maxWidth: "400px" }}
            >
              {copy.description}
            </p>

            {/* Contact info items */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0", marginBottom: "48px" }}>
              {copy.infoItems.map((item) => (
                <div
                  key={item.label}
                  className="ns-card-feature"
                  style={{ display: "flex", gap: "16px", alignItems: "baseline" }}
                >
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: "#94A3B8",
                      minWidth: "56px",
                    }}
                  >
                    {item.label}
                  </span>
                  <span style={{ fontSize: "15px", color: "#0A1628", fontWeight: 500 }}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* WeChat QR Code Section */}
            <div style={{ borderTop: "1px solid #E2E8F0", paddingTop: "32px" }}>
              <h3 style={{ fontSize: "16px", fontWeight: 600, color: "#0A1628", marginBottom: "12px" }}>
                {copy.wechatTitle}
              </h3>
              <p style={{ fontSize: "14px", color: "#64748B", marginBottom: "20px", maxWidth: "300px" }}>
                {copy.wechatDesc}
              </p>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  // Open WeChat QR code in new window
                  window.open("/manus-storage/qrcode_for_gh_7cd294a9c1f6_430_e0b35ee8.jpg", "_blank");
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "120px",
                  height: "120px",
                  border: "2px solid #E2E8F0",
                  borderRadius: "8px",
                  backgroundColor: "#F8FAFC",
                  transition: "all 200ms ease",
                  cursor: "pointer",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "#00C4A7";
                  el.style.backgroundColor = "#F0FDFB";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "#E2E8F0";
                  el.style.backgroundColor = "#F8FAFC";
                }}
              >
                <img
                  src="/manus-storage/qrcode_for_gh_7cd294a9c1f6_430_e0b35ee8.jpg"
                  alt="WeChat QR Code"
                  style={{ width: "100%", height: "100%", borderRadius: "6px", objectFit: "cover" }}
                />
              </a>
              <p style={{ fontSize: "12px", color: "#94A3B8", marginTop: "12px" }}>
                {lang === "zh-TW" ? "點擊查看二維碼" : lang === "zh-CN" ? "点击查看二维码" : "Click to view QR code"}
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div>
            {submitted ? (
              <div role="status" aria-live="polite"
                style={{
                  padding: "48px 32px",
                  border: "1px solid #E2E8F0",
                  borderRadius: "8px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(0,196,167,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px",
                  }}
                >
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#00C4A7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="4 11 9 16 18 7" />
                  </svg>
                </div>
                <p style={{ fontSize: "16px", color: "#0A1628", fontWeight: 500 }}>
                  {copy.submittedMsg}
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: "32px" }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                  <div>
                    <label
                      htmlFor="contact-name"
                      style={{
                        display: "block",
                        fontSize: "12px",
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: "#94A3B8",
                        marginBottom: "8px",
                      }}
                    >
                      {copy.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      className="ns-input"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder=""
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      style={{
                        display: "block",
                        fontSize: "12px",
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: "#94A3B8",
                        marginBottom: "8px",
                      }}
                    >
                      {copy.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      autoComplete="email"
                      className="ns-input"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder=""
                    />
                  </div>
                </div>

                <div>
                    <label
                      htmlFor="contact-company"
                      style={{
                        display: "block",
                        fontSize: "12px",
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: "#94A3B8",
                        marginBottom: "8px",
                      }}
                    >
                      {copy.companyLabel}
                  </label>
                    <input
                      id="contact-company"
                      name="company"
                      autoComplete="organization"
                      className="ns-input"
                      type="text"
                      value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder=""
                  />
                </div>

                <div>
                    <label
                      htmlFor="contact-message"
                      style={{
                        display: "block",
                        fontSize: "12px",
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: "#94A3B8",
                        marginBottom: "8px",
                      }}
                    >
                      {copy.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="ns-input"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder=""
                    style={{ resize: "none" }}
                  />
                </div>

                <button
                  type="submit"
                  className="ns-btn-primary"
                  style={{ alignSelf: "flex-start" }}
                >
                  {copy.submitLabel}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
