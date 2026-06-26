import React, { useState, useEffect } from "react";
import { BookOpen, AlertTriangle, CheckCircle, BarChart3, HelpCircle, FileText, Languages } from "lucide-react";

interface ToolWordCounterProps {
  language: "ar" | "en";
}

export default function ToolWordCounter({ language }: ToolWordCounterProps) {
  const [text, setText] = useState("");
  const [stats, setStats] = useState({
    words: 0,
    charactersWithSpaces: 0,
    charactersNoSpaces: 0,
    sentences: 0,
    paragraphs: 0,
    readTime: 0, // in minutes
    speakTime: 0, // in minutes
  });
  const [keywordDensity, setKeywordDensity] = useState<{ word: string; count: number; percentage: number }[]>([]);
  const [seoScore, setSeoScore] = useState({
    rating: "Thin Content",
    color: "text-rose-500",
    bg: "bg-rose-50 border-rose-200",
    message: "المحتوى قصير جداً وقد يُعتبر محتوى رقيق (Thin Content) في محركات البحث. ننصح بزيادته عن 300 كلمة.",
    messageEn: "Content is too short and might be flagged as 'Thin Content' by Google. Aim for at least 300 words.",
    progress: 10,
  });

  useEffect(() => {
    const cleanedText = text.trim();
    if (!cleanedText) {
      setStats({
        words: 0,
        charactersWithSpaces: 0,
        charactersNoSpaces: 0,
        sentences: 0,
        paragraphs: 0,
        readTime: 0,
        speakTime: 0,
      });
      setKeywordDensity([]);
      setSeoScore({
        rating: language === "ar" ? "لا يوجد محتوى" : "No Content",
        color: "text-zinc-400",
        bg: "bg-zinc-50 border-zinc-200",
        message: "ابدأ بالكتابة أو لصق مقالك هنا للبدء بالتحليل التلقائي السريع.",
        messageEn: "Start typing or paste your article here to begin the real-time SEO analysis.",
        progress: 0,
      });
      return;
    }

    const wordsArray = cleanedText.split(/\s+/).filter(Boolean);
    const words = wordsArray.length;

    const charactersWithSpaces = text.length;
    const charactersNoSpaces = text.replace(/\s/g, "").length;

    const sentences = cleanedText.split(/[.!?arabic_question_mark؟]+/).filter(s => s.trim().length > 0).length;

    const paragraphs = cleanedText.split(/\n+/).filter(p => p.trim().length > 0).length;

    const readTime = Math.ceil(words / 225);
    const speakTime = Math.ceil(words / 150);

    setStats({
      words,
      charactersWithSpaces,
      charactersNoSpaces,
      sentences,
      paragraphs,
      readTime,
      speakTime,
    });

    const stopWords = new Set([
      "the", "and", "a", "of", "to", "in", "is", "that", "it", "on", "for", "as", "with", "was", "by", "an", "be", "this", "are", "from", "at", "or", "but", "not", "your", "my", "we", "they", "our",
      "في", "من", "على", "إلى", "عن", "مع", "هذا", "هذه", "التي", "الذي", "أن", "إن", "هو", "هي", "كان", "كانت", "و", "ثم", "أو", "لا", "ما", "لم", "لن", "قد", "كل", "هناك", "بين", "بعد", "قبل", "عند"
    ]);

    const wordCounts: { [key: string]: number } = {};
    wordsArray.forEach(w => {
      const normalized = w.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()؟?]/g, "");
      if (normalized && normalized.length > 2 && !stopWords.has(normalized)) {
        wordCounts[normalized] = (wordCounts[normalized] || 0) + 1;
      }
    });

    const sortedKeywords = Object.entries(wordCounts)
      .map(([word, count]) => ({
        word,
        count,
        percentage: parseFloat(((count / words) * 100).toFixed(1)),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    setKeywordDensity(sortedKeywords);

    if (words < 300) {
      setSeoScore({
        rating: language === "ar" ? "محتوى ضعيف (Thin)" : "Thin Content",
        color: "text-rose-500",
        bg: "bg-rose-50 border-rose-200",
        message: "المحتوى قصير جداً. نوصي بكتابة 300 كلمة كحد أدنى للمقالات لتجنب عقوبات محرك البحث والحصول على قبول AdSense.",
        messageEn: "Content is too thin. Google prefers comprehensive articles. Aim for at least 300 words to improve indexability and AdSense approval rates.",
        progress: 25,
      });
    } else if (words >= 300 && words < 800) {
      setSeoScore({
        rating: language === "ar" ? "محتوى قياسي (Standard)" : "Good Draft",
        color: "text-amber-500",
        bg: "bg-amber-50 border-amber-200",
        message: "طول محتوى جيد للمقالات السريعة والحديثة. يفي بمتطلبات السيو الأساسية ولكنه قد لا ينافس بقوة على الكلمات ذات الصعوبة العالية.",
        messageEn: "Good length for basic updates or quick guides. Satisfies index requirements, but might need more depth for highly competitive terms.",
        progress: 60,
      });
    } else if (words >= 800 && words < 1800) {
      setSeoScore({
        rating: language === "ar" ? "مقال ممتاز (Highly Optimized)" : "Highly Optimized",
        color: "text-emerald-500",
        bg: "bg-emerald-50 border-emerald-200",
        message: "طول ممتاز! هذا الحجم يعشقه محرك البحث جوجل. فرصة ظهورك في الصفحة الأولى مرتفعة جداً إذا كان المحتوى مفيداً وحصرياً.",
        messageEn: "Exceptional length! Google algorithms prioritize thorough, well-written pieces of this length. Excellent chance to rank for long-tail keywords.",
        progress: 85,
      });
    } else {
      setSeoScore({
        rating: language === "ar" ? "محتوى مرجعي خارق (Authority Content)" : "Authority Content",
        color: "text-indigo-600",
        bg: "bg-indigo-50 border-indigo-200",
        message: "محتوى مرجعي عملاق! هذا النوع من المقالات يجذب أقوى الروابط الخلفية (Backlinks) بشكل طبيعي ويزيد أرباح أدسنس بنسبة خيالية.",
        messageEn: "Masterpiece resource length! Deep dive content drives organic backlinks naturally, keeping users longer on the page, multiplying your AdSense views.",
        progress: 100,
      });
    }
  }, [text, language]);

  const handleClear = () => setText("");

  return (
    <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden p-6">
      <div className="flex items-center justify-between mb-4 border-b border-zinc-100 pb-3" dir={language === "ar" ? "rtl" : "ltr"}>
        <div>
          <h3 className="text-lg font-bold text-zinc-900">
            {language === "ar" ? "محلل النصوص الذكي وكثافة الكلمات" : "Smart Text & Keyword Density Analyzer"}
          </h3>
          <p className="text-xs text-zinc-500 mt-1">
            {language === "ar" ? "اكتب مقالك وسنقوم بتحليل الكلمات والوقت ومدى ملاءمة السيو فوراً" : "Analyze word counts, LSI keyword density, reading metrics, and SEO score in real-time."}
          </p>
        </div>
        <div className="p-2 bg-zinc-50 rounded-lg text-zinc-500 hover:text-zinc-900 transition cursor-help" title="SEO Metric">
          <FileText className="w-5 h-5" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" dir={language === "ar" ? "rtl" : "ltr"}>
        <div className="lg:col-span-2 flex flex-col space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="font-medium text-zinc-500">
              {language === "ar" ? "مساحة الكتابة واللصق" : "Paste or Write Content"}
            </span>
            <button
              onClick={handleClear}
              className="text-rose-500 hover:text-rose-700 font-medium transition cursor-pointer"
            >
              {language === "ar" ? "مَسْح النص" : "Clear Text"}
            </button>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={language === "ar" ? "الصق مقالك هنا لتتحلل الكلمات والوقت تلقائياً..." : "Paste your draft here to analyze your SEO readability score instantly..."}
            className="w-full min-h-[300px] p-4 text-sm text-zinc-800 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition resize-y font-sans leading-relaxed"
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-zinc-50 p-3 rounded-xl border border-zinc-100 text-center">
            <div>
              <div className="text-lg font-bold text-zinc-800 font-mono">{stats.words}</div>
              <div className="text-[11px] text-zinc-500 font-medium">{language === "ar" ? "كلمة" : "Words"}</div>
            </div>
            <div>
              <div className="text-lg font-bold text-zinc-800 font-mono">{stats.charactersWithSpaces}</div>
              <div className="text-[11px] text-zinc-500 font-medium">{language === "ar" ? "حرف مع المسافات" : "Chars (with space)"}</div>
            </div>
            <div>
              <div className="text-lg font-bold text-zinc-800 font-mono">{stats.charactersNoSpaces}</div>
              <div className="text-[11px] text-zinc-500 font-medium">{language === "ar" ? "حرف بدون مسافات" : "Chars (no space)"}</div>
            </div>
            <div>
              <div className="text-lg font-bold text-zinc-800 font-mono">{stats.paragraphs}</div>
              <div className="text-[11px] text-zinc-500 font-medium">{language === "ar" ? "فقرة" : "Paragraphs"}</div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className={`border p-4 rounded-xl transition-all ${seoScore.bg}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase text-zinc-600">{language === "ar" ? "تقييم المقال لمحرك البحث" : "SEO Content Score"}</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full bg-white/80 border border-zinc-100 ${seoScore.color}`}>
                {seoScore.rating}
              </span>
            </div>

            <div className="h-2 w-full bg-zinc-200/60 rounded-full overflow-hidden mb-3">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${seoScore.progress}%` }}
              />
            </div>

            <p className="text-xs text-zinc-600 leading-relaxed font-sans">
              {language === "ar" ? seoScore.message : seoScore.messageEn}
            </p>
          </div>

          <div className="bg-zinc-50 rounded-xl p-4 border border-zinc-100 space-y-3">
            <h4 className="text-xs font-bold text-zinc-600 uppercase flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-zinc-500" />
              {language === "ar" ? "إحصاءات القراءة والنطق" : "Time to Consume"}
            </h4>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-white p-2 rounded-lg border border-zinc-200/50">
                <div className="text-xs text-zinc-400 font-medium">{language === "ar" ? "مدة القراءة الصامتة" : "Reading Time"}</div>
                <div className="text-sm font-bold text-zinc-800 mt-1 font-mono">
                  {stats.readTime} {language === "ar" ? "دقيقة" : "min"}
                </div>
              </div>
              <div className="bg-white p-2 rounded-lg border border-zinc-200/50">
                <div className="text-xs text-zinc-400 font-medium">{language === "ar" ? "مدة النطق بصوت" : "Speaking Time"}</div>
                <div className="text-sm font-bold text-zinc-800 mt-1 font-mono">
                  {stats.speakTime} {language === "ar" ? "دقيقة" : "min"}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-50 rounded-xl p-4 border border-zinc-100">
            <h4 className="text-xs font-bold text-zinc-600 uppercase flex items-center gap-1.5 mb-2.5">
              <BarChart3 className="w-3.5 h-3.5 text-zinc-500" />
              {language === "ar" ? "أعلى الكلمات تكراراً" : "Top Keywords (LSI Density)"}
            </h4>

            {keywordDensity.length === 0 ? (
              <div className="text-center py-6 text-xs text-zinc-400 font-sans">
                {language === "ar" ? "اكتب المزيد من الكلمات لاستخراج الكثافة الفعالة" : "Write more content to populate keyword densities."}
              </div>
            ) : (
              <div className="space-y-2">
                {keywordDensity.map((k, idx) => (
                  <div key={idx} className="bg-white px-3 py-1.5 rounded-lg border border-zinc-100 flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-700 bg-zinc-100 px-1.5 py-0.5 rounded font-mono">{k.word}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-zinc-500">
                        {k.count} {language === "ar" ? "مرات" : "times"}
                      </span>
                      <span className="font-bold font-mono text-emerald-600">{k.percentage}%</span>
                    </div>
                  </div>
                ))}
                <div className="text-[10px] text-zinc-400 leading-tight mt-3 text-center">
                  💡 {language === "ar" ? "تنبيه: حافظ على نسبة الكلمة المفتاحية بين 1% إلى 2.5% لتجنب حشو الكلمات (Keyword Stuffing)." : "Tip: Keep keyword density between 1% and 2.5% to rank high without over-optimization penalties."}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
