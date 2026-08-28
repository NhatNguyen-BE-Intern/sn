"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, Tag, Calendar, Sparkles } from "lucide-react";
import { moonConfig, MoonPhoto } from "@/config/moon";

// Cấu hình quỹ đạo trôi nổi tự nhiên (trôi trái, trôi phải, trôi lên xuống) cho từng ảnh
const floatingTrajectories = [
  {
    // Ảnh 1: Phía trên bên trái
    initialPos: { top: "12%", left: "4%" },
    xDrift: [0, 50, -30, 40, 0],
    yDrift: [0, -35, 25, -20, 0],
    rotations: [-8, 6, -10, 4, -8],
    duration: 10,
    size: "w-32 sm:w-40 md:w-48",
  },
  {
    // Ảnh 2: Phía trên bên phải (dưới mặt trăng)
    initialPos: { top: "16%", right: "6%" },
    xDrift: [0, -45, 35, -25, 0],
    yDrift: [0, 30, -40, 20, 0],
    rotations: [6, -8, 5, -6, 6],
    duration: 12,
    size: "w-36 sm:w-44 md:w-52",
  },
  {
    // Ảnh 3: Bên trái gần tiêu đề
    initialPos: { top: "28%", left: "14%" },
    xDrift: [0, 40, -50, 30, 0],
    yDrift: [0, -40, 30, -15, 0],
    rotations: [-5, 8, -4, 6, -5],
    duration: 11,
    size: "w-28 sm:w-36 md:w-44",
  },
  {
    // Ảnh 4: Bên phải gần tiêu đề
    initialPos: { top: "32%", right: "12%" },
    xDrift: [0, -35, 45, -30, 0],
    yDrift: [0, 35, -25, 30, 0],
    rotations: [7, -5, 8, -4, 7],
    duration: 13,
    size: "w-32 sm:w-40 md:w-48",
  },
  {
    // Ảnh 5: Giữa bên trái
    initialPos: { top: "48%", left: "3%" },
    xDrift: [0, 55, -40, 20, 0],
    yDrift: [0, -30, 40, -25, 0],
    rotations: [-9, 5, -8, 6, -9],
    duration: 14,
    size: "w-36 sm:w-44 md:w-52",
  },
  {
    // Ảnh 6: Giữa bên phải
    initialPos: { top: "52%", right: "4%" },
    xDrift: [0, -50, 35, -45, 0],
    yDrift: [0, 25, -35, 20, 0],
    rotations: [5, -9, 6, -7, 5],
    duration: 11.5,
    size: "w-34 sm:w-42 md:w-50",
  },
  {
    // Ảnh 7: Góc dưới bên trái gần hộp quà
    initialPos: { top: "68%", left: "10%" },
    xDrift: [0, 45, -35, 50, 0],
    yDrift: [0, -35, 20, -30, 0],
    rotations: [-6, 7, -5, 8, -6],
    duration: 13.5,
    size: "w-32 sm:w-40 md:w-46",
  },
  {
    // Ảnh 8: Góc dưới bên phải gần hộp quà
    initialPos: { top: "72%", right: "10%" },
    xDrift: [0, -40, 50, -30, 0],
    yDrift: [0, 30, -30, 15, 0],
    rotations: [8, -6, 7, -5, 8],
    duration: 10.5,
    size: "w-36 sm:w-44 md:w-52",
  },
  {
    // Ảnh 9: Dưới đáy bên trái
    initialPos: { top: "86%", left: "5%" },
    xDrift: [0, 50, -40, 30, 0],
    yDrift: [0, -25, 35, -20, 0],
    rotations: [-7, 8, -6, 5, -7],
    duration: 12.5,
    size: "w-30 sm:w-38 md:w-46",
  },
  {
    // Ảnh 10: Dưới đáy bên phải
    initialPos: { top: "88%", right: "6%" },
    xDrift: [0, -45, 35, -25, 0],
    yDrift: [0, 25, -30, 35, 0],
    rotations: [6, -7, 5, -8, 6],
    duration: 14.5,
    size: "w-32 sm:w-40 md:w-48",
  },
];

export default function FloatingPhotos() {
  const [selectedPhoto, setSelectedPhoto] = useState<MoonPhoto | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  const handleImageError = (id: number) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <>
      {/* Container chứa 10 ảnh trôi nổi trong không gian nền (z-index 10, phía sau nội dung chính) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 min-h-full">
        {moonConfig.photos.map((photo, index) => {
          const traj = floatingTrajectories[index % floatingTrajectories.length];
          const isError = imgErrors[photo.id];
          const imageSrc = isError ? photo.fallbackSrc : photo.src;

          return (
            <motion.div
              key={photo.id}
              style={{
                position: "absolute",
                ...traj.initialPos,
              }}
              animate={{
                x: traj.xDrift,
                y: traj.yDrift,
                rotate: traj.rotations,
              }}
              transition={{
                duration: traj.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.35,
              }}
              whileHover={{
                scale: 1.18,
                rotate: 0,
                zIndex: 40,
                transition: { duration: 0.3 },
              }}
              className={`pointer-events-auto cursor-pointer group select-none ${traj.size}`}
              onClick={() => setSelectedPhoto(photo)}
            >
              {/* Thẻ Polaroid Trôi Nổi (Floating Moon Polaroid) */}
              <div className="relative rounded-2xl bg-gradient-to-b from-slate-900/85 via-indigo-950/80 to-slate-900/85 p-2.5 sm:p-3 pb-3 sm:pb-3.5 border border-amber-400/30 shadow-[0_10px_35px_rgba(0,0,0,0.6)] group-hover:shadow-[0_15px_45px_rgba(251,191,36,0.45)] group-hover:border-amber-400/80 transition-all backdrop-blur-md">
                {/* Băng dính Washi Tape vàng óng */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-14 sm:w-16 h-4 bg-gradient-to-r from-amber-400/40 via-yellow-200/60 to-amber-400/40 border-x border-dashed border-amber-200/90 rounded-xs shadow-sm z-10" />

                {/* Khung Ảnh Vuông */}
                <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-950/90 mb-2 border border-indigo-900/50">
                  <Image
                    src={imageSrc}
                    alt={photo.caption}
                    fill
                    unoptimized
                    onError={() => handleImageError(photo.id)}
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 140px, 200px"
                  />

                  {/* Vệt sáng lấp lánh khi hover */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 via-transparent to-white/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-amber-300 drop-shadow" />
                  </div>
                </div>

                {/* Chú thích ngắn gọn */}
                <div className="text-center px-1">
                  <p className="font-quicksand font-bold text-amber-100 text-[11px] sm:text-xs truncate group-hover:text-amber-300 transition-colors">
                    {photo.caption}
                  </p>
                  <span className="text-[9px] sm:text-[10px] text-indigo-300/80 font-medium flex items-center justify-center gap-1 mt-0.5">
                    <Heart className="w-2.5 h-2.5 fill-amber-400/80 text-amber-400" />
                    {photo.tag || "Moon"}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox Modal Xem Chi Tiết Khi Nhấn Vào Ảnh */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-5 sm:p-6 shadow-[0_0_50px_rgba(251,191,36,0.35)] border border-amber-400/50 text-white overflow-hidden"
            >
              {/* Nút Đóng */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-gray-200 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Ảnh to */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-950 mb-4 border border-amber-400/20 shadow-inner">
                <Image
                  src={
                    imgErrors[selectedPhoto.id]
                      ? selectedPhoto.fallbackSrc
                      : selectedPhoto.src
                  }
                  alt={selectedPhoto.caption}
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="500px"
                />
              </div>

              {/* Thông tin ảnh */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-amber-400 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedPhoto.date || "Đêm trăng đáng nhớ"}
                  </span>
                  {selectedPhoto.tag && (
                    <span className="flex items-center gap-1 bg-amber-400/20 border border-amber-400/30 px-2.5 py-0.5 rounded-full text-amber-200">
                      <Tag className="w-3 h-3" />
                      {selectedPhoto.tag}
                    </span>
                  )}
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-amber-100 font-poppins">
                  {selectedPhoto.caption}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
