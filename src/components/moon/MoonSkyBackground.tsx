"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function MoonSkyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // 1. Tạo các ngôi sao lấp lánh (Twinkling Stars)
    interface Star {
      x: number;
      y: number;
      radius: number;
      alpha: number;
      twinkleSpeed: number;
      color: string;
    }
    const starCount = Math.floor((width * height) / 4500);
    const stars: Star[] = [];
    const starColors = ["#FFFFFF", "#FFF9E6", "#FFE6A3", "#CDE8FF", "#FFE0EC"];

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.8 + 0.2,
        twinkleSpeed: (Math.random() * 0.02 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
        color: starColors[Math.floor(Math.random() * starColors.length)],
      });
    }

    // 2. Sao băng (Shooting Stars)
    interface ShootingStar {
      x: number;
      y: number;
      length: number;
      speed: number;
      angle: number;
      alpha: number;
      decay: number;
      size: number;
    }
    const shootingStars: ShootingStar[] = [];

    const spawnShootingStar = () => {
      if (Math.random() < 0.035 && shootingStars.length < 3) {
        shootingStars.push({
          x: Math.random() * width * 0.8 + width * 0.1,
          y: Math.random() * (height * 0.4),
          length: Math.random() * 80 + 50,
          speed: Math.random() * 10 + 12,
          angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2,
          alpha: 1,
          decay: Math.random() * 0.02 + 0.015,
          size: Math.random() * 1.8 + 1,
        });
      }
    };

    // 3. Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Vẽ các ngôi sao
      stars.forEach((star) => {
        star.alpha += star.twinkleSpeed;
        if (star.alpha > 0.95 || star.alpha < 0.2) {
          star.twinkleSpeed = -star.twinkleSpeed;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0.1, Math.min(1, star.alpha));
        ctx.fillStyle = star.color;
        ctx.shadowColor = star.color;
        ctx.shadowBlur = star.radius > 1.2 ? 6 : 0;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Spawn & vẽ sao băng
      spawnShootingStar();
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.x += Math.cos(ss.angle) * ss.speed;
        ss.y += Math.sin(ss.angle) * ss.speed;
        ss.alpha -= ss.decay;

        if (ss.alpha <= 0 || ss.x > width + 100 || ss.y > height + 100) {
          shootingStars.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, ss.alpha);
        const grad = ctx.createLinearGradient(
          ss.x,
          ss.y,
          ss.x - Math.cos(ss.angle) * ss.length,
          ss.y - Math.sin(ss.angle) * ss.length
        );
        grad.addColorStop(0, "rgba(255, 255, 255, 1)");
        grad.addColorStop(0.3, "rgba(255, 220, 150, 0.8)");
        grad.addColorStop(1, "rgba(255, 200, 100, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = ss.size;
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(
          ss.x - Math.cos(ss.angle) * ss.length,
          ss.y - Math.sin(ss.angle) * ss.length
        );
        ctx.stroke();

        // Đầu sao băng sáng lóa
        ctx.fillStyle = "#FFFFFF";
        ctx.shadowColor = "#FFD700";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(ss.x, ss.y, ss.size * 1.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {/* Background Gradient đêm sâu thẳm */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050716] via-[#090e29] to-[#040612]" />

      {/* Ánh sáng tinh vân huyền ảo (Nebula Glows) */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[140px]" />
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[160px]" />
      <div className="absolute bottom-10 right-10 w-[700px] h-[700px] bg-purple-900/15 rounded-full blur-[180px]" />

      {/* Canvas sao lấp lánh & sao băng */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* 🌙 MẶT TRĂNG KHUYẾT 3/4 (3/4 Crescent Moon) TỎA SÁNG RỰC RỠ */}
      <div className="absolute top-10 right-6 sm:top-14 sm:right-16 md:right-28 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-48 md:h-48"
        >
          {/* Hào quang ánh trăng tỏa rộng (Moon Radial Aura) */}
          <div className="absolute -inset-10 sm:-inset-16 bg-gradient-to-r from-amber-200/20 via-yellow-100/15 to-transparent rounded-full blur-3xl animate-pulse" />
          <div className="absolute -inset-4 sm:-inset-8 bg-amber-300/25 rounded-full blur-xl" />

          {/* Hình khối mặt trăng khuyết 3/4 nghệ thuật */}
          <div className="relative w-full h-full rounded-full shadow-[0_0_60px_rgba(254,240,138,0.7),_inset_-12px_-12px_24px_rgba(0,0,0,0.4)] overflow-hidden bg-gradient-to-tr from-amber-100 via-amber-200 to-yellow-50">
            {/* Vân bề mặt mặt trăng (Craters) */}
            <div className="absolute top-4 left-6 w-5 h-5 rounded-full bg-amber-300/30 blur-[1px]" />
            <div className="absolute top-12 left-10 w-8 h-8 rounded-full bg-amber-300/25 blur-[1px]" />
            <div className="absolute bottom-6 left-8 w-6 h-6 rounded-full bg-amber-400/20 blur-[1px]" />
            <div className="absolute top-8 right-14 w-4 h-4 rounded-full bg-amber-300/30 blur-[1px]" />

            {/* Bóng khuyết 3/4 tạo độ cong tự nhiên */}
            <div className="absolute top-0 right-0 w-[55%] h-full bg-gradient-to-l from-[#060818]/90 via-[#060818]/60 to-transparent rounded-l-full" />
          </div>

          {/* Vầng mây mỏng lướt qua mặt trăng */}
          <motion.div
            animate={{ x: [-20, 20, -20] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 -left-6 w-40 h-8 bg-white/10 rounded-full blur-md"
          />
        </motion.div>
      </div>
    </div>
  );
}
