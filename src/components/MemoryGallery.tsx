"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Camera, Sparkles, X, Calendar, Tag, Heart } from "lucide-react";
import { birthdayConfig, BirthdayPhoto } from "@/config/birthday";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function MemoryGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<BirthdayPhoto | null>(null);

  // Balanced natural rotation tilts for 6 Polaroid cards
  const cardTilts = [-4, 3, -3, 4, -4, 3];

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 60,
            scale: 0.88,
            rotation: cardTilts[index % cardTilts.length] * 1.5,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: cardTilts[index % cardTilts.length],
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="memories-gallery"
      ref={sectionRef}
      className="relative py-20 px-4 md:px-8 max-w-6xl mx-auto z-10"
    >
      {/* Section Header */}
      <div className="text-center mb-14 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/90 text-pink-600 font-semibold text-xs sm:text-sm mb-3 border border-pink-200 shadow-sm">
          <Camera className="w-4 h-4 text-pink-500" />
          <span>Những Khoảnh Khắc Ngọt Ngào</span>
        </div>

        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold font-poppins text-gray-800 mb-3 sm:mb-4">
          Bộ Sưu Tập <span className="text-pink-gradient">Kỷ Niệm Đẹp</span> 📸
        </h2>

        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-xl mx-auto font-quicksand">
          6 khoảnh khắc Thanh Hương thấy mình đẹp gái và chống cằm ^-^.
        </p>
      </div>

      {/* Polaroid Grid Layout: 3 columns x 2 rows (6 cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 items-stretch">
        {birthdayConfig.memoryPhotos.map((photo, index) => {
          const tilt = cardTilts[index % cardTilts.length];

          return (
            <div
              key={photo.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="relative group cursor-pointer"
              onClick={() => setSelectedPhoto(photo)}
            >
              {/* Polaroid Frame */}
              <div
                className="polaroid-card rounded-2xl bg-white border border-pink-100/80 shadow-[0_10px_30px_rgba(255,111,165,0.15)] transition-all duration-300 transform group-hover:rotate-0 group-hover:scale-105 group-hover:shadow-[0_20px_45px_rgba(255,111,165,0.3)] flex flex-col h-full"
                style={{ transform: `rotate(${tilt}deg)` }}
              >
                {/* Washi Tape Decor */}
                <div className="washi-tape" />

                {/* Photo Container */}
                <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-pink-50/50 mb-3 sm:mb-4">
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-700 group-hover:scale-108"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Hover overlay hint */}
                  <div className="absolute inset-0 bg-pink-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-3 py-1.5 rounded-full bg-white/90 text-pink-600 text-xs font-semibold shadow-md backdrop-blur-sm flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      Xem chi tiết
                    </span>
                  </div>
                </div>

                {/* Polaroid Bottom Caption */}
                <div className="px-1 sm:px-2 pb-1 sm:pb-2 flex flex-col justify-between flex-grow">
                  <p className="font-quicksand font-bold text-gray-800 text-sm sm:text-base mb-2 group-hover:text-pink-600 transition-colors">
                    {photo.caption}
                  </p>

                  <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-pink-50">
                    <span className="flex items-center gap-1 text-pink-400 font-medium text-[11px] sm:text-xs">
                      <Heart className="w-3.5 h-3.5 fill-pink-400" />
                      {photo.date || "Kỷ niệm"}
                    </span>
                    {photo.tag && (
                      <span className="px-2 py-0.5 rounded-md bg-pink-50 text-pink-500 font-medium text-[10px] sm:text-xs">
                        #{photo.tag}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-white rounded-3xl p-5 sm:p-6 shadow-2xl border border-pink-100 overflow-hidden"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-gray-100 hover:bg-pink-100 text-gray-600 hover:text-pink-600 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-pink-50 mb-4 shadow-inner">
                <Image
                  src={selectedPhoto.src}
                  alt={selectedPhoto.caption}
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="600px"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-pink-600 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    {selectedPhoto.date || "Kỷ niệm sinh nhật"}
                  </span>
                  {selectedPhoto.tag && (
                    <span className="flex items-center gap-1 bg-pink-100 px-2.5 py-1 rounded-full">
                      <Tag className="w-3 h-3" />
                      {selectedPhoto.tag}
                    </span>
                  )}
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-gray-800 font-poppins">
                  {selectedPhoto.caption}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
