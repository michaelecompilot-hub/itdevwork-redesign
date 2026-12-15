"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Rocket, Sparkles, Workflow } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const cards = [
  {
    icon: Rocket,
    slug: "ai-vibe-coded-for-founders",
    title: "AI Vibe Code for Founders",
    text: "Idea in your head, product in the world. We pair founders with senior engineers to turn AI-assisted prototypes into production businesses.",
    cta: "Build your MVP",
  },
  {
    icon: Sparkles,
    slug: "ai-generated-sites-assistance",
    title: "AI-Generated Site Assistance",
    text: "Already generated a site with AI? We audit, polish, customise and develop it further into a functional solution your business can run on.",
    cta: "Fix & extend my site",
  },
  {
    icon: Workflow,
    slug: "automation",
    title: "Automation & AI Workflows",
    text: "Smart workflows, zero friction. We automate the repetitive work so your team focuses on the high-value activities that grow revenue.",
    cta: "Automate my workflow",
  },
];

export default function AiSpotlight() {
  return (
    <section className="relative overflow-hidden bg-night py-28 text-white">
      {/* Animated light beams */}
      <motion.div
        aria-hidden
        className="absolute -top-48 left-1/4 h-[420px] w-40 rotate-12 bg-gradient-to-b from-accent/25 to-transparent blur-3xl"
        animate={{ opacity: [0.5, 1, 0.5], x: [0, 60, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -top-32 right-1/4 h-[380px] w-32 -rotate-12 bg-gradient-to-b from-peach/20 to-transparent blur-3xl"
        animate={{ opacity: [0.9, 0.4, 0.9], x: [0, -50, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_30%,black,transparent)]" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          dark
          eyebrow="AI spotlight"
          title={
            <>
              Leveraging the power of <span className="text-shine animate-shine">advanced AI</span>
            </>
          }
          text="AI moves fast. We make sure it moves your business forward — not just your codebase. Human expertise, machine speed."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.14}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative h-full overflow-hidden rounded-3xl border border-white/12 bg-white/[0.06] p-8 backdrop-blur transition-colors hover:border-accent/50"
              >
                <div
                  className="absolute -top-20 -right-20 size-44 rounded-full bg-accent/0 blur-3xl transition-all duration-500 group-hover:bg-accent/25"
                  aria-hidden
                />
                <span className="relative grid size-14 place-items-center rounded-2xl bg-accent/15 text-accent ring-1 ring-accent/30 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <c.icon className="size-7" strokeWidth={1.9} />
                </span>
                <h3 className="relative mt-6 text-2xl font-extrabold">{c.title}</h3>
                <p className="relative mt-3 leading-relaxed text-white/65">{c.text}</p>
                <Link
                  href={`/services/${c.slug}`}
                  className="relative mt-7 inline-flex items-center gap-2 font-bold text-accent transition-all hover:gap-3.5"
                >
                  {c.cta} <ArrowRight className="size-4.5" />
                </Link>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
