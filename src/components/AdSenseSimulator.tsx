import React from "react";
import { Info, Copy, Check, Sparkles, X } from "lucide-react";

interface AdSenseSimulatorProps {
  slotType: "leaderboard" | "rectangle" | "sidebar" | "sticky-footer";
  showPlacementGuide: boolean;
}

export default function AdSenseSimulator({ slotType, showPlacementGuide }: AdSenseSimulatorProps) {
  const [copied, setCopied] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(false);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const getSlotDetails = () => {
    switch (slotType) {
      case "leaderboard":
        return {
          title: "Leaderboard Banner (728x90 / 970x90)",
          placement: "Top of Page (Above Content Fold)",
          cpcRange: "$0.45 - $1.80",
          ctrRate: "1.2% - 2.8%",
          descriptionAr: "يوضع هذا الإعلان في الجزء العلوي من الصفحة لجذب انتباه الزوار فور دخولهم. يعتبر من أفضل الأماكن ربحية لزيادة نسبة النقر المتبادل (CTR).",
          descriptionEn: "Placed at the very top of the page. This is the highest visibility slot, perfect for maximizing both impressions and initial clicks.",
          dimensions: "w-full min-h-[90px] max-w-[970px]",
          exampleCode: `<ins class="adsbygoogle"
     style="display:block"
     data-ad-client="ca-pub-YOUR_PUBLISHER_ID"
     data-ad-slot="1234567890"
     data-ad-format="auto"
     data-full-width-responsive="true"></ins>
<script>
     (adsbygoogle = window.adsbygoogle || []).push({});
</script>`
        };
      case "rectangle":
        return {
          title: "Medium/Large Rectangle (336x280 / 300x250)",
          placement: "In-Content / Next to Tool Inputs",
          cpcRange: "$0.60 - $2.40",
          ctrRate: "2.1% - 4.5%",
          descriptionAr: "يوضع هذا الإعلان بجانب أزرار التحكم أو نتائج الحسابات. يتفاعل مع زوار الأدوات ويوفر أعلى معدلات نقر وسعر نقرة مرتفع.",
          descriptionEn: "Highly interactive area located near action buttons or utility calculation results. Users look here often, leading to premium CTR.",
          dimensions: "w-full md:w-[336px] min-h-[280px]",
          exampleCode: `<ins class="adsbygoogle"
     style="display:inline-block;width:336px;height:280px"
     data-ad-client="ca-pub-YOUR_PUBLISHER_ID"
     data-ad-slot="0987654321"></ins>
<script>
     (adsbygoogle = window.adsbygoogle || []).push({});
</script>`
        };
      case "sidebar":
        return {
          title: "Half-Page Banner (300x600)",
          placement: "Sticky Sidebar Layout",
          cpcRange: "$0.50 - $1.90",
          ctrRate: "1.5% - 3.2%",
          descriptionAr: "إعلان طويل وعريض يثبت في الشريط الجانبي أثناء نزول المستخدم لأسفل الصفحة. ممتاز للمشاهدات الطويلة ومعدل ظهور ممتاز.",
          descriptionEn: "Large skyscraper banner placed in the sidebar. Remains visible for longer durations as users scroll down, generating high CPM value.",
          dimensions: "w-[300px] min-h-[600px] hidden lg:flex",
          exampleCode: `<ins class="adsbygoogle"
     style="display:inline-block;width:300px;height:600px"
     data-ad-client="ca-pub-YOUR_PUBLISHER_ID"
     data-ad-slot="1122334455"></ins>
<script>
     (adsbygoogle = window.adsbygoogle || []).push({});
</script>`
        };
      case "sticky-footer":
        return {
          title: "Anchor Mobile Banner (320x50 / 468x60)",
          placement: "Sticky Bottom / Responsive Anchor",
          cpcRange: "$0.30 - $1.20",
          ctrRate: "1.8% - 3.5%",
          descriptionAr: "إعلان ذكي يظهر مثبت في أسفل الشاشة للهواتف المحمولة. يحافظ على رؤية دائمة دون إزعاج ويوفر نقرات منتظمة.",
          descriptionEn: "Fixed at the bottom of mobile screens. Provides consistent viewability rates without hurting utility user experience.",
          dimensions: "w-full max-w-[468px] min-h-[50px]",
          exampleCode: `<ins class="adsbygoogle"
     style="display:block"
     data-ad-client="ca-pub-YOUR_PUBLISHER_ID"
     data-ad-slot="9988776655"
     data-ad-format="horizontal"
     data-full-width-responsive="false"></ins>
<script>
     (adsbygoogle = window.adsbygoogle || []).push({});
</script>`
        };
    }
  };

  const details = getSlotDetails();

  const copyCode = () => {
    navigator.clipboard.writeText(details.exampleCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Sticky footer special presentation to prevent covering the page
  if (slotType === "sticky-footer") {
    if (dismissed) return null;

    if (showPlacementGuide) {
      return (
        <>
          {/* Compact Sticky Footer Banner */}
          <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 border-t border-emerald-500 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] px-4 py-2.5 backdrop-blur-md flex items-center justify-between gap-3 select-none animate-slide-up transition-all">
            {/* Close Button on left */}
            <button
              onClick={() => setDismissed(true)}
              className="p-1.5 hover:bg-zinc-100 rounded-lg text-zinc-400 hover:text-rose-600 transition-colors cursor-pointer flex items-center justify-center shrink-0"
              title="إغلاق / Close"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Clickable Info area */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex-grow flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-3 text-center sm:text-left hover:opacity-80 transition cursor-pointer"
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded font-mono">
                  STICKY FOOTER
                </span>
                <span className="text-xs font-bold text-zinc-900 sm:inline hidden">
                  موضع إعلاني ذكي للهواتف (320x50)
                </span>
                <span className="text-xs font-bold text-zinc-900 sm:hidden inline">
                  إعلان ذكي مثبت (320x50)
                </span>
              </div>
              <span className="text-[10px] text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded-full font-medium">
                🎯 اضغط لعرض كود أدسنس والتفاصيل
              </span>
            </button>

            {/* View/Code Trigger */}
            <div className="shrink-0">
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold px-2.5 py-1.5 rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                أكواد الموضع
              </button>
            </div>
          </div>

          {/* Detailed Guide Modal */}
          {isModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-all overflow-y-auto">
              <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-zinc-100 flex flex-col max-h-[90vh]">
                {/* Modal Header */}
                <div className="bg-emerald-50 border-b border-emerald-100 p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-emerald-600" />
                    <h3 className="text-sm font-bold text-emerald-950">
                      {details.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="p-1.5 hover:bg-emerald-100/60 rounded-lg text-emerald-800 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-5 overflow-y-auto space-y-4 text-xs md:text-sm" dir="rtl">
                  <div>
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-1">
                      الموضع الموصى به (Placement)
                    </span>
                    <p className="text-zinc-800 font-semibold">{details.placement}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="bg-emerald-50 border border-emerald-100 p-2 rounded-xl">
                      <span className="text-[11px] text-emerald-800 font-medium block">متوسط سعر النقرة CPC</span>
                      <strong className="text-sm text-emerald-700 font-mono">{details.cpcRange}</strong>
                    </div>
                    <div className="bg-amber-50 border border-amber-100 p-2 rounded-xl">
                      <span className="text-[11px] text-amber-800 font-medium block">نسبة النقر CTR المتوقعة</span>
                      <strong className="text-sm text-amber-700 font-mono">{details.ctrRate}</strong>
                    </div>
                  </div>

                  <div className="space-y-3 bg-zinc-50 p-3.5 rounded-xl border border-zinc-100 text-xs text-zinc-700 leading-relaxed">
                    <div>
                      <span className="font-bold text-emerald-900 block mb-1">💡 ميزة هذا الموضع لـ SEO:</span>
                      <p>{details.descriptionAr}</p>
                    </div>
                    <div className="border-t border-zinc-200/60 pt-2" dir="ltr">
                      <span className="font-bold text-emerald-900 block mb-1">💡 AdSense Impact:</span>
                      <p>{details.descriptionEn}</p>
                    </div>
                  </div>

                  {/* AdSense HTML Code block */}
                  <div className="bg-zinc-900 rounded-xl p-3 text-left relative group" dir="ltr">
                    <div className="flex justify-between items-center mb-1.5 border-b border-zinc-800 pb-1">
                      <span className="text-[10px] text-zinc-500 font-mono">HTML AD CODE</span>
                      <button
                        onClick={copyCode}
                        className="text-zinc-400 hover:text-white transition p-1.5 rounded hover:bg-zinc-800 flex items-center gap-1 text-[11px]"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Code</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="text-[10px] text-emerald-400 font-mono overflow-x-auto whitespace-pre p-1">
                      {details.exampleCode}
                    </pre>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="bg-zinc-50 px-5 py-3.5 border-t border-zinc-100 flex justify-end">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    إغلاق النافذة / Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      );
    } else {
      // showPlacementGuide === false (non-intrusive clean design)
      return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-zinc-100/95 border-t border-zinc-200/60 shadow-[0_-2px_12px_rgba(0,0,0,0.04)] px-4 py-1.5 flex items-center justify-between gap-3 backdrop-blur-xs select-none">
          <button
            onClick={() => setDismissed(true)}
            className="p-1 hover:bg-zinc-200 rounded-lg text-zinc-400 hover:text-zinc-600 transition-colors cursor-pointer shrink-0"
            title="إغلاق / Close"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex-grow flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            <span className="text-[10px] font-bold text-zinc-400 tracking-wider uppercase font-mono">
              Sponsored Anchor Ad Slot (320x50 / 468x60)
            </span>
          </div>
          <span className="text-[9px] text-zinc-400 border border-zinc-300 px-1 rounded uppercase shrink-0 font-bold">
            Ad
          </span>
        </div>
      );
    }
  }

  // Fallback for standard inline slots (leaderboard, rectangle, sidebar)
  if (!showPlacementGuide) {
    return (
      <div className={`mx-auto my-6 flex items-center justify-center border border-dashed border-zinc-200 bg-zinc-50/50 rounded-xl p-4 text-center transition-all ${details.dimensions}`}>
        <div className="flex flex-col items-center space-y-1">
          <div className="flex items-center space-x-1.5 text-zinc-400">
            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
            <span className="text-xs font-medium tracking-wider uppercase font-mono">Sponsored Ad Area</span>
          </div>
          <p className="text-xs text-zinc-400 max-w-md">
            هنا تظهر إعلانات جوجل أدسنس تلقائياً لتبدأ بجني الأرباح بمجرد تفعيل حسابك.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`mx-auto my-4 relative overflow-hidden border-2 border-emerald-500/80 bg-emerald-50/90 rounded-2xl p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:border-emerald-500 ${details.dimensions}`}>
      <div className="absolute top-3 right-3 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full font-sans tracking-wide">
        مكان إعلاني مثالي لـ AdSense
      </div>
      <div className="absolute top-3 left-3 bg-zinc-800 text-white text-[10px] font-mono px-2 py-0.5 rounded">
        {slotType.toUpperCase()}
      </div>

      <div className="mt-4 flex flex-col space-y-4">
        <div>
          <h4 className="text-sm font-bold text-emerald-950 flex items-center gap-1">
            <Info className="w-4 h-4 text-emerald-600" />
            {details.title}
          </h4>
          <p className="text-xs text-emerald-800 mt-1 font-medium">
            <span className="font-bold text-zinc-700">الموضع الموصى به:</span> {details.placement}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-zinc-700 bg-white/75 p-3 rounded-xl border border-emerald-100">
          <div className="border-b md:border-b-0 md:border-l border-emerald-100 pb-2 md:pb-0 md:pl-3" dir="rtl">
            <span className="font-bold text-emerald-900 block mb-1">💡 ميزة هذا الموضع لـ SEO:</span>
            {details.descriptionAr}
          </div>
          <div>
            <span className="font-bold text-emerald-900 block mb-1">💡 AdSense Impact:</span>
            {details.descriptionEn}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <div className="bg-emerald-100/80 text-emerald-900 px-2.5 py-1 rounded-lg border border-emerald-200">
            <span className="font-sans font-semibold">متوسط سعر النقرة CPC:</span> <strong className="text-emerald-700">{details.cpcRange}</strong>
          </div>
          <div className="bg-amber-100/80 text-amber-900 px-2.5 py-1 rounded-lg border border-amber-200">
            <span className="font-sans font-semibold">نسبة النقر CTR:</span> <strong className="text-amber-700">{details.ctrRate}</strong>
          </div>
          <div className="bg-sky-100/80 text-sky-900 px-2.5 py-1 rounded-lg border border-sky-200">
            <span className="font-sans font-semibold">نوع الإعلان:</span> <strong>متجاوب (Responsive)</strong>
          </div>
        </div>

        <div className="bg-zinc-900 rounded-xl p-3 text-left relative group">
          <div className="flex justify-between items-center mb-1.5 border-b border-zinc-800 pb-1">
            <span className="text-[10px] text-zinc-500 font-mono">HTML AD CODE (Replace on your server)</span>
            <button
              onClick={copyCode}
              className="text-zinc-400 hover:text-white transition p-1 rounded hover:bg-zinc-800 flex items-center gap-1 text-[11px]"
              title="Copy code snippet"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <pre className="text-[10px] text-emerald-400 font-mono overflow-x-auto whitespace-pre">
            {details.exampleCode}
          </pre>
        </div>
      </div>
    </div>
  );
}

