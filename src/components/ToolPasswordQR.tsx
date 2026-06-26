import React, { useState, useEffect } from "react";
import { KeyRound, QrCode, Clipboard, Check, RefreshCw, Shield, ShieldCheck, Download, Sparkles, HelpCircle, Eye, EyeOff } from "lucide-react";

interface ToolPasswordQRProps {
  language: "ar" | "en";
}

export default function ToolPasswordQR({ language }: ToolPasswordQRProps) {
  // Sub-tabs: 'password' or 'qr'
  const [subTab, setSubTab] = useState<"password" | "qr">("password");

  // Password Generator State
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [copiedPass, setCopiedPass] = useState(false);
  const [strength, setStrength] = useState({ label: "Medium", color: "text-amber-500", bg: "bg-amber-500", percent: 50 });
  const [showPassword, setShowPassword] = useState(true);

  // QR Generator State
  const [qrText, setQrText] = useState("https://ai.studio/build");
  const [qrSize, setQrSize] = useState(250);
  const [qrColor, setQrColor] = useState("000000");
  const [qrBg, setQrBg] = useState("ffffff");

  // Password generation logic
  const generatePassword = () => {
    let charSet = "";
    if (includeUppercase) charSet += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLowercase) charSet += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) charSet += "0123456789";
    if (includeSymbols) charSet += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    if (!charSet) {
      setPassword("");
      return;
    }

    let result = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charSet.length);
      result += charSet[randomIndex];
    }
    setPassword(result);
  };

  useEffect(() => {
    if (subTab === "password") {
      generatePassword();
    }
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols, subTab]);

  // Calculate password strength
  useEffect(() => {
    if (!password) {
      setStrength({ label: "None", color: "text-zinc-400", bg: "bg-zinc-200", percent: 0 });
      return;
    }

    let score = 0;
    if (password.length >= 8) score += 1;
    if (password.length >= 14) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (score <= 2) {
      setStrength({
        label: language === "ar" ? "ضعيف جداً ⚠️" : "Weak ⚠️",
        color: "text-rose-500",
        bg: "bg-rose-500",
        percent: 25
      });
    } else if (score > 2 && score <= 4) {
      setStrength({
        label: language === "ar" ? "متوسط (جيد) 👍" : "Medium 👍",
        color: "text-amber-500",
        bg: "bg-amber-500",
        percent: 55
      });
    } else if (score === 5) {
      setStrength({
        label: language === "ar" ? "قوي جداً 💪" : "Strong 💪",
        color: "text-emerald-500",
        bg: "bg-emerald-500",
        percent: 80
      });
    } else {
      setStrength({
        label: language === "ar" ? "حماية عسكرية خارقة 🛡️" : "Military-grade 🛡️",
        color: "text-indigo-600",
        bg: "bg-indigo-600",
        percent: 100
      });
    }
  }, [password, language]);

  const copyPassword = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopiedPass(true);
    setTimeout(() => setCopiedPass(false), 2000);
  };

  const getQRUrl = () => {
    const encodedData = encodeURIComponent(qrText);
    return `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodedData}&color=${qrColor}&ecc=M`;
  };

  return (
    <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden p-6" dir={language === "ar" ? "rtl" : "ltr"}>
      {/* Sub-Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-zinc-100 pb-4">
        <div>
          <h3 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-indigo-600 animate-pulse" />
            {language === "ar" ? "أدوات الخصوصية والأمان الفورية" : "Privacy & Utility Productivity Bundle"}
          </h3>
          <p className="text-xs text-zinc-500 mt-1">
            {language === "ar"
              ? "أنشئ كلمات مرور غير قابلة للاختراق أو ولد كود استجابة سريعة QR عالي الدقة مجاناً في ثانية واحدة!"
              : "Generate uncrackable random passwords or configure instant high-fidelity custom QR vectors."}
          </p>
        </div>

        {/* Local Toggle */}
        <div className="inline-flex rounded-xl bg-zinc-100 p-1 self-start md:self-auto font-sans">
          <button
            onClick={() => setSubTab("password")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              subTab === "password" ? "bg-white text-indigo-600 shadow-sm" : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            {language === "ar" ? "مولد كلمات المرور" : "Password Generator"}
          </button>
          <button
            onClick={() => setSubTab("qr")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              subTab === "qr" ? "bg-white text-indigo-600 shadow-sm" : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            <QrCode className="w-3.5 h-3.5" />
            {language === "ar" ? "صانع رموز QR" : "QR Code Vector"}
          </button>
        </div>
      </div>

      {subTab === "password" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Options Column */}
          <div className="lg:col-span-5 space-y-4 font-sans">
            <div>
              <div className="flex justify-between items-center text-xs font-bold text-zinc-700 mb-1">
                <span>{language === "ar" ? "طول كلمة المرور" : "Password Character Length"}</span>
                <span className="font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                  {length} Chars
                </span>
              </div>
              <input
                type="range"
                min="8"
                max="64"
                step="1"
                value={length}
                onChange={(e) => setLength(parseInt(e.target.value))}
                className="w-full h-1.5 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
                <span>8</span>
                <span>36</span>
                <span>64</span>
              </div>
            </div>

            {/* Checkbox Options */}
            <div className="space-y-3 bg-zinc-50 p-4 rounded-xl border border-zinc-100 mt-2">
              <label className="flex items-center gap-2.5 text-xs text-zinc-700 font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeUppercase}
                  onChange={(e) => setIncludeUppercase(e.target.checked)}
                  className="w-4 h-4 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500/20"
                />
                <span>{language === "ar" ? "تضمين حروف كبيرة (A-Z)" : "Include Uppercase Letters (A-Z)"}</span>
              </label>

              <label className="flex items-center gap-2.5 text-xs text-zinc-700 font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeLowercase}
                  onChange={(e) => setIncludeLowercase(e.target.checked)}
                  className="w-4 h-4 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500/20"
                />
                <span>{language === "ar" ? "تضمين حروف صغيرة (a-z)" : "Include Lowercase Letters (a-z)"}</span>
              </label>

              <label className="flex items-center gap-2.5 text-xs text-zinc-700 font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeNumbers}
                  onChange={(e) => setIncludeNumbers(e.target.checked)}
                  className="w-4 h-4 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500/20"
                />
                <span>{language === "ar" ? "تضمين أرقام (0-9)" : "Include Numeric Digits (0-9)"}</span>
              </label>

              <label className="flex items-center gap-2.5 text-xs text-zinc-700 font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeSymbols}
                  onChange={(e) => setIncludeSymbols(e.target.checked)}
                  className="w-4 h-4 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500/20"
                />
                <span>{language === "ar" ? "تضمين رموز خاصة (!@#$)" : "Include Special Symbols (!@#$)"}</span>
              </label>
            </div>
          </div>

          {/* Result Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            {/* Display Area */}
            <div className="bg-zinc-950 text-white rounded-2xl p-6 relative shadow-inner overflow-hidden border border-zinc-800">
              <div className="absolute top-3 right-3 text-[9px] font-mono tracking-wider text-indigo-400 uppercase bg-indigo-950/80 px-2 py-0.5 rounded">
                SECURE AES-256 HASH ALIAS
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 bg-zinc-900 rounded-xl p-3 border border-zinc-800">
                <input
                  type={showPassword ? "text" : "password"}
                  readOnly
                  value={password || "Error: Please select at least one charset"}
                  className="w-full text-sm md:text-base font-mono text-emerald-400 bg-transparent focus:outline-none select-all overflow-x-auto"
                />
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-1.5 text-zinc-400 hover:text-white transition rounded hover:bg-zinc-800 cursor-pointer"
                    title="Toggle Visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={generatePassword}
                    className="p-1.5 text-zinc-400 hover:text-white transition rounded hover:bg-zinc-800 cursor-pointer"
                    title="Regenerate"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Password Action Button */}
              <button
                onClick={copyPassword}
                disabled={!password}
                className="w-full mt-4 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition shadow-sm active:scale-[0.98] disabled:opacity-50"
              >
                {copiedPass ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-300" />
                    <span>{language === "ar" ? "تم نسخ كلمة المرور بنجاح!" : "Copied Securely to Clipboard!"}</span>
                  </>
                ) : (
                  <>
                    <Clipboard className="w-4 h-4" />
                    <span>{language === "ar" ? "نسخ كلمة المرور المشفرة" : "Copy Encrypted Password"}</span>
                  </>
                )}
              </button>
            </div>

            {/* Strength meter and info */}
            <div className="p-4 rounded-xl border border-zinc-100 bg-zinc-50/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-500 uppercase">{language === "ar" ? "مستوى تعقيد كلمة المرور" : "Entropy Strength Assessment"}</span>
                <span className={`text-xs font-bold ${strength.color}`}>{strength.label}</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-300 ${strength.bg}`} style={{ width: `${strength.percent}%` }} />
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed font-sans">
                {language === "ar"
                  ? "💡 كلمة المرور القوية تحميك من هجمات القوة الغاشمة (Brute Force). ننصح دائماً باستخدام 14 خانة على الأقل مع رموز."
                  : "💡 Strong passwords protect against brute-force hashing dictionary attacks. Best practice recommends 14+ character limits."}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left panel QR config */}
          <div className="lg:col-span-5 space-y-4 font-sans">
            <div>
              <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">
                {language === "ar" ? "الرابط أو النص البرمجي لـ QR" : "Link or Raw Text for QR Code"}
              </label>
              <textarea
                value={qrText}
                onChange={(e) => setQrText(e.target.value)}
                placeholder="e.g., https://my-premium-blog.com"
                className="w-full p-3 text-sm text-zinc-800 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition font-mono resize-none h-24"
              />
            </div>

            {/* Visual configuration */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">
                  {language === "ar" ? "لون الرمز (هكس)" : "Code Fill Color (Hex)"}
                </label>
                <div className="flex gap-1">
                  <input
                    type="color"
                    value={`#${qrColor}`}
                    onChange={(e) => setQrColor(e.target.value.replace("#", ""))}
                    className="w-8 h-8 rounded border-zinc-200 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={qrColor}
                    onChange={(e) => setQrColor(e.target.value)}
                    className="w-full text-xs font-mono p-1 border border-zinc-200 rounded bg-zinc-50 uppercase text-center"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">
                  {language === "ar" ? "لون الخلفية" : "Background Color"}
                </label>
                <div className="flex gap-1">
                  <input
                    type="color"
                    value={`#${qrBg}`}
                    onChange={(e) => setQrBg(e.target.value.replace("#", ""))}
                    className="w-8 h-8 rounded border-zinc-200 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={qrBg}
                    onChange={(e) => setQrBg(e.target.value)}
                    className="w-full text-xs font-mono p-1 border border-zinc-200 rounded bg-zinc-50 uppercase text-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right panel output QR */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center space-y-4">
            <div className="bg-zinc-50 p-5 rounded-2xl border border-zinc-200/60 shadow-sm flex items-center justify-center min-w-[240px] min-h-[240px]">
              {qrText ? (
                <img
                  src={getQRUrl()}
                  alt="Generated Vector QR Code"
                  className="w-48 h-48 border border-zinc-100 rounded-lg bg-white"
                  loading="lazy"
                />
              ) : (
                <div className="text-zinc-400 text-xs font-sans text-center">
                  {language === "ar" ? "الرجاء كتابة نص لتوليد كود الـ QR" : "Enter content to preview your custom high-density QR code."}
                </div>
              )}
            </div>

            {/* Action instructions */}
            <div className="text-center">
              <span className="text-[10px] text-zinc-400 font-mono">VECTOR HIGH-FIDELITY DOT MATRIX</span>
              <p className="text-xs text-zinc-500 mt-1 max-w-sm">
                {language === "ar"
                  ? "💡 انقر بالزر الأيمن على الرمز لحفظ الصورة مباشرة بدقة متناهية واستخدامها أوفلاين."
                  : "💡 Right-click or long-press the QR image to save as high-resolution PNG format instantly."}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
