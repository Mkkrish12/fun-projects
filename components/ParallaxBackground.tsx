"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function ParallaxBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [mounted, setMounted] = useState(false);

  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !containerRef.current) return;
    const el = containerRef.current;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set((e.clientX - centerX) / 10);
      mouseY.set((e.clientY - centerY) / 10);
    };

    el.addEventListener("mousemove", handleMouseMove);
    return () => el.removeEventListener("mousemove", handleMouseMove);
  }, [mounted, mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden
    >
      <motion.div
        className="absolute -inset-[50%] rounded-full opacity-30 dark:opacity-20"
        style={{
          background:
            "radial-gradient(circle at center, hsl(var(--primary) / 0.4) 0%, transparent 50%)",
          x,
          y,
        }}
      />
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 dark:opacity-10"
        style={{
          background:
            "radial-gradient(circle, hsl(262 83% 58% / 0.3) 0%, transparent 70%)",
          x,
          y,
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-20 dark:opacity-10"
        style={{
          background:
            "radial-gradient(circle, hsl(142 76% 36% / 0.25) 0%, transparent 70%)",
          x,
          y,
        }}
      />
    </div>
  );
}
