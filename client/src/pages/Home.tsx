/*
 * Home Page — Neo-Singularity Holdings Limited
 * =============================================
 * Section order (per spec):
 * 1. Header (sticky, white)
 * 2. Hero (#FFFFFF)
 * 3. Services (#F8FAFC)
 * 4. How It Works (#FFFFFF)
 * 5. Social Proof (#F8FAFC)
 * 6. Contact (#FFFFFF)
 * 7. Footer (#0A1628 dark)
 */

import { useAuth } from "@/_core/hooks/useAuth";
import { useEffect } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import NewsSection from "@/components/NewsSection";
import IndustryReportsSection from "@/components/IndustryReportsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import SocialProofSection from "@/components/SocialProofSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const frame = window.requestAnimationFrame(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#F8FAFC",
        fontFamily: '"Geist", "Noto Sans SC", "Noto Sans TC", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
      }}
    >
      {/* 1. Sticky Header */}
      <Header />

      {/* 2. Hero — white bg, asymmetric 60/40 */}
      <HeroSection />

      {/* 3. Services — light bg, asymmetric Bento grid */}
      <ServicesSection />

      {/* 3.5. News — white bg, three-column card grid */}
      <NewsSection />

      {/* 3.6. Industry Reports — light bg, PDF downloads */}
      <IndustryReportsSection />

      {/* 4. How It Works — white bg, 4-step horizontal */}
      <HowItWorksSection />

      {/* 5. Social Proof — light bg, stats row */}
      <SocialProofSection />

      {/* 6. Contact — white bg, 2-column form */}
      <ContactSection />

      {/* 7. Footer — dark bg */}
      <Footer />
    </div>
  );
}
