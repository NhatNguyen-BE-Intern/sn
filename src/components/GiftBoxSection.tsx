"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Gift, Sparkles, Heart, RotateCcw, Feather, Star } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";

export default function GiftBoxSection() {
  const [isOpened, setIsOpened] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  // Trigger vibrant multi-stage celebratory confetti
  const triggerCelebrationConfetti = () => {
    // 1. Center burst
    confetti({
      particleCount: 70,
      spread: 90,
      origin: { y: 0.6 },
      colors: ["#FF6FA5", "#FFD6E8", "#F7C948", "#FF4B82", "#FFF0AA", "#FFB6C1"],
      shapes: ["circle", "square"],
      scalar: 1.1,
    });

    // 2. Left and right fireworks cannons
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ["#FF6FA5", "#F7C948", "#FF4B82", "#FFC0CB"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ["#FF6FA5", "#F7C948", "#FF4B82", "#FFE4E1"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const handleOpenGift = () => {
    if (!isOpened) {
      setIsOpened(true);
      triggerCelebrationConfetti();
    }
  };

  const handleReplay = () => {
    triggerCelebrationConfetti();
    setReplayKey((prev) => prev + 1);
  };

  return (
    <section
      id="gift-section"
      className="relative py-16 sm:py-20 px-3 sm:px-4 max-w-5xl mx-auto flex flex-col items-center justify-center min-h-[85vh] z-20"
    >
      {/* Glow background behind the gift box */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[450px] md:w-[500px] h-[320px] sm:h-[450px] md:h-[500px] bg-gradient-to-tr from-pink-300/20 via-yellow-200/20 to-rose-300/20 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-8 sm:mb-12 relative z-10 px-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-pink-100/90 text-pink-600 font-semibold text-xs sm:text-sm mb-3 border border-pink-200 shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>{birthdayConfig.giftSection.title}</span>
        </motion.div>

        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold font-poppins text-gray-800 mb-2 sm:mb-3">
          Mở Hộp Quà <span className="text-gold-gradient">Bất Ngờ</span> 🎁
        </h2>
        <p className="text-gray-600 max-w-lg mx-auto font-quicksand text-sm sm:text-base md:text-lg">
          {birthdayConfig.giftSection.subtitle}
        </p>
      </div>

      {/* Interactive Gift Box Area */}
      <div className="relative flex flex-col items-center justify-center w-full my-2 sm:my-4 min-h-[240px]">
        {!isOpened ? (
          /* UNOPENED STATE: 3D Wiggle Gift Box */
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center cursor-pointer group"
            onClick={handleOpenGift}
          >
            {/* Pulsing Hint Tooltip */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="mb-5 sm:mb-6 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white/95 border border-pink-200 shadow-lg text-pink-600 font-bold text-xs sm:text-sm flex items-center gap-2 group-hover:bg-pink-500 group-hover:text-white transition-colors backdrop-blur-md"
            >
              <Gift className="w-4 h-4 text-pink-500 group-hover:text-white animate-bounce" />
              <span>{birthdayConfig.giftSection.boxHint}</span>
              <Sparkles className="w-4 h-4 text-amber-400 group-hover:text-yellow-200" />
            </motion.div>

            {/* 3D Box Container */}
            <div
              id="interactive-gift-box"
              className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 flex items-center justify-center animate-wiggle-gift group-hover:scale-105 transition-transform duration-300"
              style={{ perspective: "1000px" }}
            >
              {/* Box Lid with Golden Bow */}
              <div className="absolute top-3 sm:top-4 w-40 sm:w-48 md:w-56 h-12 sm:h-14 bg-gradient-to-r from-[#FF5C93] via-[#FF75A9] to-[#FF4B82] rounded-xl shadow-md border-b-2 border-pink-600 z-20 flex items-center justify-center">
                {/* Horizontal Ribbon on Lid */}
                <div className="absolute inset-y-0 w-7 sm:w-8 bg-gradient-to-r from-[#F7C948] via-[#FFE082] to-[#D49B24] shadow-inner" />

                {/* Ribbon Bow on top */}
                <div className="absolute -top-6 sm:-top-7 flex items-center justify-center">
                  <div className="relative flex items-center">
                    {/* Left loop */}
                    <div className="w-7 sm:w-9 h-6 sm:h-7 border-4 border-amber-300 bg-amber-400/80 rounded-full -rotate-45 shadow-sm" />
                    {/* Right loop */}
                    <div className="w-7 sm:w-9 h-6 sm:h-7 border-4 border-amber-300 bg-amber-400/80 rounded-full rotate-45 shadow-sm -ml-2.5 sm:-ml-3" />
                    {/* Center knot */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-4 sm:w-5 h-4 sm:h-5 bg-gradient-to-br from-amber-200 to-amber-500 rounded-full shadow-md border border-amber-100" />
                  </div>
                </div>
              </div>

              {/* Box Body */}
              <div className="absolute bottom-3 sm:bottom-4 w-36 sm:w-44 md:w-52 h-30 sm:h-36 bg-gradient-to-b from-[#FF6FA5] via-[#FF5893] to-[#E83A75] rounded-b-2xl shadow-2xl z-10 flex items-center justify-center overflow-hidden border-t-2 border-pink-400/50">
                {/* Vertical Ribbon on Body */}
                <div className="w-7 sm:w-8 h-full bg-gradient-to-r from-[#F7C948] via-[#FFE082] to-[#D49B24] shadow-inner" />
                {/* Horizontal Ribbon on Body */}
                <div className="absolute w-full h-7 sm:h-8 bg-gradient-to-b from-[#F7C948] via-[#FFE082] to-[#D49B24] shadow-inner" />

                {/* Subtle Box Sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
              </div>

              {/* Box Ground Shadow */}
              <div className="absolute -bottom-2 w-40 sm:w-48 h-5 sm:h-6 bg-pink-900/20 rounded-full blur-md -z-10" />
            </div>
          </motion.div>
        ) : (
          /* OPENED STATE: Opened Box Lid + Unfolded Handwritten Letter */
          <div className="w-full flex flex-col items-center px-1">
            {/* Floating Lid in Opened State */}
            <motion.div
              initial={{ y: 0, rotate: 0, opacity: 1 }}
              animate={{ y: -45, rotate: -12, opacity: 0.85 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-32 sm:w-40 h-8 sm:h-10 bg-gradient-to-r from-[#FF5C93] via-[#FF75A9] to-[#FF4B82] rounded-xl shadow-lg flex items-center justify-center mb-4 sm:mb-6 pointer-events-none"
            >
              <div className="w-5 sm:w-6 h-full bg-gradient-to-r from-[#F7C948] to-[#FFE082]" />
              <Sparkles className="absolute -top-3 text-amber-300 w-5 h-5 sm:w-6 sm:h-6 animate-spin" />
            </motion.div>

            {/* Handwritten Letter Card */}
            <motion.div
              key={replayKey}
              initial={{ opacity: 0, y: 35, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full max-w-2xl bg-[#FFFBF8] rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 shadow-[0_20px_60px_rgba(255,111,165,0.25)] border-2 border-[#F7C948]/30 relative overflow-hidden"
            >
              {/* Parchment aesthetic top decor */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#FF6FA5] via-[#F7C948] to-[#FF4B82]" />
              <div className="absolute top-3 right-3 sm:top-4 sm:right-5 text-amber-500/15 pointer-events-none">
                <Feather className="w-12 h-12 sm:w-16 sm:h-16" />
              </div>

              {/* Stamp & Badge */}
              <div className="flex items-center justify-between border-b border-pink-100 pb-3 sm:pb-4 mb-6 sm:mb-8">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 sm:p-2 rounded-xl bg-pink-100 text-pink-500">
                    <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-pink-400" />
                  </div>
                  <div>
                    <p className="text-[10px] sm:text-xs text-gray-500 font-quicksand">Thư chúc mừng sinh nhật</p>
                    <p className="text-xs sm:text-sm font-bold text-gray-800 font-poppins">
                      Dành tặng: {birthdayConfig.recipient.name} 🎀
                    </p>
                  </div>
                </div>

                <div className="border border-dashed border-amber-300 rounded-lg p-1 sm:p-1.5 bg-amber-50/60 flex flex-col items-center">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-[9px] font-bold text-amber-700 uppercase"></span>
                </div>
              </div>

              {/* Letter Title */}
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl sm:text-3xl md:text-4xl font-bold font-dancing text-pink-600 mb-4 sm:mb-6"
              >
                {birthdayConfig.giftSection.letterTitle}
              </motion.h3>

              {/* Staggered Handwriting Paragraphs */}
              <div className="space-y-3 sm:space-y-4 text-gray-800 text-lg sm:text-2xl md:text-3xl font-dancing leading-relaxed">
                {birthdayConfig.giftSection.letterParagraphs.map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.3 + idx * 0.3,
                      ease: "easeOut",
                    }}
                    className="hover:text-pink-700 transition-colors"
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Signature / Wax Seal */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.4 + birthdayConfig.giftSection.letterParagraphs.length * 0.3,
                }}
                className="mt-8 sm:mt-10 pt-4 sm:pt-6 border-t border-pink-100 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4"
              >
                <p className="text-xl sm:text-2xl font-dancing font-bold text-pink-gradient text-center sm:text-left">
                  {birthdayConfig.giftSection.signature}
                </p>

                {/* Wax Seal Visual */}
                <div className="flex items-center gap-1.5 sm:gap-2 bg-rose-50 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-rose-200">
                  <div className="w-5 h-5 rounded-full bg-rose-500 flex items-center justify-center text-white text-[10px] shadow-sm">
                    💖
                  </div>
                  <span className="text-[11px] sm:text-xs font-semibold text-rose-700 font-quicksand">
                    hihi
                  </span>
                </div>
              </motion.div>
            </motion.div>

            {/* Outro Action Button: Replay Confetti */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.5 + birthdayConfig.giftSection.letterParagraphs.length * 0.3,
              }}
              className="mt-6 sm:mt-8 flex flex-col items-center gap-4"
            >
              <button
                id="btn-replay-confetti"
                onClick={handleReplay}
                className="glass-button px-6 sm:px-8 py-3 sm:py-4 rounded-full text-white font-bold text-sm sm:text-base md:text-lg flex items-center gap-2 cursor-pointer shadow-lg hover:shadow-xl"
              >
                <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5 text-amber-200" />
                <span>{birthdayConfig.outro.replayButtonText}</span>
              </button>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
