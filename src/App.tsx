import React, { useState } from "react";
import { Sparkles, Languages, Settings, FileText, LayoutGrid, Award, Info, AlertTriangle, TrendingUp, KeyRound, CheckCircle } from "lucide-react";
import { ToolId, Language } from "./types";
import ToolSEOAssistant from "./components/ToolSEOAssistant.tsx";
import ToolWordCounter from "./components/ToolWordCounter.tsx";
import ToolCompoundCalc from "./components/ToolCompoundCalc.tsx";
import ToolPasswordQR from "./components/ToolPasswordQR.tsx";
import ToolAdSenseGuide from "./components/ToolAdSenseGuide.tsx";
import ToolDomainManager from "./components/ToolDomainManager.tsx";
import AdSenseSimulator from "./components/AdSenseSimulator.tsx";

export default function App() {
  const [lang, setLang] = useState<Language>("ar");
  const [activeTool, setActiveTool] = useState<ToolId>("seo-assistant");
  const [showPlacementGuide, setShowPlacementGuide] = useState(true);

  // Toggle Language
  const toggleLanguage = () => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  };

  return (
    <div 
      className="min-h-screen bg-zinc-50/50 text-zinc-800 font-sans flex flex-col justify-between"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      {/* 1. Leaderboard Ad Placement Spot (Visible on Desktop / Tablets) */}
      <div className="bg-white border-b border-zinc-100 py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex justify-center">
          <AdSenseSimulator slotType="leaderboard" showPlacementGuide={showPlacementGuide} />
        </div>
      </div>

      {/* 2. Primary Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200/60 shadow-sm px-4 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo & Slogan */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-600 rounded-2xl text-white shadow-md shadow-emerald-500/10">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="text-base font-bold text-zinc-950 tracking-tight flex items-center gap-1">
                {lang === "ar" ? "سويفت سيو وأدوات أرباح أدسنس" : "SwiftSEO & AdSense Cash Suite"}
              </h1>
              <p className="text-[10px] text-zinc-500 font-medium">
                {lang === "ar" 
                  ? "بوابتك لتصدر نتائج جوجل، أرشفة المقالات، وتحقيق أقصى عوائد أدسنس" 
                  : "SEO-optimized calculators, semantic analyzers & publisher blueprints"}
              </p>
            </div>
          </div>

          {/* Bilingual controls and quick toggles */}
          <div className="flex items-center gap-3">
            {/* Guide blueprint switch */}
            <button
              onClick={() => setShowPlacementGuide(!showPlacementGuide)}
              className={`px-3 py-1.5 rounded-xl border text-[11px] font-bold cursor-pointer transition-all flex items-center gap-1.5 ${
                showPlacementGuide 
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200/60" 
                  : "bg-white text-zinc-600 border-zinc-200 hover:bg-zinc-50"
              }`}
            >
              <Settings className={`w-3.5 h-3.5 ${showPlacementGuide ? "animate-spin" : ""}`} />
              <span>
                {lang === "ar" 
                  ? (showPlacementGuide ? "إخفاء أكواد أدسنس 📝" : "إظهار أكواد ومواضع أدسنس 👁️")
                  : (showPlacementGuide ? "Hide Live Ad Codes 📝" : "Show Live Ad Codes 👁️")}
              </span>
            </button>

            {/* VIP Domain Badge */}
            <button
              onClick={() => setActiveTool("domain-manager")}
              className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl text-xs font-bold font-sans cursor-pointer flex items-center gap-1.5 hover:shadow-md transition active:scale-95"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-100"></span>
              </span>
              <span>{lang === "ar" ? "🌐 نطاق SwiftSEO.vip نشط" : "🌐 SwiftSEO.vip Active"}</span>
            </button>

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="px-3 py-1.5 bg-zinc-900 text-white rounded-xl text-xs font-bold font-sans cursor-pointer flex items-center gap-1.5 hover:bg-zinc-800 transition active:scale-95"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{lang === "ar" ? "English" : "العربية"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* 3. Main Dashboard Body (Bento Layout) */}
      <main className="max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-grow">
        
        {/* Sidebar Navigation & Live CPC Gauge */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-4 rounded-2xl border border-zinc-100 shadow-sm space-y-4">
            <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1">
              <LayoutGrid className="w-4 h-4 text-emerald-600" />
              {lang === "ar" ? "الأدوات الذكية المتاحة" : "Available Intelligent Tools"}
            </h2>

            {/* Navigation Options list */}
            <nav className="flex flex-col gap-1.5">
              {[
                { id: "seo-assistant", titleAr: "مساعد السيو والذكاء الاصطناعي", titleEn: "AI SEO Content Planner", descAr: "كتابة خطة متكاملة ومسودة للمقالات", descEn: "Keywords, structures & schemas" },
                { id: "word-counter", titleAr: "محلل كثافة الكلمات الذكي", titleEn: "Semantic Keyword Density", descAr: "تحليل تكرار الكلمات ووقت القراءة", descEn: "Dwell-time counters & LSI check" },
                { id: "compound-calc", titleAr: "حاسبة الأرباح التراكمية", titleEn: "Compound Interest & AdSense", descAr: "توقع أرباح أدسنس وعوائد الاستثمار", descEn: "Organic traffic yield projection" },
                { id: "qr-generator", titleAr: "الحماية والأمان الفوري (QR & Pass)", titleEn: "Secure Privacy Utilities", descAr: "توليد كلمات مرور قوية ورموز QR", descEn: "Generate vector matrix codes" },
                { id: "adsense-guide", titleAr: "دليل قبول أدسنس الشامل", titleEn: "AdSense Approval Secrets", descAr: "خطوات تفعيل الحساب وتفادي الرفض", descEn: "Niche CPC tables & safety guide" },
                { id: "domain-manager", titleAr: "🌐 إدارة النطاقات والتحذيرات", titleEn: "🌐 Premium Domain & Redirects", descAr: "محاكاة دومين فاخر وتخطي التحذيرات", descEn: "VIP domain simulator & bypass" },
              ].map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id as ToolId)}
                  className={`w-full p-3 rounded-xl text-right transition-all cursor-pointer border flex flex-col ${
                    activeTool === tool.id 
                      ? "bg-zinc-950 text-white border-zinc-900 shadow-sm" 
                      : "bg-white hover:bg-zinc-50 border-transparent text-zinc-700"
                  }`}
                  dir={lang === "ar" ? "rtl" : "ltr"}
                >
                  <span className="text-xs font-bold">
                    {lang === "ar" ? tool.titleAr : tool.titleEn}
                  </span>
                  <span className={`text-[10px] mt-0.5 ${activeTool === tool.id ? "text-emerald-400" : "text-zinc-400"}`}>
                    {lang === "ar" ? tool.descAr : tool.descEn}
                  </span>
                </button>
              ))}
            </nav>
          </div>

          {/* Simulated Sidebar Banner */}
          <div className="flex justify-center">
            <AdSenseSimulator slotType="sidebar" showPlacementGuide={showPlacementGuide} />
          </div>

          {/* Quick AdSense ROI Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-950 text-white border border-zinc-800 space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">{lang === "ar" ? "صيغة النجاح المالي" : "Cash Yield Formula"}</span>
              <Award className="w-4 h-4 text-amber-500 animate-bounce" />
            </div>
            <h4 className="text-xs font-bold leading-normal">
              {lang === "ar" ? "السر الذهبي للربح من جوجل أدسنس:" : "Ultimate AdSense Secret:"}
            </h4>
            <p className="text-[11px] text-zinc-300 leading-relaxed font-sans">
              {lang === "ar"
                ? "ابدأ بتوليد خطة المقال باستخدام (مساعد السيو)، ثم الصقه في (محلل كثافة الكلمات) للتأكد من الكثافة. ادمج الـ Schema في صفحتك. هذه الأدوات مصممة لرفع نسبة النقر CTR تلقائياً!"
                : "Generate drafts with our AI, review densities in the Word counter, and stick clean Schema in your head tag. Dynamic calculators boost visitor duration exponentially!"}
            </p>
          </div>
        </div>

        {/* Dynamic Tool Display Stage */}
        <div className="lg:col-span-9 space-y-6">
          {activeTool === "seo-assistant" && <ToolSEOAssistant language={lang} />}
          {activeTool === "word-counter" && <ToolWordCounter language={lang} />}
          {activeTool === "compound-calc" && <ToolCompoundCalc language={lang} />}
          {activeTool === "qr-generator" && <ToolPasswordQR language={lang} />}
          {activeTool === "adsense-guide" && <ToolAdSenseGuide language={lang} />}
          {activeTool === "domain-manager" && <ToolDomainManager language={lang} />}

          {/* Sponsored Rectangle Placement at the bottom of the active tool results */}
          <div className="flex justify-center">
            <AdSenseSimulator slotType="rectangle" showPlacementGuide={showPlacementGuide} />
          </div>
        </div>
      </main>

      {/* 4. Footer & Sticky Anchor */}
      <footer className="bg-white border-t border-zinc-200 py-6 px-4 mt-12 text-center text-xs text-zinc-400 font-sans">
        <div className="max-w-7xl mx-auto space-y-3">
          <p className="font-medium text-zinc-500">
            © 2026 SwiftSEO & AdSense Cash Suite. {lang === "ar" ? "برمجة حصرية مستوفية لشروط جوجل بالكامل." : "Crafted with clean TypeScript & SEO Guidelines."}
          </p>
          <div className="flex justify-center gap-4 text-[11px] font-medium text-zinc-400">
            <span className="hover:text-zinc-600 transition cursor-pointer">{lang === "ar" ? "سياسة الخصوصية" : "Privacy Policy"}</span>
            <span>•</span>
            <span className="hover:text-zinc-600 transition cursor-pointer">{lang === "ar" ? "اتفاقية الاستخدام" : "Terms of Service"}</span>
            <span>•</span>
            <span className="hover:text-zinc-600 transition cursor-pointer">{lang === "ar" ? "اتصل بنا" : "Contact Support"}</span>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile/Desktop Anchor Spot */}
      <AdSenseSimulator slotType="sticky-footer" showPlacementGuide={showPlacementGuide} />
    </div>
  );
}
