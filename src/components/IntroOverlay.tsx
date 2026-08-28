"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Gift, Heart } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";

interface IntroOverlayProps {
  onOpen: () => void;
}

export default function IntroOverlay({ onOpen }: IntroOverlayProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    setTimeout(() => {
      onOpen();
    }, 900);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <div
          id="intro-overlay-container"
          className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center select-none"
        >
          {/* Left Curtain Panel */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: isOpen ? "-100%" : 0 }}
            transition={{ duration: 1.1, ease: [0.77, 0, 0.175, 1] }}
            className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-[#FFE5F0] via-[#FFD6E8] to-[#FFB7D2] shadow-2xl border-r border-white/40 flex items-center justify-end overflow-hidden"
          >
            {/* Satin Sheen effect */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white/30 via-transparent to-black/5 pointer-events-none" />
            <div className="absolute -left-20 top-1/4 w-96 h-96 bg-white/20 rounded-full blur-3xl" />
            <div className="absolute right-8 top-1/3 text-pink-300/40 text-8xl font-dancing select-none pointer-events-none">
              🎀
            </div>
          </motion.div>

          {/* Right Curtain Panel */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: isOpen ? "100%" : 0 }}
            transition={{ duration: 1.1, ease: [0.77, 0, 0.175, 1] }}
            className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-[#FFE5F0] via-[#FFD6E8] to-[#FFB7D2] shadow-2xl border-l border-white/40 flex items-center justify-start overflow-hidden"
          >
            {/* Satin Sheen effect */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/30 via-transparent to-black/5 pointer-events-none" />
            <div className="absolute -right-20 bottom-1/4 w-96 h-96 bg-white/20 rounded-full blur-3xl" />
            <div className="absolute left-8 bottom-1/3 text-pink-300/40 text-8xl font-dancing select-none pointer-events-none">
              ✨
            </div>
          </motion.div>

          {/* Center Card Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 1.15, opacity: 0, transition: { duration: 0.5 } }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative z-10 text-center px-6 max-w-lg mx-auto"
          >
            {/* Pulsing Outer Glow */}
            <div className="relative p-8 md:p-10 rounded-3xl bg-white/80 backdrop-blur-xl border border-white/90 shadow-[0_20px_50px_rgba(255,111,165,0.3)]">
              {/* Floating decorative mini icons */}
              <motion.div
                animate={{ y: [-5, 5, -5], rotate: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-6 bg-pink-100 p-3 rounded-full border-2 border-white shadow-lg text-pink-500"
              >
                <Heart className="w-6 h-6 fill-pink-400 text-pink-500" />
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5], rotate: [5, -5, 5] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-5 -right-5 bg-amber-100 p-3 rounded-full border-2 border-white shadow-lg text-amber-500"
              >
                <Sparkles className="w-6 h-6 text-amber-500" />
              </motion.div>

              {/* Tag header */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/80 text-pink-600 font-semibold text-sm mb-4 border border-pink-200 shadow-sm">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Món quà đặc biệt dành cho {birthdayConfig.recipient.name}</span>
              </div>

              {/* Title */}
              <h2 className="text-2xl md:text-3xl font-bold font-poppins text-gray-800 mb-3">
                {birthdayConfig.intro.title}
              </h2>

              <p className="text-sm md:text-base text-gray-600 mb-8 font-quicksand">
                {birthdayConfig.intro.hintText}
              </p>

              {/* Interactive Open Button */}
              <motion.button
                id="btn-open-intro-gift"
                onClick={handleOpen}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-white font-bold text-lg md:text-xl overflow-hidden shadow-[0_10px_30px_rgba(255,75,130,0.4)] bg-gradient-to-r from-[#FF6FA5] via-[#FF4B82] to-[#E83A75] hover:shadow-[0_15px_40px_rgba(255,75,130,0.6)] cursor-pointer"
              >
                {/* Button shine sweep */}
                <div className="absolute inset-0 w-1/2 h-full bg-white/25 skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out" />

                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                >
                  <Gift className="w-6 h-6 text-yellow-200" />
                </motion.div>

                <span>{birthdayConfig.intro.buttonText}</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
