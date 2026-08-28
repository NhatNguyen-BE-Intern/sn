"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles, Moon, Film, Heart, Star, Gift, CheckCircle2 } from "lucide-react";
import { moonConfig } from "@/config/moon";
import VideoModal from "./VideoModal";

export default function MoonGiftSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const handleOpenGift = () => {
    if (!isOpen) {
      setIsOpen(true);

      // Bắn Confetti phong cách ánh trăng (vàng, bạc, tím đêm)
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.65 },
        colors: ["#F7C948", "#FFE082", "#CDE8FF", "#FF8DA1", "#FFFFFF"],
      });

      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0.15, y: 0.7 },
          colors: ["#F7C948", "#FFE082", "#FFF"],
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 0.85, y: 0.7 },
          colors: ["#F7C948", "#FFE082", "#FFF"],
        });
      }, 300);
    }
  };

  return (
    <section className="relative py-20 px-4 max-w-4xl mx-auto z-20">
      {/* Tiêu đề phần Hộp quà */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 font-semibold text-xs sm:text-sm mb-3 shadow-[0_0_15px_rgba(251,191,36,0.15)]"
        >
          <Moon className="w-4 h-4 text-amber-400 fill-amber-400/20" />
          <span>Món Quà Đêm Trăng</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-2xl sm:text-4xl font-bold font-poppins text-white mb-2"
        >
          {moonConfig.giftBox.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xs sm:text-sm md:text-base text-indigo-200/80 font-quicksand"
        >
          {moonConfig.giftBox.subtitle}
        </motion.p>
      </div>

      {/* Hộp quà 3D ánh trăng */}
      <div className="flex flex-col items-center justify-center">
        {!isOpen ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpenGift}
            className="cursor-pointer group flex flex-col items-center"
          >
            {/* Box container */}
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
              {/* Vầng sáng vàng kim phía sau */}
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-400/30 via-orange-400/25 to-yellow-200/40 rounded-full blur-2xl group-hover:blur-3xl transition-all animate-pulse" />

              {/* Thân hộp quà */}
              <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-3xl bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 border-2 border-amber-400 shadow-[0_0_40px_rgba(251,191,36,0.4)] flex items-center justify-center group-hover:shadow-[0_0_60px_rgba(251,191,36,0.7)] transition-all">
                {/* Ruy băng vàng */}
                <div className="absolute inset-y-0 w-8 bg-gradient-to-b from-amber-300 via-yellow-200 to-amber-400 shadow-md" />
                <div className="absolute inset-x-0 h-8 bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 shadow-md" />

                {/* Nơ trên nắp */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center justify-center">
                  <div className="w-12 h-10 rounded-full bg-gradient-to-tr from-amber-300 to-yellow-100 border border-amber-500 shadow-lg -rotate-12 -mr-3" />
                  <div className="w-12 h-10 rounded-full bg-gradient-to-tl from-amber-300 to-yellow-100 border border-amber-500 shadow-lg rotate-12 -ml-3" />
                  <div className="absolute w-6 h-6 rounded-full bg-amber-400 border border-yellow-200 shadow-inner z-10 flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-slate-900" />
                  </div>
                </div>

                <Gift className="w-10 h-10 text-amber-200 relative z-10 group-hover:scale-110 transition-transform" />
              </div>
            </div>

            {/* Gợi ý nhấn vào hộp quà */}
            <motion.p
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="mt-6 px-5 py-2 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-lg backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Chạm vào hộp quà để mở thư bí mật 🎁</span>
            </motion.p>
          </motion.div>
        ) : (
          /* Bức thư cuộn mở ra */
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 200 }}
            className="relative w-full max-w-2xl bg-gradient-to-b from-slate-900/95 via-indigo-950/90 to-slate-900/95 rounded-3xl p-6 sm:p-10 border border-amber-400/40 shadow-[0_0_50px_rgba(251,191,36,0.25)] text-white backdrop-blur-md overflow-hidden"
          >
            {/* Họa tiết trang trí góc thư */}
            <div className="absolute top-4 left-4 text-amber-400/30">
              <Star className="w-6 h-6 fill-current" />
            </div>
            <div className="absolute top-4 right-4 text-amber-400/30">
              <Moon className="w-6 h-6 fill-current" />
            </div>

            {/* Tiêu đề thư */}
            <div className="text-center pb-6 border-b border-amber-500/20 mb-6">
              <span className="inline-block px-3 py-1 rounded-full bg-amber-400/10 text-amber-300 text-xs font-semibold mb-2">
                Thư Viết Tay Dưới Ánh Trăng 💌
              </span>
              <h3 className="font-dancing text-3xl sm:text-4xl text-amber-200 font-bold">
                {moonConfig.giftBox.letterTitle}
              </h3>
            </div>

            {/* Nội dung thư */}
            <div className="space-y-4 font-quicksand text-sm sm:text-base text-indigo-100/90 leading-relaxed">
              {moonConfig.giftBox.letterParagraphs.map((p, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + idx * 0.15 }}
                >
                  {p}
                </motion.p>
              ))}
            </div>

            {/* Chữ ký */}
            <div className="mt-6 pt-4 text-right border-t border-amber-500/20">
              <p className="font-dancing text-2xl text-amber-300 font-bold">
                {moonConfig.giftBox.signature}
              </p>
            </div>

            {/* Phần Video Bí Mật Cuối Thư */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-8 pt-6 border-t-2 border-dashed border-amber-400/30 bg-amber-400/5 rounded-2xl p-5 sm:p-6 text-center space-y-4"
            >
              <p className="font-quicksand text-xs sm:text-sm md:text-base text-amber-200/90 font-medium italic">
                "{moonConfig.giftBox.videoPromptText}"
              </p>

              {/* Nút Xem Video */}
              <motion.button
                onClick={() => setIsVideoModalOpen(true)}
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(251,191,36,0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 text-slate-950 font-poppins font-bold text-sm sm:text-base flex items-center justify-center gap-2 mx-auto shadow-lg shadow-amber-500/30 cursor-pointer border border-amber-200"
              >
                <Film className="w-5 h-5 text-slate-950" />
                <span>{moonConfig.giftBox.videoButtonText}</span>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Video Player Modal */}
      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />
    </section>
  );
}
