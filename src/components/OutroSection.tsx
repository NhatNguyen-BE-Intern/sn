"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";

export default function OutroSection() {
  return (
    <footer className="relative py-16 px-4 text-center overflow-hidden z-10">
      {/* Decorative top border wave */}
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Floating Wish Tags */}
        <div className="flex flex-wrap justify-center gap-2.5 md:gap-3 mb-10 max-w-xl">
          {birthdayConfig.outro.floatingTags.map((tag, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.08, y: -2 }}
              className="px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-pink-200 text-pink-700 text-xs md:text-sm font-semibold shadow-sm hover:shadow-md hover:bg-pink-50 transition-all cursor-default"
            >
              {tag}
            </motion.span>
          ))}
        </div>

        {/* Closing Title & Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 rounded-3xl bg-white/60 backdrop-blur-md border border-white/80 shadow-sm max-w-lg mx-auto mb-8"
        >
          <h4 className="text-xl md:text-2xl font-bold font-poppins text-gray-800 mb-2 flex items-center justify-center gap-2">
            <span>{birthdayConfig.outro.title}</span>
            <Sparkles className="w-5 h-5 text-amber-500" />
          </h4>
          <p className="text-sm md:text-base text-gray-600 font-quicksand leading-relaxed">
            {birthdayConfig.outro.message}
          </p>
        </motion.div>

        {/* Footer copyright / love tag */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500 font-quicksand">
          <span>Made with</span>
          <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500 animate-pulse" />
          <span>for {birthdayConfig.recipient.name}</span>
        </div>
      </div>
    </footer>
  );
}
