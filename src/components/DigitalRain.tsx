"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { THEME_CHANGE_EVENT } from "../lib/theme";

const CHARACTERS = "アカサタナハマヤラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const FONT_SIZE = 16;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type Drop = {
  y: number;
  speed: number;
};

const subscribeToTheme = (onThemeChange: () => void) => {
  window.addEventListener(THEME_CHANGE_EVENT, onThemeChange);
  return () => window.removeEventListener(THEME_CHANGE_EVENT, onThemeChange);
};

const getThemeSnapshot = () =>
  document.documentElement.classList.contains("dark");

const getServerThemeSnapshot = () => false;

const subscribeToMotionPreference = (onPreferenceChange: () => void) => {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", onPreferenceChange);
  return () =>
    mediaQuery.removeEventListener("change", onPreferenceChange);
};

const getMotionPreferenceSnapshot = () =>
  window.matchMedia(REDUCED_MOTION_QUERY).matches;

const getServerMotionPreferenceSnapshot = () => true;

const DigitalRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreferenceSnapshot,
    getServerMotionPreferenceSnapshot,
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!isDark || prefersReducedMotion || !canvas || !context) {
      return;
    }

    let width = 0;
    let height = 0;
    let drops: Drop[] = [];
    let animationFrame: number | null = null;

    const resizeCanvas = () => {
      const pixelRatio = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.font = `${FONT_SIZE}px monospace`;
      context.textBaseline = "top";

      const columns = Math.ceil(width / FONT_SIZE);
      drops = Array.from({ length: columns }, () => ({
        y: Math.random() * height,
        speed: Math.random() * 1.2 + 0.6,
      }));
    };

    const stopAnimation = () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    };

    const animate = () => {
      animationFrame = null;

      if (document.visibilityState !== "visible") {
        return;
      }

      context.clearRect(0, 0, width, height);
      context.fillStyle = "rgba(34, 211, 238, 0.16)";

      drops.forEach((drop, column) => {
        const character =
          CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
        context.fillText(character, column * FONT_SIZE, drop.y);
        drop.y += drop.speed;

        if (drop.y > height && Math.random() > 0.975) {
          drop.y = 0;
        }
      });

      animationFrame = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (animationFrame === null && document.visibilityState === "visible") {
        animationFrame = window.requestAnimationFrame(animate);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        stopAnimation();
      } else {
        startAnimation();
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    startAnimation();

    return () => {
      stopAnimation();
      context.clearRect(0, 0, width, height);
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isDark, prefersReducedMotion]);

  if (!isDark) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[-1] h-full w-full"
    />
  );
};

export default DigitalRain;
