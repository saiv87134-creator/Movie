import React, { useState } from "react";
import { Sparkles, ArrowRight, Clipboard, Check, Lightbulb, AlertCircle, RefreshCw, Send, HelpCircle, Code, ListOrdered, FileText } from "lucide-react";
import { SEOContentResult } from "../types";

interface ToolSEOAssistantProps {
  language: "ar" | "en";
}

export default function ToolSEOAssistant({ language }: ToolSEOAssistantProps) {
  const [topic, setTopic] = useState("");
  const [keywords, setKeywords] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SEOContentResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/seo-generator", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          keywords,
          language,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to generate SEO content plan.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "عذراً، حدث خطأ أثناء الاتصال بالخادم الذكي. تأكد من إدخال مفتاح الذكاء الاصطناعي بنجاح.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(key);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden p-6" dir={language === "ar" ? "rtl" : "ltr"}>
      {/* Tool Header */}
      <div className="flex items-center justify-between mb-6 border-b border-zinc-100 pb-3">
        <div>
          <h3 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
            {language === "ar" ? "مولد خطط السيو والمقالات بالذكاء الاصطناعي" : "AI SEO Content Planner & Writer"}
          </h3>
          <p className="text-xs text-zinc-500 mt-1">
            {language === "ar" 
              ? "اكتب فكرة مقالك وسيقوم الذكاء الاصطناعي بكتابة مسودة أولية، واستخراج كلمات LSI، وتجهيز أكواد سكيما Schema لضمان تصدر نتائج بحث جوجل!" 
              : "Enter your content idea to generate SEO keywords, titles, custom structured JSON-LD schema, and high-quality drafts."}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Column */}
        <div className="lg:col-span-4 space-y-4">
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
                {language === "ar" ? "عنوان المقال أو الفكرة الأساسية" : "Main Article Topic / Keyword"}
              </label>
              <input
                type="text"
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder={language === "ar" ? "مثال: فوائد الشاي الأخضر للتخسيس" : "e.g., Best Compound Interest Calculators"}
                className="w-full p-3 text-sm text-zinc-800 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition font-sans"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
                {language === "ar" ? "كلمات مفتاحية مستهدفة (اختياري)" : "Target Focus Keywords (Optional)"}
              </label>
              <input
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder={language === "ar" ? "مثال: الشاي الأخضر، حرق الدهون، التخسيس السريع" : "e.g., passive income, financial freedom, investing"}
                className="w-full p-3 text-sm text-zinc-800 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition font-sans"
              />
              <p className="text-[10px] text-zinc-400 mt-1 leading-normal">
                {language === "ar" 
                  ? "💡 افصل بين الكلمات بفواصل لتوجيه الذكاء الاصطناعي بدقة." 
                  : "💡 Separate keywords with commas to instruct the AI writer explicitly."}
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition shadow-sm hover:shadow active:scale-[0.98] disabled:opacity-75 disabled:pointer-events-none`}
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{language === "ar" ? "جاري التوليد والتحسين..." : "Generating Strategic SEO Content..."}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>{language === "ar" ? "توليد خطة السيو الذكية" : "Generate Optimized SEO Blueprint"}</span>
                </>
              )}
            </button>
          </form>

          {/* Tips Card to avoid blank spaces */}
          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/50 space-y-2">
            <h4 className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              {language === "ar" ? "كيف تكسب من هذا التوليد؟" : "How to Monetize This?"}
            </h4>
            <ul className="text-[11px] text-amber-800 space-y-1.5 list-disc list-inside leading-relaxed font-sans">
              {language === "ar" ? (
                <>
                  <li>توليد مقالات حصرية يرفع نسبة قبول موقعك في أدسنس.</li>
                  <li>كود سكيما (Schema) المرفق يضمن لك الظهور كـ "صندوق إجابة" في جوجل مما يضاعف الزيارات.</li>
                  <li>تحسين الكثافة اللغوية يحميك من عقوبة المحتوى غير المرغوب فيه.</li>
                </>
              ) : (
                <>
                  <li>Generate exclusive content to speed up AdSense approval.</li>
                  <li>Copy the JSON-LD Schema to get featured rich snippets on Google.</li>
                  <li>Keep target keyword density natural (1-2.5%) for safety.</li>
                </>
              )}
            </ul>
          </div>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-8 border border-zinc-100 rounded-xl bg-zinc-50/50 p-4 min-h-[400px] flex flex-col justify-center">
          {loading && (
            <div className="text-center py-20 space-y-4">
              <div className="inline-block relative">
                <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-600 rounded-full animate-spin"></div>
                <Sparkles className="w-5 h-5 text-amber-500 absolute top-3.5 left-3.5 animate-pulse" />
              </div>
              <div className="max-w-xs mx-auto">
                <p className="text-xs font-bold text-zinc-700 animate-pulse">
                  {language === "ar" ? "يقوم محرك Gemini 3.5 بصياغة خطتك التسويقية..." : "Gemini is engineering your high-converting copy..."}
                </p>
                <p className="text-[10px] text-zinc-400 mt-1 leading-normal">
                  {language === "ar" 
                    ? "نقوم باستخلاص الكلمات البديلة LSI وتصميم كود سكيما وبناء مسودة جاهزة للنشر." 
                    : "Structuring schemas, planning H2/H3 headings, and outputting an optimized article outline."}
                </p>
              </div>
            </div>
          )}

          {!loading && !result && !error && (
            <div className="text-center py-20 text-zinc-400 font-sans space-y-2">
              <Sparkles className="w-8 h-8 text-zinc-300 mx-auto" />
              <p className="text-xs font-bold text-zinc-500">
                {language === "ar" ? "بانتظار فكرتك الرائعة لتوليد الخطة فوراً!" : "Ready for your vision. Fill in the topic and press generate!"}
              </p>
              <p className="text-[11px] text-zinc-400 max-w-sm mx-auto leading-normal">
                {language === "ar" 
                  ? "سنوفر لك عنوان CTR عالي، ميتاديسكريبشن، قائمة ترويسات H2/H3، كود سكيما، ونص مقال متكامل لتتصدر نتائج البحث وتزيد أرباحك." 
                  : "We'll engineer an ultra-high CTR title, description, schema code, keywords, outline, and a high-quality draft."}
              </p>
            </div>
          )}

          {error && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 space-y-2">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-500" />
                <h4 className="text-xs font-bold">{language === "ar" ? "فشل الاتصال بمحرك الذكاء الاصطناعي" : "AI Generation Error"}</h4>
              </div>
              <p className="text-xs leading-relaxed">{error}</p>
              <p className="text-[10px] text-rose-600/80 leading-normal font-sans">
                {language === "ar" 
                  ? "تأكد من إعداد مفتاح GEMINI_API_KEY بنجاح في الإعدادات أو المحاولة مرة أخرى." 
                  : "Verify that GEMINI_API_KEY is configured correctly inside your workspace settings and retry."}
              </p>
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-fade-in" dir={language === "ar" ? "rtl" : "ltr"}>
              {/* Header Box */}
              <div className="bg-white p-4 rounded-xl border border-zinc-100 shadow-sm relative">
                <button
                  onClick={() => handleCopy(`${result.seoTitle}\n\n${result.metaDescription}`, "meta")}
                  className="absolute top-3 left-3 md:left-auto md:right-3 text-zinc-400 hover:text-zinc-800 transition p-1 rounded hover:bg-zinc-100 flex items-center gap-1 text-[11px]"
                >
                  {copiedText === "meta" ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-500 font-bold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Clipboard className="w-3.5 h-3.5" />
                      <span>Copy Meta</span>
                    </>
                  )}
                </button>
                <div className="space-y-3 pl-8 md:pl-0">
                  <div>
                    <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full uppercase">
                      {language === "ar" ? "العنوان الأكثر نقراً (Title Tag)" : "High CTR SEO Title"}
                    </span>
                    <h4 className="text-base font-bold text-zinc-900 mt-1">{result.seoTitle}</h4>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded-full uppercase">
                      {language === "ar" ? "الوصف الميتا (Meta Description)" : "Meta Description"}
                    </span>
                    <p className="text-xs text-zinc-600 mt-1 leading-relaxed">{result.metaDescription}</p>
                  </div>
                </div>
              </div>

              {/* Grid 2 Column for Keywords & Schema */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Secondary LSI Keywords */}
                <div className="bg-white p-4 rounded-xl border border-zinc-100 shadow-sm">
                  <h5 className="text-xs font-bold text-zinc-700 flex items-center gap-1.5 mb-2.5">
                    <ListOrdered className="w-3.5 h-3.5 text-emerald-600" />
                    {language === "ar" ? "الكلمات الدلالية الثانوية (LSI Keywords)" : "Semantic / LSI Keywords"}
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {result.lsiKeywords.map((kw, i) => (
                      <span key={i} className="text-xs font-mono bg-zinc-100/80 text-zinc-800 px-2 py-1 rounded border border-zinc-200/50">
                        {kw}
                      </span>
                    ))}
                  </div>
                  <p className="text-[10px] text-zinc-400 leading-normal mt-2.5 font-sans">
                    {language === "ar" 
                      ? "💡 ادمج هذه الكلمات الرديفة في فقرات المقال لرفع تصنيف موقعك." 
                      : "💡 Blend these synonyms within subheaders to rank for adjacent queries."}
                  </p>
                </div>

                {/* Schema Markup */}
                <div className="bg-white p-4 rounded-xl border border-zinc-100 shadow-sm flex flex-col justify-between">
                  <div>
                    <h5 className="text-xs font-bold text-zinc-700 flex items-center gap-1.5 mb-1.5">
                      <Code className="w-3.5 h-3.5 text-sky-600" />
                      {language === "ar" ? "كود السكيما المدمج (JSON-LD Schema)" : "Rich Snippet JSON-LD Schema"}
                    </h5>
                    <p className="text-[10px] text-zinc-400 leading-snug mb-2 font-sans">
                      {language === "ar" 
                        ? "انسخ هذا الكود وضعه في وسم <head> في موقعك للظهور بشكل مميز في جوجل." 
                        : "Copy this code structure into your HTML <head> for rich featured results."}
                    </p>
                  </div>
                  <div className="flex items-center justify-between bg-zinc-900 rounded-lg p-2 mt-1">
                    <span className="text-[10px] text-zinc-400 font-mono">Article/FAQ Schema</span>
                    <button
                      onClick={() => handleCopy(result.schemaJSON, "schema")}
                      className="text-[10px] text-emerald-400 hover:text-white font-medium flex items-center gap-1"
                    >
                      {copiedText === "schema" ? "Copied!" : "Copy Code"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Actionable Rank Tips */}
              <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-2">
                <h5 className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-emerald-600" />
                  {language === "ar" ? "توصيات السيو لتصدر النتيجة #1" : "Actionable Action Plan to Rank #1"}
                </h5>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-emerald-900 font-sans list-inside list-disc">
                  {result.seoScoreTips.map((tip, index) => (
                    <li key={index} className="leading-relaxed">{tip}</li>
                  ))}
                </ul>
              </div>

              {/* Article Outline */}
              <div className="bg-white p-4 rounded-xl border border-zinc-100 shadow-sm">
                <h5 className="text-xs font-bold text-zinc-700 flex items-center gap-1.5 mb-3">
                  <FileText className="w-3.5 h-3.5 text-indigo-600" />
                  {language === "ar" ? "الهيكل التنظيمي للمقال (Headings Structure)" : "Optimized Heading Structure (H2/H3)"}
                </h5>
                <div className="space-y-3">
                  {result.articleOutline.map((item, i) => (
                    <div key={i} className="border-l-2 border-emerald-500 pl-3 py-0.5">
                      <div className="text-xs font-bold text-zinc-800">{item.heading}</div>
                      <div className="text-[11px] text-zinc-500 mt-0.5">{item.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Full Draft Section */}
              <div className="bg-white p-5 rounded-xl border border-zinc-100 shadow-sm space-y-3 relative">
                <div className="flex justify-between items-center border-b border-zinc-100 pb-2">
                  <span className="text-xs font-bold text-zinc-700 uppercase">
                    {language === "ar" ? "مسودة المقال التوليدية الذكية" : "AI Generated Article Draft"}
                  </span>
                  <button
                    onClick={() => handleCopy(result.fullDraft, "draft")}
                    className="text-zinc-400 hover:text-zinc-800 transition p-1 rounded hover:bg-zinc-100 flex items-center gap-1 text-xs"
                  >
                    {copiedText === "draft" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-emerald-500 font-bold">Copied Article</span>
                      </>
                    ) : (
                      <>
                        <Clipboard className="w-3.5 h-3.5" />
                        <span>{language === "ar" ? "نسخ المقال بالكامل" : "Copy Article"}</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="text-xs text-zinc-700 leading-relaxed font-sans space-y-4 max-h-[350px] overflow-y-auto pr-2 scrollbar-thin">
                  {result.fullDraft.split("\n\n").map((para, i) => {
                    if (para.startsWith("###")) {
                      return <h4 key={i} className="text-sm font-bold text-zinc-900 mt-4 mb-2">{para.replace("###", "").trim()}</h4>;
                    }
                    if (para.startsWith("##")) {
                      return <h3 key={i} className="text-base font-bold text-zinc-900 mt-4 mb-2">{para.replace("##", "").trim()}</h3>;
                    }
                    if (para.startsWith("- ") || para.startsWith("* ")) {
                      return (
                        <ul key={i} className="list-disc list-inside space-y-1.5 my-2 pl-2">
                          {para.split("\n").map((li, idx) => (
                            <li key={idx}>{li.replace(/^[\s-*]+/, "").trim()}</li>
                          ))}
                        </ul>
                      );
                    }
                    return <p key={i}>{para}</p>;
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
