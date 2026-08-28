"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Film, AlertCircle, Sparkles } from "lucide-react";
import { moonConfig } from "@/config/moon";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VideoModal({ isOpen, onClose }: VideoModalProps) {
  const [hasVideoError, setHasVideoError] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-5 sm:p-7 shadow-[0_0_60px_rgba(251,191,36,0.35)] border border-amber-400/40 text-white overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/10 hover:bg-white/25 text-gray-200 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Title */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/20 text-slate-950">
                <Film className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-poppins font-bold text-lg sm:text-xl text-amber-200 flex items-center gap-2">
                  <span>{moonConfig.video.title}</span>
                  <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
                </h3>
                <p className="text-xs text-indigo-200/80 font-quicksand">
                  {moonConfig.video.description}
                </p>
              </div>
            </div>

            {/* Video Player Container */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black/90 border border-amber-500/30 shadow-2xl flex items-center justify-center">
              {!hasVideoError ? (
                <video
                  controls
                  autoPlay
                  playsInline
                  preload="auto"
                  onError={() => setHasVideoError(true)}
                  className="w-full h-full object-contain rounded-xl"
                >
                  <source src={moonConfig.video.src} type="video/mp4" />
                  <source src="/videos/video.mp4" type="video/mp4" />
                  Trình duyệt không hỗ trợ thẻ video.
                </video>
              ) : (
                /* Fallback nếu chưa có file video trong public/videos/video.mp4 */
                <div className="p-6 text-center max-w-md mx-auto space-y-3">
                  <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center mx-auto border border-amber-400/40">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-base text-amber-200 font-poppins">
                    Chưa tìm thấy file video!
                  </h4>
                  <p className="text-xs text-slate-300 font-quicksand leading-relaxed">
                    Bạn hãy copy file video của mình vào thư mục: <br />
                    <code className="px-2 py-1 rounded bg-slate-800 text-amber-300 font-mono text-[11px] mt-1 inline-block border border-amber-500/30">
                      public/videos/video.mp4
                    </code>
                  </p>
                  <p className="text-[11px] text-indigo-200/70 font-quicksand">
                    (Sau khi copy video vào thư mục trên, hãy tải lại trang để xem nhé!)
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Note */}
            <div className="mt-4 text-center">
              <span className="text-xs text-indigo-300/80 font-dancing text-sm sm:text-base">
                ✨ Khoảnh khắc này lưu lại mãi nụ cười của Moon ✨
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
