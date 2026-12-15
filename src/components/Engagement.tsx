"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { engagementModels } from "@/data/services";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Engagement() {
  return (
    <section className="relative bg-mint py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Ways to work with us"
          title={
            <>
              Flexible engagement, <span className="text-accent-dark">your call</span>
            </>
          }
          text="Whether you need a finished product, an extended team, or an AI-powered head start — there's a model that fits how you work."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {engagementModels.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.14}>
              <motion.div
                whileHover={{ y: -10, rotate: i === 1 ? 0 : i === 0 ? -0.6 : 0.6 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className={`group relative flex h-full flex-col rounded-[2rem] p-9 ${
                  i === 1
                    ? "bg-deep text-white shadow-2xl shadow-deep/35"
                    : "border border-deep/10 bg-white shadow-xl shadow-deep/8"
                }`}
              >
                {i === 1 && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-black tracking-wide text-deep uppercase shadow-lg">
                    Most flexible
                  </span>
                )}
                <span
                  className={`grid size-14 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${
                    i === 1 ? "bg-accent/20 text-accent" : "bg-mint text-deep"
                  }`}
                >
                  <m.icon className="size-7" strokeWidth={1.9} />
                </span>
                <h3 className={`mt-6 text-2xl font-extrabold ${i === 1 ? "text-white" : "text-deep"}`}>
                  {m.title}
                </h3>
                <p className={`mt-3 flex-1 leading-relaxed ${i === 1 ? "text-white/70" : "text-grey"}`}>
                  {m.text}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {m.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-[15px] font-semibold">
                      <span
                        className={`grid size-5 place-items-center rounded-full ${
                          i === 1 ? "bg-accent text-deep" : "bg-accent/25 text-accent-dark"
                        }`}
                      >
                        <Check className="size-3" strokeWidth={3.2} />
                      </span>
                      <span className={i === 1 ? "text-white/85" : "text-deep"}>{p}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-8 inline-flex items-center gap-2 font-bold transition-all hover:gap-3.5 ${
                    i === 1 ? "text-accent" : "text-accent-dark"
                  }`}
                >
                  Discuss your needs <ArrowRight className="size-4.5" />
                </a>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
