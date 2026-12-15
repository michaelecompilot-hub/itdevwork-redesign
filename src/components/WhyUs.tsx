"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Check, TerminalSquare } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const points = [
  {
    title: "Expert team of professionals",
    text: "Senior specialists across engineering, design, finance and support — under one roof.",
  },
  {
    title: "Flexible engagement models",
    text: "Project-based, team-as-a-service, or staff augmentation. Scale up or down as you grow.",
  },
  {
    title: "Proven track record",
    text: "From websites and web apps to cloud operations — delivered, tested and supported.",
  },
  {
    title: "Client-centric approach",
    text: "We start from your goals and workflows, not from a template. Strategy first, then build.",
  },
];

const bars = [
  { label: "Delivery speed", value: 92 },
  { label: "Quality engineering", value: 96 },
  { label: "Client satisfaction", value: 98 },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="relative scroll-mt-20 overflow-hidden bg-white py-28">
      <div
        className="absolute top-24 -left-32 size-96 rounded-full bg-mint blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Copy + checklist */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="Why choose us"
              title={
                <>
                  Strategy, creativity &amp;{" "}
                  <span className="text-accent-dark">technical excellence</span>
                </>
              }
              text="We combine strategy, creativity, and technical excellence — leveraging the power of advanced AI — to deliver solutions that drive real business impact."
            />

            <ul className="mt-10 space-y-5">
              {points.map((p, i) => (
                <motion.li
                  key={p.title}
                  initial={{ opacity: 0, x: -32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex gap-4"
                >
                  <motion.span
                    initial={{ scale: 0, rotate: -30 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.15 + i * 0.12 }}
                    className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-accent text-deep shadow-md shadow-accent/40 transition-transform group-hover:scale-110"
                  >
                    <Check className="size-4.5" strokeWidth={3} />
                  </motion.span>
                  <span>
                    <strong className="block text-lg text-deep">{p.title}</strong>
                    <span className="mt-0.5 block leading-relaxed text-grey">{p.text}</span>
                  </span>
                </motion.li>
              ))}
            </ul>

            <Reveal delay={0.3} className="mt-10">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 rounded-full bg-deep px-8 py-4 font-bold text-white shadow-xl shadow-deep/25 transition-colors hover:bg-pine"
              >
                Work with us <ArrowRight className="size-5 text-accent" />
              </motion.a>
            </Reveal>
          </div>

          {/* Visual panel — animated capability bars + AI terminal */}
          <Reveal delay={0.15} y={40}>
            <div className="relative">
              <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-mint via-white to-accent/20" aria-hidden />
              <div className="relative overflow-hidden rounded-[2rem] border border-deep/10 bg-white shadow-2xl shadow-deep/15">
                <div className="relative h-52 sm:h-64">
                  <Image
                    src="/images/why-us-team.jpg"
                    alt="The ITDevWork team collaborating around a table with laptops"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                    aria-hidden
                  />
                  <p className="absolute bottom-4 left-6 text-sm font-bold text-white">
                    The team behind your transformation
                  </p>
                </div>
                <div className="p-8 pt-7">
                <div className="flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-2xl bg-deep text-accent">
                    <Bot className="size-6" />
                  </span>
                  <div>
                    <p className="font-extrabold text-deep">AI-powered delivery</p>
                    <p className="text-sm text-grey">Advanced AI, senior-engineer supervised</p>
                  </div>
                </div>

                <div className="mt-8 space-y-5">
                  {bars.map((b, i) => (
                    <div key={b.label}>
                      <div className="mb-1.5 flex justify-between text-sm font-bold text-deep">
                        <span>{b.label}</span>
                        <span className="text-accent-dark">{b.value}%</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-mint">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-pine via-deep to-accent"
                          initial={{ width: "0%" }}
                          whileInView={{ width: `${b.value}%` }}
                          viewport={{ once: true, margin: "-40px" }}
                          transition={{ duration: 1.2, delay: 0.3 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl bg-night p-5 font-mono text-[13px] leading-relaxed text-white/80">
                  <p className="flex items-center gap-2 text-accent">
                    <TerminalSquare className="size-4" /> delivery.log
                  </p>
                  <p className="mt-3">
                    <span className="text-white/40">$</span> itdevwork ship --strategy --design
                    --build
                  </p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.1, duration: 0.5 }}
                  >
                    <span className="text-accent">✓</span> deployed —{" "}
                    <span className="text-white/40">tested, supported, scaling</span>
                    <span className="animate-pulse">▍</span>
                  </motion.p>
                </div>
                </div>
              </div>

              <div className="animate-float absolute -right-4 -bottom-6 rounded-2xl bg-accent px-5 py-3.5 font-extrabold text-deep shadow-xl shadow-accent/40 sm:-right-6">
                16 services · one team
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
