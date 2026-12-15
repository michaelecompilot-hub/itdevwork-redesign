"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Compass, DraftingCompass, Hammer, TrendingUp } from "lucide-react";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    icon: Compass,
    num: "01",
    title: "Discover",
    text: "We dig into goals, users and workflows. Strategy first — so what we build actually moves your business.",
  },
  {
    icon: DraftingCompass,
    num: "02",
    title: "Design",
    text: "Creative, on-brand designs and prototypes you can click through before a line of code is written.",
  },
  {
    icon: Hammer,
    num: "03",
    title: "Build",
    text: "Clean code, thorough QA and AI-accelerated workflows — supervised by senior engineers at every step.",
  },
  {
    icon: TrendingUp,
    num: "04",
    title: "Launch & Scale",
    text: "Deployment, automation and ongoing support. We stay with you as you grow, patch, scale and optimise.",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });

  return (
    <section id="process" className="relative scroll-mt-20 overflow-hidden bg-deep py-28 text-white">
      <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" aria-hidden />
      <div className="absolute -bottom-40 left-1/2 size-[560px] -translate-x-1/2 rounded-full bg-accent/12 blur-[150px]" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          dark
          eyebrow="How we work"
          title={
            <>
              From idea to impact, <span className="text-accent">in four steps</span>
            </>
          }
          text="A proven path from strategy to execution — transparent at every stage, powered by advanced AI and senior expertise."
        />

        <div ref={ref} className="relative mt-20">
          {/* Progress line (desktop horizontal, mobile vertical) */}
          <div className="absolute top-0 bottom-0 left-6 w-[3px] rounded-full bg-white/12 lg:top-8 lg:right-0 lg:bottom-auto lg:left-0 lg:h-[3px] lg:w-auto" aria-hidden>
            {/* Vertical progress (mobile) */}
            <motion.div
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-accent to-teal-200 lg:hidden"
              style={{ scaleY: lineScale }}
            />
            {/* Horizontal progress (desktop) */}
            <motion.div
              className="hidden h-full w-full origin-left rounded-full bg-gradient-to-r from-accent to-teal-200 lg:block"
              style={{ scaleX: lineScale }}
            />
          </div>

          <div className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 44 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{ duration: 0.7, delay: i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-20 lg:pl-0 lg:pt-0"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.2 + i * 0.14 }}
                  className="absolute top-0 left-0 grid size-12 place-items-center rounded-2xl bg-accent text-deep shadow-lg shadow-accent/40 lg:relative lg:size-16"
                >
                  <s.icon className="size-6 lg:size-7" strokeWidth={2} />
                </motion.span>

                <p className="mt-2 text-sm font-black tracking-[0.3em] text-accent/70 lg:mt-8">
                  {s.num}
                </p>
                <h3 className="mt-2 text-2xl font-extrabold">{s.title}</h3>
                <p className="mt-3 max-w-xs leading-relaxed text-white/65">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
