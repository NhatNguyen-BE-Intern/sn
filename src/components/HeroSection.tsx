"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Sparkles, Heart, ChevronDown, Cake, Star } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";

export default function HeroSection() {
  const greetingText = birthdayConfig.hero.greeting; // "Happy Birthday"
  const nameText = birthdayConfig.recipient.name;

  // Stagger animation container
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.2,
      },
    },
  };

  const letterVariants: Variants = {
    hidden: { opacity: 0, y: 30, rotateX: 50 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  // 6 Hero Photos: 3 on the Left, 3 on the Right
  const heroPhotos = birthdayConfig.heroPhotos.slice(0, 6);

  // Position configurations: 3 Left, 3 Right
  const photoPositions = [
    // 1. Top Left
    {
      top: "7%",
      left: "3%",
      rotate: -6,
      scale: 0.95,
      zIndex: 10,
      animClass: "animate-float-1",
      delay: 0.1,
    },
    // 2. Mid Left
    {
      top: "40%",
      left: "1.5%",
      rotate: 5,
      scale: 0.9,
      zIndex: 12,
      animClass: "animate-float-2",
      delay: 0.3,
    },
    // 3. Bottom Left
    {
      bottom: "7%",
      left: "3.5%",
      rotate: -5,
      scale: 0.95,
      zIndex: 11,
      animClass: "animate-float-3",
      delay: 0.5,
    },
    // 4. Top Right
    {
      top: "7%",
      right: "3%",
      rotate: 6,
      scale: 0.95,
      zIndex: 10,
      animClass: "animate-float-4",
      delay: 0.2,
    },
    // 5. Mid Right
    {
      top: "40%",
      right: "1.5%",
      rotate: -5,
      scale: 0.9,
      zIndex: 12,
      animClass: "animate-float-5",
      delay: 0.4,
    },
    // 6. Bottom Right
    {
      bottom: "7%",
      right: "3.5%",
      rotate: 5,
      scale: 0.95,
      zIndex: 11,
      animClass: "animate-float-1",
      delay: 0.6,
    },
  ];

  return (
    <section className="relative min-h-[95vh] flex flex-col items-center justify-center text-center px-4 py-12 md:py-16 overflow-hidden">
      {/* Decorative Center Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] md:w-[650px] h-[350px] sm:h-[500px] md:h-[650px] bg-gradient-to-tr from-pink-300/30 via-rose-200/20 to-amber-200/30 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Floating Photo Cards (Desktop / Tablet view: 3 Left, 3 Right) */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden max-w-[1400px] mx-auto">
        {heroPhotos.map((photo, index) => {
          const pos = photoPositions[index] || photoPositions[0];
          return (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.6, y: 40 }}
              animate={{ opacity: 0.95, scale: pos.scale, y: 0 }}
              transition={{ duration: 0.9, delay: pos.delay, ease: "easeOut" }}
              style={{
                position: "absolute",
                top: pos.top,
                bottom: (pos as { bottom?: string }).bottom,
                left: (pos as { left?: string }).left,
                right: (pos as { right?: string }).right,
                transform: `rotate(${pos.rotate}deg)`,
                zIndex: pos.zIndex,
              }}
              className={`${pos.animClass} pointer-events-auto transition-all hover:scale-110 hover:z-30 hover:rotate-0 cursor-pointer duration-300`}
            >
              <div className="polaroid-card w-38 xl:w-44 rounded-xl border border-pink-100 shadow-xl bg-white group">
                <div className="washi-tape" />
                <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-pink-50 mb-2">
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="200px"
                    priority
                  />
                </div>
                <p className="text-[11px] font-medium text-gray-600 truncate font-quicksand text-center">
                  {photo.caption}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Center Content Area */}
      <div className="relative z-20 max-w-2xl mx-auto flex flex-col items-center w-full">
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white/85 backdrop-blur-md border border-pink-200 shadow-sm text-pink-600 font-semibold text-xs sm:text-sm mb-5"
        >
          <Cake className="w-4 h-4 text-pink-500 animate-bounce" />
          <span>{birthdayConfig.recipient.birthDate}</span>
          <span className="text-pink-300">•</span>
          <span className="text-amber-600 flex items-center gap-1 font-medium">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {birthdayConfig.recipient.ageBadge}
          </span>
        </motion.div>

        {/* Animated Greeting "Happy Birthday" */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap justify-center items-center gap-x-2 sm:gap-x-3 gap-y-1 mb-1"
        >
          {greetingText.split(" ").map((word, wordIdx) => (
            <span key={wordIdx} className="inline-flex">
              {word.split("").map((char, charIdx) => (
                <motion.span
                  key={charIdx}
                  variants={letterVariants}
                  className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight font-poppins text-pink-gradient drop-shadow-sm"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          ))}
        </motion.div>

        {/* Animated Name in Cursive Font */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
          className="relative my-2 sm:my-3"
        >
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold font-dancing text-gold-gradient tracking-wide px-2 sm:px-4 py-1 sm:py-2 drop-shadow-md">
            {nameText}
          </h1>

          {/* Cute sparkle decor */}
          <motion.div
            animate={{ rotate: [0, 180, 360], scale: [1, 1.2, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="absolute -top-3 -right-3 sm:-right-4 text-amber-400 pointer-events-none"
          >
            <Sparkles className="w-6 h-6 sm:w-8 sm:h-8" />
          </motion.div>
          <motion.div
            animate={{ rotate: [360, 180, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-2 -left-3 sm:-left-4 text-pink-400 pointer-events-none"
          >
            <Heart className="w-5 h-5 sm:w-7 sm:h-7 fill-pink-400" />
          </motion.div>
        </motion.div>

        {/* Subtitle Message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-sm sm:text-base md:text-lg text-gray-700 max-w-xl font-medium leading-relaxed mt-2 sm:mt-4 mb-6 sm:mb-8 font-quicksand bg-white/55 backdrop-blur-sm p-4 sm:p-5 rounded-2xl border border-white/70 shadow-sm mx-2"
        >
          {birthdayConfig.hero.subtitle}
        </motion.p>

        {/* Mobile Photo Carousel (Visible on mobile/tablet) */}
        <div className="lg:hidden w-full mb-6 overflow-x-auto pb-3 pt-1 px-2 flex gap-3 no-scrollbar snap-x">
          {heroPhotos.map((photo) => (
            <div
              key={photo.id}
              className="flex-shrink-0 w-32 sm:w-36 polaroid-card rounded-xl border border-pink-100 shadow-md bg-white snap-center"
            >
              <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-pink-50 mb-1.5">
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="150px"
                />
              </div>
              <p className="text-[10px] text-gray-600 truncate font-quicksand text-center font-medium">
                {photo.caption}
              </p>
            </div>
          ))}
        </div>

        {/* Scroll down action button */}
        <motion.a
          href="#memories-gallery"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          whileHover={{ y: 3 }}
          className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white/90 hover:bg-white text-pink-600 font-semibold text-xs sm:text-sm shadow-md border border-pink-200 backdrop-blur-md transition-all cursor-pointer group"
        >
          <span>{birthdayConfig.hero.scrollHint}</span>
          <ChevronDown className="w-4 h-4 text-pink-500 group-hover:translate-y-1 transition-transform" />
        </motion.a>
      </div>
    </section>
  );
}
