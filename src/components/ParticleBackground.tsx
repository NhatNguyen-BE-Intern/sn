"use client";

import React, { useCallback } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine, ISourceOptions } from "@tsparticles/engine";

export default function ParticleBackground() {
  const customInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  const options: ISourceOptions = {
    background: {
      color: {
        value: "transparent",
      },
    },
    fpsLimit: 60,
    particles: {
      number: {
        value: 26,
        density: {
          enable: true,
          width: 900,
          height: 900,
        },
      },
      color: {
        value: ["#FF8EB7", "#FFB6C1", "#FFF0F5", "#F7C948", "#FFE4E1"],
      },
      shape: {
        type: ["circle", "heart"],
      },
      opacity: {
        value: { min: 0.25, max: 0.7 },
        animation: {
          enable: true,
          speed: 0.8,
          sync: false,
        },
      },
      size: {
        value: { min: 3, max: 8 },
        animation: {
          enable: true,
          speed: 1.5,
          sync: false,
        },
      },
      move: {
        enable: true,
        speed: { min: 0.5, max: 1.4 },
        direction: "top",
        random: true,
        straight: false,
        outModes: {
          default: "out",
          bottom: "out",
          top: "out",
        },
      },
      wobble: {
        enable: true,
        distance: 10,
        speed: 2,
      },
    },
    interactivity: {
      detectsOn: "window",
      events: {
        onHover: {
          enable: true,
          mode: "bubble",
        },
      },
      modes: {
        bubble: {
          distance: 150,
          size: 10,
          duration: 2,
          opacity: 0.8,
        },
      },
    },
    detectRetina: true,
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <ParticlesProvider init={customInit}>
        <Particles id="tsparticles" options={options} />
      </ParticlesProvider>
    </div>
  );
}
