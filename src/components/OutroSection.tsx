"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Moon, KeyRound, X, ArrowRight, Lock } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { moonConfig } from "@/config/moon";

export default function OutroSection() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [shake, setShake] = useState(false);

  const handleUnlock = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (password.trim() === moonConfig.password) {
      setIsSuccess(true);
      setErrorMsg("");
      setTimeout(() => {
        window.location.href = "/moon";
      }, 600);
    } else {
      setErrorMsg("Mật khẩu không đúng rồi, thử lại nhé!");
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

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
        <div className="flex items-center gap-1.5 text-xs text-gray-500 font-quicksand mb-5">
          <span>Made with</span>
          <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500 animate-pulse" />
          <span>for {birthdayConfig.recipient.name}</span>
        </div>

        {/* Secret Crescent Moon Easter Egg Button */}
        <motion.button
          onClick={() => {
            setIsModalOpen(true);
            setPassword("");
            setErrorMsg("");
            setIsSuccess(false);
          }}
          whileHover={{ scale: 1.2, rotate: 15 }}
          whileTap={{ scale: 0.9 }}
          className="group relative p-3 rounded-full bg-gradient-to-tr from-amber-400 via-orange-400 to-amber-300 text-slate-900 shadow-[0_0_20px_rgba(251,191,36,0.5)] hover:shadow-[0_0_30px_rgba(251,191,36,0.85)] transition-all cursor-pointer border border-amber-200"
          title="Bí mật ánh trăng... 🌙"
        >
          <Moon className="w-5 h-5 fill-amber-100 text-amber-900 drop-shadow" />
          
          {/* Subtle glowing ring */}
          <span className="absolute -inset-1 rounded-full bg-amber-400/30 blur-sm -z-10 group-hover:bg-amber-400/60 transition-all animate-pulse" />
        </motion.button>
      </div>

      {/* Secret Password Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={
                shake
                  ? { x: [-10, 10, -10, 10, 0], scale: 1, opacity: 1, y: 0 }
                  : { scale: 1, opacity: 1, y: 0 }
              }
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm w-full bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 border border-amber-500/30 rounded-3xl p-6 shadow-[0_0_50px_rgba(245,158,11,0.25)] text-left text-white overflow-hidden"
            >
              {/* Decorative Moon Aura Background */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-28 h-28 bg-indigo-500/10 rounded-full blur-xl pointer-events-none" />

              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header Icon */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-400 flex items-center justify-center shadow-lg shadow-amber-500/30">
                  <Lock className="w-5 h-5 text-slate-950" />
                </div>
                <div>
                  <h3 className="font-poppins font-bold text-lg text-amber-200">
                    Cánh Cổng Ánh Trăng 🌙
                  </h3>
                  <p className="text-xs text-indigo-200/80 font-quicksand">
                    Nhập mật mã bí mật để mở khóa
                  </p>
                </div>
              </div>

              {/* Form Input */}
              <form onSubmit={handleUnlock} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-amber-100/90 font-quicksand flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                    Mật khẩu bí mật:
                  </label>
                  <input
                    type="password"
                    autoFocus
                    placeholder="Nhập 8 chữ số..."
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errorMsg) setErrorMsg("");
                    }}
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/90 border border-amber-500/40 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400/70 focus:border-amber-400 text-center tracking-widest text-lg font-mono transition-all"
                  />
                  {errorMsg && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-rose-400 font-medium font-quicksand pt-1"
                    >
                      {errorMsg}
                    </motion.p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSuccess}
                  className={`w-full py-3 rounded-xl font-poppins font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    isSuccess
                      ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                      : "bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 text-slate-950 font-bold hover:opacity-95 hover:shadow-lg hover:shadow-amber-500/30 active:scale-[0.98]"
                  }`}
                >
                  {isSuccess ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin" />
                      <span>Đang mở ra thế giới Moon...</span>
                    </>
                  ) : (
                    <>
                      <span>Mở khóa bí mật</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}

