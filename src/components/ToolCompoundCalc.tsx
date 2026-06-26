import React, { useState, useEffect } from "react";
import { DollarSign, TrendingUp, HelpCircle, ArrowRight, Percent, Award, Info, Users, BarChart } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

interface ToolCompoundCalcProps {
  language: "ar" | "en";
}

export default function ToolCompoundCalc({ language }: ToolCompoundCalcProps) {
  // Mode: 'adsense' revenue estimator or 'finance' investment compound calculator
  const [mode, setMode] = useState<"adsense" | "finance">("adsense");

  // AdSense Inputs
  const [pageViews, setPageViews] = useState(100000); // monthly
  const [ctr, setCtr] = useState(2.5); // percentage
  const [cpc, setCpc] = useState(0.8); // USD

  // Finance Inputs
  const [principal, setPrincipal] = useState(5000);
  const [monthlyContribution, setMonthlyContribution] = useState(200);
  const [rate, setRate] = useState(8); // annual return rate
  const [years, setYears] = useState(10);

  // Calculation outputs
  const [adsenseResult, setAdsenseResult] = useState({
    dailyEarnings: 0,
    monthlyEarnings: 0,
    yearlyEarnings: 0,
  });

  const [financeResult, setFinanceResult] = useState({
    totalValue: 0,
    totalContributions: 0,
    totalInterest: 0,
  });

  const [chartData, setChartData] = useState<any[]>([]);

  // Calculate AdSense earnings
  useEffect(() => {
    if (mode === "adsense") {
      const dailyViews = pageViews / 30;
      const clicksPerDay = dailyViews * (ctr / 100);
      const dailyEarnings = clicksPerDay * cpc;
      const monthlyEarnings = dailyEarnings * 30;
      const yearlyEarnings = dailyEarnings * 365;

      setAdsenseResult({
        dailyEarnings: parseFloat(dailyEarnings.toFixed(2)),
        monthlyEarnings: parseFloat(monthlyEarnings.toFixed(2)),
        yearlyEarnings: parseFloat(yearlyEarnings.toFixed(2)),
      });

      // Generate projection chart data (12 months)
      const data = [];
      for (let i = 1; i <= 12; i++) {
        data.push({
          name: language === "ar" ? `شهر ${i}` : `Month ${i}`,
          Earnings: parseFloat((dailyEarnings * 30 * i).toFixed(0)),
        });
      }
      setChartData(data);
    }
  }, [pageViews, ctr, cpc, mode, language]);

  // Calculate Finance Compound Interest
  useEffect(() => {
    if (mode === "finance") {
      const r = rate / 100 / 12; // monthly rate
      const n = years * 12; // total months
      let total = principal;
      let totalContributed = principal;

      const data = [];
      data.push({
        name: language === "ar" ? "البداية" : "Start",
        Balance: parseFloat(principal.toFixed(0)),
        Contributions: parseFloat(principal.toFixed(0)),
      });

      // Annual projection grouping for chart clarity
      for (let year = 1; year <= years; year++) {
        for (let month = 1; month <= 12; month++) {
          total = total * (1 + r) + monthlyContribution;
          totalContributed += monthlyContribution;
        }
        data.push({
          name: language === "ar" ? `سنة ${year}` : `Yr ${year}`,
          Balance: parseFloat(total.toFixed(0)),
          Contributions: parseFloat(totalContributed.toFixed(0)),
        });
      }

      setFinanceResult({
        totalValue: parseFloat(total.toFixed(2)),
        totalContributions: parseFloat(totalContributed.toFixed(2)),
        totalInterest: parseFloat((total - totalContributed).toFixed(2)),
      });
      setChartData(data);
    }
  }, [principal, monthlyContribution, rate, years, mode, language]);

  return (
    <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden p-6" dir={language === "ar" ? "rtl" : "ltr"}>
      {/* Tool Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-zinc-100 pb-4">
        <div>
          <h3 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            {language === "ar" ? "حاسبة الأرباح المركبة والتقديرات المالية" : "AdSense Revenue & Investment Calculator"}
          </h3>
          <p className="text-xs text-zinc-500 mt-1">
            {language === "ar" 
              ? "حلل توقعات أرباحك في جوجل أدسنس أو خطط لاستثماراتك المالية بفضل الحسابات التراكمية الفورية" 
              : "Forecast your Google AdSense earnings or project your compounding investment growth."}
          </p>
        </div>

        {/* Toggle Mode Selection */}
        <div className="inline-flex rounded-xl bg-zinc-100 p-1 self-start md:self-auto font-sans">
          <button
            onClick={() => setMode("adsense")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              mode === "adsense" ? "bg-white text-emerald-600 shadow-sm" : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            {language === "ar" ? "أرباح جوجل أدسنس" : "Google AdSense Estimator"}
          </button>
          <button
            onClick={() => setMode("finance")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              mode === "finance" ? "bg-white text-emerald-600 shadow-sm" : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            {language === "ar" ? "حاسبة الفائدة المركبة" : "Compound Interest"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sliders Input Panel */}
        <div className="lg:col-span-5 space-y-6">
          {mode === "adsense" ? (
            <>
              {/* Slider 1: Page views */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-700">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-zinc-500" />
                    {language === "ar" ? "عدد زيارات موقعك شهرياً" : "Monthly Page Views"}
                  </span>
                  <span className="font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    {pageViews.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="2000000"
                  step="5000"
                  value={pageViews}
                  onChange={(e) => setPageViews(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                  <span>5,000</span>
                  <span>1,000,000</span>
                  <span>2,000,000</span>
                </div>
              </div>

              {/* Slider 2: Click-Through Rate (CTR) */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-700">
                  <span className="flex items-center gap-1">
                    <Percent className="w-3.5 h-3.5 text-zinc-500" />
                    {language === "ar" ? "نسبة النقر إلى الظهور (CTR)" : "Click-Through Rate (CTR %)"}
                  </span>
                  <span className="font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    {ctr}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="10"
                  step="0.1"
                  value={ctr}
                  onChange={(e) => setCtr(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                  <span>0.1%</span>
                  <span>5%</span>
                  <span>10%</span>
                </div>
              </div>

              {/* Slider 3: Cost-Per-Click (CPC) */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-700">
                  <span className="flex items-center gap-1">
                    <DollarSign className="w-3.5 h-3.5 text-zinc-500" />
                    {language === "ar" ? "سعر النقرة المتوسط (CPC)" : "Average Cost Per Click (CPC)"}
                  </span>
                  <span className="font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    ${cpc}
                  </span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="5"
                  step="0.05"
                  value={cpc}
                  onChange={(e) => setCpc(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                  <span>$0.05</span>
                  <span>$2.50</span>
                  <span>$5.00</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-sky-50 border border-sky-100 space-y-2">
                <h4 className="text-xs font-bold text-sky-950 flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-sky-600" />
                  {language === "ar" ? "مفتاح زيادة سعر النقرة CPC" : "AdSense Yield Optimizer"}
                </h4>
                <p className="text-[11px] text-sky-800 leading-relaxed font-sans">
                  {language === "ar" 
                    ? "الربحية القصوى في جوجل أدسنس تأتي من اختيار مجالات ذات منافسة مرتفعة مثل (التمويل، التأمين، التسويق الإلكتروني، والصحة) حيث تصل النقرة الواحدة لأكثر من 3 دولارات في بعض الدول." 
                    : "High CPCs are driven by choosing high-competitiveness sectors. Real-estate, Finance, Web Hosting, and health niches generate significantly higher revenue than general news."}
                </p>
              </div>
            </>
          ) : (
            <>
              {/* Finance sliders */}
              {/* Slider 1: Principal */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-700">
                  <span>{language === "ar" ? "رأس المال المبدئي" : "Initial Investment (Principal)"}</span>
                  <span className="font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    ${principal.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="50000"
                  step="100"
                  value={principal}
                  onChange={(e) => setPrincipal(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                  <span>$100</span>
                  <span>$25,000</span>
                  <span>$50,000</span>
                </div>
              </div>

              {/* Slider 2: Monthly Deposit */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-700">
                  <span>{language === "ar" ? "الإيداع الشهري المتكرر" : "Monthly Contribution"}</span>
                  <span className="font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    ${monthlyContribution.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="2000"
                  step="10"
                  value={monthlyContribution}
                  onChange={(e) => setMonthlyContribution(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                  <span>$0</span>
                  <span>$1,000</span>
                  <span>$2,000</span>
                </div>
              </div>

              {/* Slider 3: Interest Rate */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-700">
                  <span>{language === "ar" ? "معدل العائد السنوي المتوقع (%)" : "Estimated Annual Yield (%)"}</span>
                  <span className="font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    {rate}%
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="25"
                  step="0.5"
                  value={rate}
                  onChange={(e) => setRate(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                  <span>1%</span>
                  <span>12%</span>
                  <span>25%</span>
                </div>
              </div>

              {/* Slider 4: Years */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-700">
                  <span>{language === "ar" ? "المدة بالسنوات" : "Time Horizon (Years)"}</span>
                  <span className="font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    {years} {language === "ar" ? "سنة" : "Years"}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="40"
                  step="1"
                  value={years}
                  onChange={(e) => setYears(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                  <span>1 Year</span>
                  <span>20 Years</span>
                  <span>40 Years</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Dynamic Display and Interactive Chart Column */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          {/* Dashboard Summary Numbers */}
          {mode === "adsense" ? (
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 text-center">
                <span className="text-[10px] text-zinc-500 font-bold uppercase">{language === "ar" ? "الربح اليومي المقدر" : "Daily Profit"}</span>
                <div className="text-xl md:text-2xl font-bold text-emerald-600 font-mono mt-1">${adsenseResult.dailyEarnings}</div>
              </div>
              <div className="bg-emerald-600 text-white rounded-2xl p-4 text-center shadow-sm">
                <span className="text-[10px] text-white/80 font-bold uppercase">{language === "ar" ? "الربح الشهري المقدر" : "Monthly Profit"}</span>
                <div className="text-xl md:text-2xl font-bold font-mono mt-1">${adsenseResult.monthlyEarnings}</div>
              </div>
              <div className="bg-zinc-900 text-white rounded-2xl p-4 text-center shadow-sm">
                <span className="text-[10px] text-zinc-400 font-bold uppercase">{language === "ar" ? "الربح السنوي المقدر" : "Yearly Profit"}</span>
                <div className="text-xl md:text-2xl font-bold text-emerald-400 font-mono mt-1">${adsenseResult.yearlyEarnings}</div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 text-center">
                <span className="text-[10px] text-zinc-500 font-bold uppercase">{language === "ar" ? "إجمالي الودائع" : "Contributions"}</span>
                <div className="text-lg md:text-xl font-bold text-zinc-800 font-mono mt-1">${financeResult.totalContributions.toLocaleString()}</div>
              </div>
              <div className="bg-amber-50 border border-amber-200/50 rounded-2xl p-4 text-center">
                <span className="text-[10px] text-amber-900 font-bold uppercase">{language === "ar" ? "العائد التراكمي" : "Total Interest"}</span>
                <div className="text-lg md:text-xl font-bold text-amber-700 font-mono mt-1">${financeResult.totalInterest.toLocaleString()}</div>
              </div>
              <div className="bg-zinc-900 text-white rounded-2xl p-4 text-center shadow-sm">
                <span className="text-[10px] text-zinc-400 font-bold uppercase">{language === "ar" ? "القيمة الكلية" : "Future Value"}</span>
                <div className="text-lg md:text-xl font-bold text-emerald-400 font-mono mt-1">${financeResult.totalValue.toLocaleString()}</div>
              </div>
            </div>
          )}

          {/* Interactive Area Chart */}
          <div className="bg-zinc-50/50 border border-zinc-100 rounded-2xl p-4 h-[250px] relative">
            <div className="absolute top-3 left-4 text-[10px] font-bold text-zinc-400 uppercase tracking-wide flex items-center gap-1">
              <BarChart className="w-3.5 h-3.5" />
              {mode === "adsense" ? (language === "ar" ? "توقعات تراكم الأرباح السنوية" : "12-Month Accumulation Graph") : (language === "ar" ? "رسم بياني للنمو الاستثماري" : "Investment Growth Vector")}
            </div>
            <div className="w-full h-full pt-6">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" tick={{ fontSize: 9 }} stroke="#9ca3af" />
                  <YAxis tick={{ fontSize: 9 }} stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "12px", color: "#fff", fontSize: "11px" }}
                    labelStyle={{ fontWeight: "bold", color: "#10b981" }}
                  />
                  {mode === "adsense" ? (
                    <Area type="monotone" dataKey="Earnings" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorEarnings)" />
                  ) : (
                    <>
                      <Area type="monotone" dataKey="Balance" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorBalance)" />
                      <Area type="monotone" dataKey="Contributions" stroke="#10b981" strokeWidth={1.5} fillOpacity={0} />
                    </>
                  )}
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
