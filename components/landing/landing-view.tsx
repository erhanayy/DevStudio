"use client";

import Link from "next/link";
import {
  Terminal,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Laptop,
  Lock,
  Cpu,
  CheckCircle2,
  XCircle,
  Globe,
  Smartphone,
} from "lucide-react";
import { useTranslation } from "@/lib/i18n/context";

export function LandingView() {
  const { t, locale, setLanguage } = useTranslation();

  const features = [
    {
      icon: <Cpu className="w-5 h-5 text-cyan-400" />,
      badgeBg: "bg-cyan-500/15 border-cyan-500/30",
      title: t("landing.f1Title"),
      desc: t("landing.f1Desc"),
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      badgeBg: "bg-emerald-500/15 border-emerald-500/30",
      title: t("landing.f2Title"),
      desc: t("landing.f2Desc"),
    },
    {
      icon: <Laptop className="w-5 h-5 text-blue-400" />,
      badgeBg: "bg-blue-500/15 border-blue-500/30",
      title: t("landing.f3Title"),
      desc: t("landing.f3Desc"),
    },
    {
      icon: <Lock className="w-5 h-5 text-purple-400" />,
      badgeBg: "bg-purple-500/15 border-purple-500/30",
      title: t("landing.f4Title"),
      desc: t("landing.f4Desc"),
    },
  ];

  const steps = [
    { num: "1", title: t("landing.s1Title"), desc: t("landing.s1Desc") },
    { num: "2", title: t("landing.s2Title"), desc: t("landing.s2Desc") },
    { num: "3", title: t("landing.s3Title"), desc: t("landing.s3Desc") },
  ];

  return (
    <div className="h-[100dvh] w-full max-w-full overflow-y-auto overflow-x-hidden bg-slate-950 text-slate-100 overscroll-contain relative">
      {/* Arka Plan Parlamaları */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[520px] bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[380px] h-[380px] bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      {/* Üst Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-xl w-full max-w-full overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-2.5 min-w-0 shrink-0">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 shadow-lg shadow-cyan-500/20 shrink-0">
              <Terminal className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-base sm:text-lg font-black tracking-tight text-white">
                Dev<span className="text-cyan-400">Studio</span>
              </span>
              <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 hidden xs:inline-flex items-center gap-0.5">
                <Sparkles className="w-2.5 h-2.5" /> AI
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLanguage(locale === "tr" ? "en" : "tr")}
              aria-label="Dil Değiştir"
              className="min-h-[44px] min-w-[44px] px-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-extrabold text-slate-300 hover:text-white inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>{locale === "tr" ? "EN" : "TR"}</span>
            </button>

            <Link
              href="/login"
              className="min-h-[44px] px-3.5 sm:px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs sm:text-sm font-bold text-slate-200 inline-flex items-center justify-center transition-colors"
            >
              {t("landing.ctaLogin")}
            </Link>

            <Link
              href="/register"
              className="min-h-[44px] px-3.5 sm:px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 text-xs sm:text-sm font-black shadow-lg shadow-cyan-500/20 hidden sm:inline-flex items-center justify-center gap-1.5 transition-all"
            >
              <span>{t("landing.ctaStart")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Ana İçerik */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-16 sm:pt-16 sm:pb-24 space-y-16 sm:space-y-24">
        {/* Hero Bölümü */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold max-w-full">
              <Smartphone className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{t("landing.badge")}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.12]">
              {t("landing.heroTitlePrefix")}{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                {t("landing.heroTitleAccent")}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              {t("landing.heroDesc")}
            </p>

            {/* Aksiyon Butonları */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Link
                href="/register"
                className="min-h-[48px] px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-sm shadow-xl shadow-cyan-500/25 inline-flex items-center justify-center gap-2 transition-all"
              >
                <span>{t("landing.ctaStart")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/login"
                className="min-h-[48px] px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>{t("landing.ctaLogin")}</span>
              </Link>
            </div>

            {/* Hızlı Güven Rozetleri */}
            <div className="flex flex-wrap gap-2 pt-2 text-[11px] sm:text-xs font-semibold text-slate-300">
              <span className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800">
                ⚡ {t("landing.highlightZeroCost")}
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800">
                🔌 {t("landing.highlightNoPort")}
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800">
                🛡️ {t("landing.highlightApproval")}
              </span>
            </div>
          </div>

          {/* Sağ Canlı Mobil Onay Kartı Önizlemesi */}
          <div className="lg:col-span-5 min-w-0">
            <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-4 sm:p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span className="text-xs font-extrabold text-white truncate">
                    PC / Mac Runner • Online
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shrink-0">
                  devstudio.bugunai.com
                </span>
              </div>

              <div className="rounded-2xl bg-slate-950 border-2 border-amber-500/40 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-black text-amber-300 tracking-wide truncate">
                      🛡️ {t("landing.previewHeader")}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">
                      {t("landing.previewDesc")}
                    </p>
                  </div>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-500/30 shrink-0">
                    CRITICAL
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-[11px] text-amber-300 break-all">
                  git push origin main &amp;&amp; gcloud run deploy app --region europe-west1
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="min-h-[44px] rounded-xl bg-emerald-600 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 px-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span className="truncate">{t("landing.previewApprove")}</span>
                  </div>
                  <div className="min-h-[44px] rounded-xl bg-slate-800 border border-slate-700 text-slate-300 font-extrabold text-xs flex items-center justify-center gap-1.5 px-2">
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span className="truncate">{t("landing.previewReject")}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Özellik Kartları */}
        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-black text-white text-center">
            {t("landing.featuresTitle")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((f, idx) => (
              <div
                key={idx}
                className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3"
              >
                <div
                  className={`w-10 h-10 rounded-2xl border ${f.badgeBg} flex items-center justify-center`}
                >
                  {f.icon}
                </div>
                <h3 className="text-base font-extrabold text-white">{f.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3 Adımda Başla */}
        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-black text-white text-center">
            {t("landing.stepsTitle")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {steps.map((s) => (
              <div
                key={s.num}
                className="p-5 rounded-3xl bg-slate-900/70 border border-slate-800/90 space-y-2.5"
              >
                <span className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-black text-sm inline-flex items-center justify-center">
                  {s.num}
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-white">{s.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Alt Bilgi */}
      <footer className="relative z-10 border-t border-slate-800/80 bg-slate-950/90 py-6 px-4 text-center space-y-1">
        <p className="text-xs font-bold text-slate-300">
          DevStudio AI • <span className="text-cyan-400">devstudio.bugunai.com</span>
        </p>
        <p className="text-[11px] text-slate-500">{t("landing.footerNote")}</p>
      </footer>
    </div>
  );
}
