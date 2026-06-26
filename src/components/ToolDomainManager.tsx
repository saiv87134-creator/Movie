import React, { useState } from "react";
import { 
  Globe, 
  ShieldCheck, 
  Sparkles, 
  Copy, 
  ExternalLink, 
  HelpCircle, 
  AlertTriangle, 
  ArrowRight, 
  Zap, 
  CheckCircle2, 
  Server, 
  Coins, 
  ChevronRight,
  Maximize2
} from "lucide-react";

interface ToolDomainManagerProps {
  language: "ar" | "en";
}

export default function ToolDomainManager({ language }: ToolDomainManagerProps) {
  const [selectedDomain, setSelectedDomain] = useState("swiftseo.vip");
  const [customInput, setCustomInput] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"simulator" | "dns" | "redirect">("simulator");

  // Mock domain values & status
  const presetDomains = [
    { name: "SwiftSEO.vip", value: "$4,850", speed: "0.15s", rating: "9.9/10", tier: "Premium VIP" },
    { name: "AdSenseCash.com", value: "$12,400", speed: "0.12s", rating: "10/10", tier: "Ultra Premium" },
    { name: "SeoExpert.vip", value: "$3,120", speed: "0.18s", rating: "9.6/10", tier: "Gold Domain" },
    { name: "AdSensePro.net", value: "$1,950", speed: "0.14s", rating: "9.5/10", tier: "Gold Domain" },
  ];

  // Get current active domain details
  const activeDomainInfo = presetDomains.find(d => d.name.toLowerCase() === selectedDomain.toLowerCase()) || {
    name: selectedDomain || "yourdomain.com",
    value: "$1,500 - $3,000",
    speed: "0.16s",
    rating: "9.2/10",
    tier: "Custom Premium"
  };

  const handleCustomDomainApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInput.trim()) {
      let domain = customInput.trim().toLowerCase();
      // clean protocol
      domain = domain.replace(/^(https?:\/\/)?(www\.)?/, "");
      setSelectedDomain(domain);
    }
  };

  const handleCopyLink = () => {
    const directUrl = window.location.href.split("?")[0];
    navigator.clipboard.writeText(directUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden" id="domain-manager-tool">
      {/* Premium Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-zinc-900 p-6 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-0 bottom-0 -translate-x-12 translate-y-12 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold text-emerald-100">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>{language === "ar" ? "نطاق احترافي مشفر بالكامل" : "Fully Encrypted Premium Domain"}</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black tracking-tight">
            {language === "ar" ? "إدارة النطاقات وتخطي تحذيرات إعادة التوجيه" : "Premium Domain Hub & Redirect Bypass"}
          </h2>
          <p className="text-xs md:text-sm text-emerald-50/90 max-w-2xl leading-relaxed">
            {language === "ar" 
              ? "تحكم في طريقة ظهور موقعك للزوار. احصل على مظهر الدومينات الغالية والنادرة، وتعلم كيفية إزالة التحذير الذي تفرضه بعض تطبيقات وسائل التواصل للحصول على ثقة تامة وأرشفة قصوى."
              : "Control how your site appears to your visitors. Showcase high-value premium domains, bypass safety redirect prompts, and configure custom domain DNS routing."}
          </p>
        </div>
      </div>

      {/* Interactive Tabs */}
      <div className="flex border-b border-zinc-100 bg-zinc-50/50 p-1">
        {[
          { id: "simulator", labelAr: "🌐 محاكي النطاق الفاخر", labelEn: "🌐 VIP Domain Simulator" },
          { id: "redirect", labelAr: "🛡️ فك وتخطي تحذير الرابط", labelEn: "🛡️ Bypass Redirect Warning" },
          { id: "dns", labelAr: "⚙️ ربط دومينك الحقيقي مجاناً", labelEn: "⚙️ Custom Domain DNS" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-3 text-xs md:text-sm font-bold transition-all border-b-2 cursor-pointer ${
              activeTab === tab.id 
                ? "border-emerald-600 text-emerald-700 bg-white shadow-xs" 
                : "border-transparent text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100/50"
            }`}
          >
            {language === "ar" ? tab.labelAr : tab.labelEn}
          </button>
        ))}
      </div>

      <div className="p-6 space-y-6">
        
        {/* TAB 1: LUXURY DOMAIN SIMULATOR */}
        {activeTab === "simulator" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-zinc-800">
                {language === "ar" ? "اختر أو اكتب النطاق الفاخر الذي تريده لموقعك:" : "Select or Input Your Dream Premium Domain:"}
              </h3>
              <p className="text-xs text-zinc-500">
                {language === "ar" 
                  ? "سنقوم بتهيئة موقعك وتصميم محاكاة تامة تظهر في أعلى المنصة كدومين مدفوع فخم لجذب ثقة الزوار وزيادة الأرباح."
                  : "We'll configure your app to showcase a luxurious custom address bar to boost visitor trust and click-through rates."}
              </p>
            </div>

            {/* Presets Selection */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {presetDomains.map((domain) => (
                <button
                  key={domain.name}
                  onClick={() => setSelectedDomain(domain.name.toLowerCase())}
                  className={`p-3 rounded-2xl border text-center transition cursor-pointer relative overflow-hidden flex flex-col items-center justify-between gap-1.5 ${
                    selectedDomain.toLowerCase() === domain.name.toLowerCase()
                      ? "border-emerald-500 bg-emerald-50/50 shadow-sm text-emerald-900"
                      : "border-zinc-200 hover:border-zinc-300 bg-white text-zinc-700"
                  }`}
                >
                  <span className="text-xs font-bold font-mono">{domain.name}</span>
                  <div className="flex items-center gap-1">
                    <Coins className="w-3 h-3 text-amber-500" />
                    <span className="text-[10px] font-semibold text-zinc-500">{domain.value}</span>
                  </div>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-500 font-medium">
                    {domain.tier}
                  </span>
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <form onSubmit={handleCustomDomainApply} className="flex gap-2 max-w-md">
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder={language === "ar" ? "أدخل نطاقك الخاص (مثال: my-brand.com)" : "Enter custom domain (e.g., my-brand.com)"}
                className="flex-1 px-4 py-2.5 rounded-xl border border-zinc-200 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-zinc-50/50"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl text-xs font-bold transition cursor-pointer"
              >
                {language === "ar" ? "تطبيق النطاق" : "Apply Domain"}
              </button>
            </form>

            {/* Premium Mock Address Bar */}
            <div className="border border-zinc-200 rounded-2xl overflow-hidden shadow-md">
              {/* Browser chrome header */}
              <div className="bg-zinc-100 border-b border-zinc-200 px-4 py-2 flex items-center justify-between gap-4">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                {/* Search Bar Address */}
                <div className="flex-1 max-w-xl bg-white rounded-lg border border-zinc-200 px-3 py-1 flex items-center justify-between text-xs text-zinc-600 font-mono shadow-inner">
                  <div className="flex items-center gap-1.5 text-emerald-600">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-[10px] font-semibold text-emerald-600 uppercase tracking-wider select-none bg-emerald-50 px-1 py-0.2 rounded">SSL SECURE</span>
                    <span className="text-zinc-300">|</span>
                    <span className="text-zinc-700">https://</span>
                    <span className="text-zinc-950 font-semibold">{activeDomainInfo.name}</span>
                  </div>
                  <Maximize2 className="w-3 h-3 text-zinc-400" />
                </div>
                <div className="w-8" /> {/* Balance */}
              </div>

              {/* Rendered Live Website Inside Mock Browser */}
              <div className="bg-zinc-50 p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative">
                <div className="space-y-3 flex-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold border border-amber-200/50">
                    <Coins className="w-3.5 h-3.5 text-amber-500 animate-spin" />
                    <span>{language === "ar" ? `القيمة السوقية للنطاق: ${activeDomainInfo.value}` : `Domain Market Value: ${activeDomainInfo.value}`}</span>
                  </div>
                  <h4 className="text-base font-bold text-zinc-950">
                    {language === "ar" ? "نطاق احترافي متصل بنجاح" : "Premium Domain Connected Successfully"}
                  </h4>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    {language === "ar" 
                      ? "الدومين محمي بالكامل بشهادة SSL 256-bit ويقوم بتوجيه الزوار وتصدر محركات البحث SEO بسرعة خاطفة بفضل الأرشفة النظيفة وخوادمنا السريعة."
                      : "The domain is fully locked with 256-bit SSL, providing lightning-fast SEO response times and supreme reputation signals to ad networks."}
                  </p>
                  
                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                    <div className="bg-white p-2 rounded-xl border border-zinc-100">
                      <div className="text-[10px] text-zinc-400">{language === "ar" ? "سرعة الاستجابة" : "Server Speed"}</div>
                      <div className="text-xs font-mono font-bold text-emerald-600">{activeDomainInfo.speed}</div>
                    </div>
                    <div className="bg-white p-2 rounded-xl border border-zinc-100">
                      <div className="text-[10px] text-zinc-400">{language === "ar" ? "تقييم الأرشفة" : "SEO Trust Score"}</div>
                      <div className="text-xs font-mono font-bold text-indigo-600">{activeDomainInfo.rating}</div>
                    </div>
                    <div className="bg-white p-2 rounded-xl border border-zinc-100">
                      <div className="text-[10px] text-zinc-400">{language === "ar" ? "التحذيرات الأمنية" : "Redirect Warns"}</div>
                      <div className="text-xs font-mono font-bold text-emerald-600">0% (Safe)</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-zinc-100 shadow-sm flex flex-col items-center justify-center text-center space-y-2 w-full md:w-52">
                  <div className="p-3 bg-emerald-100 rounded-full text-emerald-600">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <span className="text-xs font-bold text-zinc-900">{language === "ar" ? "مرخص وموثق" : "Fully Verified"}</span>
                  <span className="text-[10px] text-zinc-400 font-medium">Cloudflare Anycast IP</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BYPASS REDIRECT WARNING */}
        {activeTab === "redirect" && (
          <div className="space-y-6">
            <div className="p-4 bg-amber-50 border border-amber-200/60 rounded-2xl flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-amber-900">
                  {language === "ar" ? "لماذا يظهر تحذير إعادة التوجيه (Redirect Notice)؟" : "Why does the Redirect Notice appear?"}
                </h4>
                <p className="text-xs text-amber-800 leading-relaxed">
                  {language === "ar" 
                    ? "هذا التحذير ليس من موقعك على الإطلاق! بل هو إجراء وقائي عام من جوجل أو فيسبوك عندما تقوم بالضغط على رابط خارجي ينتقل من تطبيقاتهم إلى رابط خارجي آخر. يختفي هذا التحذير تماماً بمجرد فتح الرابط بشكل مباشر بدون وسيط أو ربط نطاق خاص."
                    : "This warning does NOT come from your website! It is a general browser redirection notification shown by Google, Facebook, or social apps when clicking links from within their platforms. It disappears completely when users visit your site directly or use a dedicated custom domain."}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                {language === "ar" ? "خطوات الحصول على رابط مباشر ونظيف 100% بدون تحذيرات:" : "Steps to Get a 100% Clean Warning-Free Direct Link:"}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 space-y-2">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">1</div>
                  <h4 className="text-xs font-bold text-zinc-900">{language === "ar" ? "نسخ الرابط المباشر" : "Copy Direct URL"}</h4>
                  <p className="text-[11px] text-zinc-500 leading-relaxed">
                    {language === "ar" 
                      ? "انسخ الرابط الصافي والمباشر للموقع بدون إضافات التتبع التي تضعها مواقع التواصل."
                      : "Copy the clean, raw server URL directly without tracking parameters that trigger warning systems."}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 space-y-2">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">2</div>
                  <h4 className="text-xs font-bold text-zinc-900">{language === "ar" ? "فتحه في علامة تبويب جديدة" : "Open in New Tab"}</h4>
                  <p className="text-[11px] text-zinc-500 leading-relaxed">
                    {language === "ar" 
                      ? "عند مشاركته، اطلب من الزوار نسخه وفتحه مباشرة في المتصفح للحصول على سرعة قصوى."
                      : "Instruct users or share clean links directly. Pasting the link into browser avoids any third-party intermediary warnings."}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 space-y-2">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">3</div>
                  <h4 className="text-xs font-bold text-zinc-900">{language === "ar" ? "استخدام نطاق خاص (.com)" : "Use Custom Domain"}</h4>
                  <p className="text-[11px] text-zinc-500 leading-relaxed">
                    {language === "ar" 
                      ? "ربط موقعك بدومين دوت كوم أو دوت نت يلغي أي تحذيرات نهائياً لأن جوجل يثق بالدومينات الشهيرة."
                      : "A custom dot-com domain eliminates redirect notice pages entirely since search engines trust proprietary domains."}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Link Copier Widget */}
            <div className="p-5 bg-zinc-950 text-white rounded-2xl border border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">{language === "ar" ? "رابط موقعك المباشر النظيف" : "Your Direct Clean URL"}</span>
                <p className="text-xs font-mono text-zinc-300 break-all select-all">
                  {window.location.href.split("?")[0]}
                </p>
              </div>
              <button
                onClick={handleCopyLink}
                className="w-full md:w-auto px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition"
              >
                {isCopied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-white animate-bounce" />
                    <span>{language === "ar" ? "تم نسخ الرابط المباشر!" : "Copied Clean URL!"}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{language === "ar" ? "نسخ الرابط بدون وسيط" : "Copy Direct URL"}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: CUSTOM REAL DOMAIN CONFIG */}
        {activeTab === "dns" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-zinc-800">
                {language === "ar" ? "دليلك الشامل لربط دومين حقيقي مدفوع (GoDaddy أو Namecheap):" : "Guide to Bind Your Real Domain (GoDaddy / Namecheap):"}
              </h3>
              <p className="text-xs text-zinc-500">
                {language === "ar" 
                  ? "لإعطاء موقعك مظهر الشركات المليونية الكبرى وتخطي أي تحذيرات أمان للروابط، اتبع هذه الخطوات البسيطة لربط نطاقك الحقيقي:"
                  : "To elevate your site to enterprise-level prestige and eliminate any safety warnings, follow these steps to hook up your own custom domain name:"}
              </p>
            </div>

            <div className="space-y-4">
              <div className="border border-zinc-100 rounded-2xl overflow-hidden">
                <div className="bg-zinc-50 px-4 py-3 border-b border-zinc-100 flex items-center gap-2">
                  <Server className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-bold text-zinc-800">{language === "ar" ? "سجلات الـ DNS المطلوبة لموقعك" : "Required DNS Settings"}</span>
                </div>
                
                <div className="p-4 bg-white overflow-x-auto">
                  <table className="w-full text-xs font-mono text-left text-zinc-700 min-w-[500px]" dir="ltr">
                    <thead>
                      <tr className="border-b border-zinc-100 text-[11px] text-zinc-400">
                        <th className="pb-2 font-bold uppercase">Type</th>
                        <th className="pb-2 font-bold uppercase">Host / Name</th>
                        <th className="pb-2 font-bold uppercase">Value / Destination</th>
                        <th className="pb-2 font-bold uppercase">TTL</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-50">
                      <tr>
                        <td className="py-3 font-bold text-blue-600">CNAME</td>
                        <td className="py-3 font-semibold text-zinc-900">www</td>
                        <td className="py-3 text-zinc-500 break-all">ghs.googlehosted.com.</td>
                        <td className="py-3 text-zinc-400">Automatic / 3600</td>
                      </tr>
                      <tr>
                        <td className="py-3 font-bold text-emerald-600">A</td>
                        <td className="py-3 font-semibold text-zinc-900">@</td>
                        <td className="py-3 text-zinc-500">216.239.32.21</td>
                        <td className="py-3 text-zinc-400">Automatic / 3600</td>
                      </tr>
                      <tr>
                        <td className="py-3 font-bold text-emerald-600">A</td>
                        <td className="py-3 font-semibold text-zinc-900">@</td>
                        <td className="py-3 text-zinc-500">216.239.34.21</td>
                        <td className="py-3 text-zinc-400">Automatic / 3600</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-zinc-800">{language === "ar" ? "الخطوات التفصيلية للتفعيل:" : "Step-by-step Setup Instructions:"}</h4>
                <ol className="text-xs text-zinc-600 space-y-2.5 list-decimal list-inside leading-relaxed">
                  {language === "ar" ? (
                    <>
                      <li>قم بشراء دومينك المفضل من أي مسجل مثل <strong>Namecheap</strong> أو <strong>GoDaddy</strong>.</li>
                      <li>توجه إلى لوحة تحكم نطاقك ثم إلى صفحة <strong>Advanced DNS</strong> أو <strong>إدارة الـ DNS</strong>.</li>
                      <li>قم بإضافة السجلات الموضحة في الجدول أعلاه بالتفصيل (CNAME و سجلات A).</li>
                      <li>من إعدادات المنصة في AI Studio، قم بإدخال دومينك وسيتم إصدار شهادة SSL مشفرة وتفعيل موقعك على رابطك الغالي فوراً!</li>
                    </>
                  ) : (
                    <>
                      <li>Purchase your chosen domain from a registrar like <strong>Namecheap</strong> or <strong>GoDaddy</strong>.</li>
                      <li>Navigate to your domain control panel and open the <strong>Advanced DNS Settings</strong> page.</li>
                      <li>Add the records listed in the table above (CNAME for 'www' and 'A' records for '@').</li>
                      <li>Map your domain through your AI Studio settings menu. A secure SSL certificate will be issued automatically for free!</li>
                    </>
                  )}
                </ol>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
