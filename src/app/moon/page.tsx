"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, Moon, Heart } from "lucide-react";
import { moonConfig } from "@/config/moon";
import BurningPaperIntro from "@/components/moon/BurningPaperIntro";
import MoonSkyBackground from "@/components/moon/MoonSkyBackground";
import FloatingPhotos from "@/components/moon/FloatingPhotos";
import MoonGiftSection from "@/components/moon/MoonGiftSection";

export default function MoonPage() {
  const [introFinished, setIntroFinished] = useState(false);

  return (
    <main className="relative min-h-screen text-slate-100 overflow-x-hidden selection:bg-amber-400 selection:text-slate-900 font-quicksand pb-16">
      {/* 1. Màn chào đón: Chữ Moon & Hiệu ứng Tờ Giấy Cháy từ tâm màn hình */}
      {!introFinished && (
        <BurningPaperIntro onComplete={() => setIntroFinished(true)} />
      )}

      {/* 2. Bầu trời đêm sâu thẳm, sao băng & Mặt trăng khuyết 3/4 */}
      <MoonSkyBackground />

      {/* 3. 10 Ảnh Trôi Nổi (Floating Photos) lơ lửng khắp không gian nền ở sau chữ */}
      <FloatingPhotos />

      {/* 4. Top Navigation Bar */}
      <header className="relative z-30 max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
        {/* Nút quay lại trang chính */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/70 hover:bg-slate-800/90 text-amber-200 hover:text-amber-100 text-xs sm:text-sm font-semibold border border-amber-400/40 backdrop-blur-md transition-all shadow-md hover:shadow-amber-500/25 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Trang chủ 🌸</span>
        </Link>

        {/* Badge Moon Night */}
        <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-semibold backdrop-blur-md">
          <Moon className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>Secret Moon World</span>
        </div>
      </header>

      {/* 5. Hero Title Section (Nổi bật phía trước các bức ảnh trôi nổi) */}
      <section className="relative z-20 pt-12 pb-16 px-4 text-center max-w-4xl mx-auto pointer-events-none">
        <div className="pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-amber-400/40 text-amber-300 font-semibold text-xs sm:text-sm mb-4 shadow-[0_0_25px_rgba(251,191,36,0.25)] backdrop-blur-sm"
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            <span>Chào mừng đến với góc bí mật</span>
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-poppins text-white mb-4 tracking-tight leading-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-300 drop-shadow-[0_0_35px_rgba(251,191,36,0.6)]">
              {moonConfig.moonGreeting}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-sm sm:text-base md:text-lg text-indigo-100 max-w-2xl mx-auto font-quicksand leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] bg-slate-950/40 px-4 py-2 rounded-2xl backdrop-blur-[2px]"
          >
            {moonConfig.moonSubtitle}
          </motion.p>
        </div>
      </section>

      {/* 6. Hộp Quà Ánh Trăng & Video Player */}
      <MoonGiftSection />
    </main>
  );
}
