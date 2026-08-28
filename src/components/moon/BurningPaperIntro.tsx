"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

interface BurningPaperIntroProps {
  onComplete: () => void;
}

export default function BurningPaperIntro({ onComplete }: BurningPaperIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isBurning, setIsBurning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Tự động bắt đầu hiệu ứng cháy sau 1.4s
    const startTimer = setTimeout(() => {
      setIsBurning(true);
    }, 1400);

    return () => clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (!isBurning) return;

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

    const centerX = width / 2;
    const centerY = height / 2;
    const maxRadius = Math.sqrt(centerX * centerX + centerY * centerY) * 1.25;

    let radius = 0;
    const burnSpeed = Math.max(12, maxRadius / 80);

    // Danh sách các hạt than hồng / tia lửa (sparks)
    interface Spark {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      color: string;
      decay: number;
    }
    const sparks: Spark[] = [];
    const sparkColors = ["#FF4500", "#FF8C00", "#FFD700", "#FFF8DC", "#FF2200"];

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      radius += burnSpeed;

      // 1. Vẽ lớp màn giấy tối màu
      ctx.save();
      ctx.fillStyle = "#0c0d18";
      ctx.fillRect(0, 0, width, height);

      // 2. Cắt lỗ cháy dần từ tâm (Destination-Out)
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      // Tạo đường viền cháy hữu cơ (organic burn contour) bằng sóng sin
      const points = 72;
      for (let i = 0; i <= points; i++) {
        const angle = (i / points) * Math.PI * 2;
        const noise = Math.sin(angle * 7 + radius * 0.08) * 18 + Math.cos(angle * 13 + radius * 0.05) * 10;
        const r = Math.max(0, radius + noise);
        const x = centerX + Math.cos(angle) * r;
        const y = centerY + Math.sin(angle) * r;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 3. Vẽ viền lửa cháy rực (Glowing Fiery Edge)
      if (radius < maxRadius + 100) {
        ctx.save();
        ctx.beginPath();
        const edgePoints = 72;
        for (let i = 0; i <= edgePoints; i++) {
          const angle = (i / edgePoints) * Math.PI * 2;
          const noise = Math.sin(angle * 7 + radius * 0.08) * 18 + Math.cos(angle * 13 + radius * 0.05) * 10;
          const r = Math.max(0, radius + noise);
          const x = centerX + Math.cos(angle) * r;
          const y = centerY + Math.sin(angle) * r;

          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = "rgba(255, 120, 20, 0.85)";
        ctx.lineWidth = 14;
        ctx.shadowColor = "#FF5500";
        ctx.shadowBlur = 24;
        ctx.stroke();

        ctx.strokeStyle = "rgba(255, 230, 100, 0.95)";
        ctx.lineWidth = 4;
        ctx.shadowColor = "#FFD700";
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.restore();

        // 4. Sinh thêm tia lửa cháy (Sparks & Embers)
        for (let j = 0; j < 12; j++) {
          const angle = Math.random() * Math.PI * 2;
          const noise = Math.sin(angle * 7 + radius * 0.08) * 18;
          const r = Math.max(0, radius + noise + (Math.random() * 10 - 5));
          const spawnX = centerX + Math.cos(angle) * r;
          const spawnY = centerY + Math.sin(angle) * r;

          sparks.push({
            x: spawnX,
            y: spawnY,
            vx: (Math.random() - 0.5) * 4 + Math.cos(angle) * 2,
            vy: -Math.random() * 4 - 1.5,
            size: Math.random() * 3.5 + 1.5,
            alpha: 1,
            color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
            decay: Math.random() * 0.03 + 0.015,
          });
        }
      }

      // 5. Cập nhật và vẽ các tia lửa
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;
        s.size *= 0.98;

        if (s.alpha <= 0 || s.size <= 0.3) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Kiểm tra khi hoàn thành cháy hết màn hình
      if (radius > maxRadius + 120 && sparks.length === 0) {
        setIsFinished(true);
        onComplete();
        return;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [isBurning, onComplete]);

  if (isFinished) return null;

  return (
    <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden flex items-center justify-center">
      {/* Canvas vẽ hiệu ứng giấy cháy */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Chữ "Moon" xuất hiện lấp lánh ban đầu */}
      <AnimatePresence>
        {!isBurning && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.2, filter: "blur(8px)" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 text-center flex flex-col items-center select-none pointer-events-auto"
          >
            <motion.div
              animate={{
                textShadow: [
                  "0 0 20px rgba(251,191,36,0.6), 0 0 40px rgba(245,158,11,0.4)",
                  "0 0 35px rgba(251,191,36,0.9), 0 0 60px rgba(245,158,11,0.7)",
                  "0 0 20px rgba(251,191,36,0.6), 0 0 40px rgba(245,158,11,0.4)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="font-dancing text-7xl sm:text-9xl md:text-[130px] font-bold text-transparent bg-clip-text bg-gradient-to-tr from-amber-200 via-amber-400 to-yellow-100 tracking-wider py-2"
            >
              Moon
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex items-center gap-2 text-amber-200/90 font-quicksand text-sm sm:text-base tracking-widest uppercase font-semibold"
            >
              <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
              <span>Chạm ngõ thế giới ánh trăng</span>
              <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nút Bỏ qua nhanh nếu không muốn chờ */}
      <button
        onClick={() => {
          setIsFinished(true);
          onComplete();
        }}
        className="pointer-events-auto absolute bottom-6 right-6 px-4 py-2 rounded-full bg-black/40 hover:bg-black/60 text-amber-300 text-xs font-semibold backdrop-blur-sm border border-amber-500/20 transition-all cursor-pointer"
      >
        Bỏ qua ⏩
      </button>
    </div>
  );
}
