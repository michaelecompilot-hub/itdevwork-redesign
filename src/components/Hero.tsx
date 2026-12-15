"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Bot, CheckCircle2, CloudCog, Sparkles } from "lucide-react";
import type { MouseEvent } from "react";

const headline = ["Enabling", "Digital", "Transformations"];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const word = {
  hidden: { opacity: 0, y: 44, rotateX: 65 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  const orbX = useTransform(sx, [-0.5, 0.5], [-30, 30]);
  const orbY = useTransform(sy, [-0.5, 0.5], [-22, 22]);
  const cardRotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const cardRotateY = useTransform(sx, [-0.5, 0.5], [-9, 9]);

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      onMouseMove={onMouseMove}
      className="relative overflow-hidden bg-night text-white"
      style={{
        backgroundImage: "linear-gradient(300deg, #000000 38%, #004747 100%)",
      }}
    >
      {/* Texture + ambient orbs (parallax with mouse) */}
      <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]" />
      <motion.div style={{ x: orbX, y: orbY }} className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="animate-pulse-soft absolute -top-32 right-[8%] size-[420px] rounded-full bg-accent/25 blur-[130px]" />
        <div className="absolute bottom-[-160px] left-[-80px] size-[380px] rounded-full bg-pine/60 blur-[120px]" />
        <div className="absolute top-1/3 left-1/3 size-64 rounded-full bg-teal-300/10 blur-[90px]" />
      </motion.div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 pt-40 pb-24 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-48">
        {/* Copy */}
        <div>
          <motion.div {...fadeUp(0.05)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-[13px] font-bold text-accent">
              <Sparkles className="size-3.5" />
              Strategy · Build · Support · Grow
            </span>
          </motion.div>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-7 text-[2.9rem] leading-[1.04] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-[4.4rem]"
            style={{ perspective: 800 }}
          >
            {headline.map((w, i) => (
              <motion.span
                key={w}
                variants={word}
                className={`mr-[0.26em] inline-block last:mr-0 ${
                  i === 1 ? "text-shine animate-shine" : i === 2 ? "text-accent" : ""
                }`}
              >
                {w}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            {...fadeUp(0.55)}
            className="mt-7 max-w-xl text-lg leading-relaxed text-white/72 sm:text-xl"
          >
            Crafting clever digital solutions that drive growth. From strategy to execution, we
            transform your vision into reality with cutting-edge technology and proven expertise.
          </motion.p>

          <motion.div {...fadeUp(0.68)} className="mt-10 flex flex-wrap items-center gap-4">
            <motion.span whileHover={{ scale: 1.045 }} whileTap={{ scale: 0.97 }}>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-8 py-4 text-base font-bold text-deep shadow-xl shadow-accent/30 transition-colors hover:bg-accent-dark hover:text-white"
              >
                Start your project
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.span>
            <motion.span whileHover={{ scale: 1.045 }} whileTap={{ scale: 0.97 }}>
              <a
                href="#services"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/30 px-8 py-4 text-base font-bold backdrop-blur transition-colors hover:border-accent hover:text-accent"
              >
                Explore services
                <ArrowDown className="size-5" />
              </a>
            </motion.span>
          </motion.div>

          <motion.ul
            {...fadeUp(0.82)}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-semibold text-white/60"
          >
            {["Expert team of professionals", "Flexible engagement models", "AI-powered delivery"].map(
              (t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-accent" /> {t}
                </li>
              ),
            )}
          </motion.ul>
        </div>

        {/* Visual — floating delivery dashboard card with mouse tilt */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[520px]"
          style={{ perspective: 1000 }}
        >
          <motion.div
            style={{ rotateX: cardRotateX, rotateY: cardRotateY, transformStyle: "preserve-3d" }}
            className="relative"
          >
            <div className="animate-float-slow relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.07] shadow-2xl shadow-black/50 backdrop-blur-xl">
              {/* Window chrome */}
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
                <span className="size-3 rounded-full bg-[#ff5f57]" />
                <span className="size-3 rounded-full bg-peach" />
                <span className="size-3 rounded-full bg-accent" />
                <span className="ml-3 text-xs font-semibold text-white/50">
                  itdevwork — project.delivery
                </span>
              </div>
              <div className="space-y-4 p-6">
                <div className="flex items-center justify-between">
                  <p className="font-bold">Your digital transformation</p>
                  <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-bold text-accent">
                    In progress
                  </span>
                </div>
                {[
                  ["Strategy & design", "100%", 100],
                  ["Development", "86%", 86],
                  ["Automation & AI", "72%", 72],
                  ["Launch & support", "64%", 64],
                ].map(([label, pct, val], i) => (
                  <div key={label as string}>
                    <div className="mb-1.5 flex justify-between text-[13px] font-semibold text-white/65">
                      <span>{label}</span>
                      <span className="text-accent">{pct}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-accent to-teal-200"
                        initial={{ width: "0%" }}
                        animate={{ width: `${val}%` }}
                        transition={{ duration: 1.3, delay: 0.9 + i * 0.18, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
                <div className="flex flex-wrap gap-2 pt-2">
                  {["next.js", "ai workflows", "cloud", "qa"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating chips */}
            <div
              className="animate-float absolute top-28 -left-3 flex items-center gap-2.5 rounded-2xl border border-white/15 bg-deep/90 px-4 py-3 shadow-xl backdrop-blur sm:-left-9"
              style={{ transform: "translateZ(60px)" }}
            >
              <span className="grid size-9 place-items-center rounded-xl bg-accent/20 text-accent">
                <Bot className="size-5" />
              </span>
              <span className="text-sm leading-tight font-bold">
                AI-assisted
                <span className="block text-xs font-medium text-white/55">builds & workflows</span>
              </span>
            </div>
            <div
              className="animate-float absolute -right-3 -bottom-6 flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white px-4 py-3 text-deep shadow-xl sm:-right-8"
              style={{ transform: "translateZ(60px)", animationDelay: "1.4s" }}
            >
              <span className="grid size-9 place-items-center rounded-xl bg-mint text-pine">
                <CloudCog className="size-5" />
              </span>
              <span className="text-sm leading-tight font-bold">
                16 services
                <span className="block text-xs font-medium text-grey">one dedicated team</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="relative mx-auto mb-10 flex w-fit flex-col items-center gap-2 text-xs font-bold tracking-[0.25em] text-white/45 uppercase transition-colors hover:text-accent"
        aria-label="Scroll to services"
      >
        Scroll
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="size-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
