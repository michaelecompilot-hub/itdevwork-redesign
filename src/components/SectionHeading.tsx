"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  dark?: boolean;
  align?: "center" | "left";
}

export default function SectionHeading({
  eyebrow,
  title,
  text,
  dark = false,
  align = "center",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      <Reveal>
        <span
          className={`inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.22em] uppercase ${
            dark ? "text-accent" : "text-deep"
          }`}
        >
          <motion.span
            className={`h-[2px] bg-accent ${dark ? "" : ""}`}
            initial={{ width: 0 }}
            whileInView={{ width: 36 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          />
          {eyebrow}
          {centered && (
            <motion.span
              className="h-[2px] bg-accent"
              initial={{ width: 0 }}
              whileInView={{ width: 36 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            />
          )}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={`mt-5 text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl ${
            dark ? "text-white" : "text-deep"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {text && (
        <Reveal delay={0.16}>
          <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : "text-grey"}`}>
            {text}
          </p>
        </Reveal>
      )}
    </div>
  );
}
