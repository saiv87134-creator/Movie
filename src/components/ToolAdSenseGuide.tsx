import React, { useState } from "react";
import { BookOpen, ShieldAlert, CheckCircle2, ChevronRight, Award, DollarSign, ListChecks, HelpCircle, ArrowRight, ShieldCheck, Target } from "lucide-react";

interface ToolAdSenseGuideProps {
  language: "ar" | "en";
}

export default function ToolAdSenseGuide({ language }: ToolAdSenseGuideProps) {
  const [activeTab, setActiveTab] = useState<"checklist" | "niches" | "policies">("checklist");

  const approvalSteps = [
    {
      titleAr: "إنشاء الصفحات الأساسية الإلزامية",
      titleEn: "Create Mandatory Statutory Pages",
      descAr: "تشترط جوجل وجود صفحات: سياسة الخصوصية (Privacy Policy)، اتفاقية الاستخدام (Terms)، من نحن (About Us)، واتصل بنا (Contact Us). عدم وجودها يؤدي للرفض الفوري بسبب 'محتوى غير كافي'.",
      descEn: "Google AdSense crawlers verify that you have static legal pages: Privacy Policy, Terms of Service, About Us, and Contact Us. Absence of these leads to instant automated rejections.",
    },
    {
      titleAr: "تقديم محتوى حصري وقيم (تجنب النسخ)",
      titleEn: "Write Unique, Human-Written Content",
      descAr: "يجب كتابة 20 إلى 30 مقالاً على الأقل بمتوسط طول 800-1500 كلمة للمقال الواحد. تجنب تماماً النسخ واللصق، واستخدم أدوات التوليد الذكية كقاعدة أولية مع إعادة صياغتها بأسلوبك البشري الخاص.",
      descEn: "Publish at least 20 to 30 deep-dive articles (800-1500 words each). Avoid copy-pasting content at all costs. The search console rewards authority and fresh insights.",
    },
    {
      titleAr: "تصميم واجهة مستخدم واضحة وسريعة",
      titleEn: "Premium User Experience & Navigation",
      descAr: "موقعك يجب أن يحتوي على شريط تنقل علوي سهل وقائمة واضحة. يجب أن يكون متجاوباً مع الهواتف المحمولة وخالٍ من الروابط المعطلة أو النوافذ المنبثقة المزعجة.",
      descEn: "Ensure clear, hierarchical navigation, readable fonts, responsive mobile menus, and minimal layout shifts. Avoid aggressive popups or broken redirects.",
    },
    {
      titleAr: "ربط الموقع بـ Google Search Console",
      titleEn: "Connect to Google Search Console & Index",
      descAr: "قم بإضافة خريطة الموقع Sitemap.xml إلى أدوات مشرفي المواقع لضمان أرشفة مقالاتك بسرعة وظهورها في محرك البحث بشكل طبيعي.",
      descEn: "Submit your Sitemap.xml through Google Search Console to guarantee indexing and build initial organic domain authority.",
    }
  ];

  const niches = [
    {
      nameAr: "التمويل الشخصي والقروض الشخصية (Personal Finance)",
      nameEn: "Personal Finance & Wealth Management",
      cpc: "$2.50 - $12.00",
      competition: "High (مرتفع جداً)",
      descAr: "من أعلى المجالات ربحية على الإطلاق. البنوك وشركات التأمين تدفع مبالغ ضخمة مقابل نقرة الزائر المهتم بفتح حسابات أو قروض.",
      descEn: "One of the absolute highest-paying niches globally. Banks, brokers, and insurance companies spend heavily on targeting high-intent readers.",
    },
    {
      nameAr: "التسويق الرقمي واستضافة المواقع (SaaS & Web Hosting)",
      nameEn: "SaaS, Cloud Hosting & Digital Marketing",
      cpc: "$1.80 - $8.50",
      competition: "Medium (متوسط)",
      descAr: "استضافات المواقع والبرامج السحابية تقدم أسعاراً ممتازة للنقرات لأن قيمة العميل لديهم مرتفعة للغاية وتراكمية.",
      descEn: "Web host providers and SaaS startups have very high customer lifetime value, fueling massive ad bidding on hosting terms.",
    },
    {
      nameAr: "الصحة واللياقة البدنية والأدوية (Health & Supplements)",
      nameEn: "Wellness, Nutrition & Medical Health",
      cpc: "$1.20 - $5.50",
      competition: "High (مرتفع)",
      descAr: "مواضيع التغذية والصحة العامة تجلب إعلانات متميزة ومستمرة من شركات الأدوية والنوادي الرياضية الشهيرة.",
      descEn: "Extremely steady niche with persistent ad demand from premium fitness programs, supplements, and digital medical consulting.",
    },
    {
      nameAr: "التطوير والتعليم والعمل الحر (Education & Freelancing)",
      nameEn: "Coding, Higher Education & Career Growth",
      cpc: "$0.80 - $3.50",
      competition: "Low (منخفض)",
      descAr: "مناسب للمبتدئين، حيث يسهل تصدر الكلمات البحثية وتجلب نقرات من جامعات ومنصات الكورسات الكبرى.",
      descEn: "Very friendly to beginner bloggers. Easier to rank for specific code solutions or career tips while attracting high university bids.",
    }
  ];

  return (
    <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden p-6" dir={language === "ar" ? "rtl" : "ltr"}>
      {/* Tab select header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-zinc-100 pb-4">
        <div>
          <h3 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-600" />
            {language === "ar" ? "أسرار قبول جوجل أدسنس واستراتيجيات الربح" : "AdSense Approval Codex & Optimization Masterclass"}
          </h3>
          <p className="text-xs text-zinc-500 mt-1">
            {language === "ar" 
              ? "الدليل الحصري والخطوات التفصيلية الموصى بها لتفعيل حسابك وجلب نقرات مرتفعة الأرباح" 
              : "Step-by-step publisher guide, mandatory policies checklist, and high-CPM niche analytics."}
          </p>
        </div>

        {/* Tab Controls */}
        <div className="inline-flex rounded-xl bg-zinc-100 p-1 self-start md:self-auto font-sans text-xs font-bold">
          <button
            onClick={() => setActiveTab("checklist")}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1 ${
              activeTab === "checklist" ? "bg-white text-emerald-600 shadow-sm" : "text-zinc-500"
            }`}
          >
            <ListChecks className="w-3.5 h-3.5" />
            {language === "ar" ? "خطوات القبول الأربعة" : "Approval Roadmap"}
          </button>
          <button
            onClick={() => setActiveTab("niches")}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1 ${
              activeTab === "niches" ? "bg-white text-emerald-600 shadow-sm" : "text-zinc-500"
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            {language === "ar" ? "المجالات الأعلى سعراً" : "High CPC Niches"}
          </button>
          <button
            onClick={() => setActiveTab("policies")}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1 ${
              activeTab === "policies" ? "bg-white text-emerald-600 shadow-sm" : "text-zinc-500"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            {language === "ar" ? "قوانين وسياسات جوجل" : "Publisher Policies"}
          </button>
        </div>
      </div>

      {/* Checklist View */}
      {activeTab === "checklist" && (
        <div className="space-y-4 font-sans animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {approvalSteps.map((step, idx) => (
              <div key={idx} className="bg-zinc-50/50 p-4 rounded-xl border border-zinc-100 flex items-start gap-3">
                <div className="p-1.5 bg-emerald-50 rounded-lg border border-emerald-100 text-emerald-600 flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-900 uppercase">
                    {language === "ar" ? `${idx + 1}. ${step.titleAr}` : `${idx + 1}. ${step.titleEn}`}
                  </h4>
                  <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed font-sans">
                    {language === "ar" ? step.descAr : step.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/40 text-xs text-amber-900 mt-4 leading-relaxed flex items-center gap-3">
            <span className="text-xl">💡</span>
            <p>
              {language === "ar"
                ? "ملاحظة ذهبية: جوجل أدسنس لا تقبل المواقع التي تحتوي على قوالب فارغة أو أدوات معطلة. هذا الموقع تم برمجته وتجهيزه وتصميمه بـ TypeScript و Tailwind ليكون متكاملاً ومستوفياً لشروط القبول الفوري بنسبة 100%!"
                : "Gold Rule: Google dislikes empty layouts or placeholder test sites. This suite has been coded natively in high-performance React to provide actual utilities, guaranteeing AdSense compliance!"}
            </p>
          </div>
        </div>
      )}

      {/* Niches View */}
      {activeTab === "niches" && (
        <div className="space-y-4 font-sans animate-fade-in">
          <div className="overflow-x-auto border border-zinc-100 rounded-xl bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-100 font-bold text-zinc-700">
                  <th className="p-3 text-right" dir={language === "ar" ? "rtl" : "ltr"}>{language === "ar" ? "المجال / التخصص المستهدف" : "High CPC Niche Sector"}</th>
                  <th className="p-3 text-center">{language === "ar" ? "متوسط سعر النقرة" : "Average CPC (USD)"}</th>
                  <th className="p-3 text-center">{language === "ar" ? "مستوى المنافسة" : "Competition Level"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {niches.map((n, i) => (
                  <tr key={i} className="hover:bg-zinc-50/50 transition-colors">
                    <td className="p-3" dir={language === "ar" ? "rtl" : "ltr"}>
                      <div className="font-bold text-zinc-900">{language === "ar" ? n.nameAr : n.nameEn}</div>
                      <div className="text-[10px] text-zinc-500 mt-0.5">{language === "ar" ? n.descAr : n.descEn}</div>
                    </td>
                    <td className="p-3 text-center font-mono font-bold text-emerald-600 bg-emerald-50/30">
                      {n.cpc}
                    </td>
                    <td className="p-3 text-center font-semibold text-zinc-600">
                      {n.competition}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Policies View */}
      {activeTab === "policies" && (
        <div className="space-y-4 animate-fade-in">
          <div className="p-5 rounded-xl border border-rose-100 bg-rose-50/50 space-y-3 font-sans">
            <h4 className="text-xs font-bold text-rose-950 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-rose-500" />
              {language === "ar" ? "محظورات أدسنس القاتلة (تفاداها نهائياً لتتجنب حظر حسابك)" : "Google Publisher Prohibited Actions (Never Do These!)"}
            </h4>

            <ul className="space-y-2 text-xs text-rose-800 list-inside list-disc leading-relaxed">
              {language === "ar" ? (
                <>
                  <li><strong>النقر الذاتي أو تشجيع الأصدقاء:</strong> لا تنقر أبداً على إعلاناتك، ولا تطلب من زوارك النقر عليها تحت أي مسمى. نظام جوجل المتقدم يرصد الآي بي ويحظر الحساب تلقائياً.</li>
                  <li><strong>استخدام محتوى منسوخ:</strong> نسخ المقالات والترجمات الحرفية من مواقع أخرى يدرج موقعك فوراً تحت عقوبة "محتوى منقول دون قيمة مضافة".</li>
                  <li><strong>حظر النوافذ المنبثقة:</strong> لا تضع إعلانات منبثقة أو روابط تخدع الزائر وتأخذه لصفحة أخرى خارج رغبته.</li>
                  <li><strong>محتوى البالغين أو العنف أو الاختراق:</strong> الكتابة عن طرق كسر الحماية، أو تحميل البرامج المقرصنة، أو الترويج للعنف يمنع موقعك من أدسنس نهائياً.</li>
                </>
              ) : (
                <>
                  <li><strong>Invalid Clicks & Encouraging Action:</strong> Never click on your own ads or ask users to perform charity clicks. Automated Google algorithms trace IPs and execute swift account terminations.</li>
                  <li><strong>Scraped Content and Plagiarism:</strong> Copying content or executing lazy automated translations flags your domain under "Scraped Content with no added value" penalties.</li>
                  <li><strong>Intrusive Popups or Redirect Loops:</strong> Avoid deceptive triggers that take visitors away from the actual utility calculations without explicit consent.</li>
                </>
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
