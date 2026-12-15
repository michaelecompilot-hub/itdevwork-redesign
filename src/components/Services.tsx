"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categories, services, type Service } from "@/data/services";
import SectionHeading from "./SectionHeading";

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 260, damping: 22 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 260, damping: 22 });
  const glowX = useTransform(mx, [0, 1], ["0%", "100%"]);
  const glowY = useTransform(my, [0, 1], ["0%", "100%"]);

  const glow = useTransform(
    [glowX, glowY],
    ([x, y]) =>
      `radial-gradient(340px circle at ${x} ${y}, rgba(109,203,86,0.16), transparent 65%)`,
  );

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  const Icon = service.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: 16 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.4), ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 800 }}
    >
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative h-full"
      >
        <Link
          href={`/services/${service.slug}`}
          className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-deep/8 bg-white p-7 shadow-[0_2px_20px_-8px_rgba(0,71,71,0.12)] transition-shadow duration-300 group-hover:shadow-[0_24px_50px_-16px_rgba(0,71,71,0.35)]"
        >
          {/* Cursor-tracking glow */}
          <motion.span
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: glow }}
            aria-hidden
          />
          {/* Top accent line draws in on hover */}
          <span className="absolute inset-x-7 top-0 h-[3px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-accent to-pine transition-transform duration-500 group-hover:scale-x-100" />

          <span
            className="relative grid size-14 place-items-center rounded-2xl bg-mint text-deep transition-all duration-300 group-hover:bg-deep group-hover:text-accent"
            style={{ transform: "translateZ(30px)" }}
          >
            <Icon className="size-7" strokeWidth={1.9} />
          </span>

          <h3 className="relative mt-6 text-xl font-extrabold text-deep" style={{ transform: "translateZ(24px)" }}>
            {service.title}
          </h3>
          <p className="relative mt-2.5 flex-1 leading-relaxed text-grey">{service.short}</p>

          <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-deep">
            <span className="rounded-full bg-smoke px-3 py-1 text-xs font-bold text-pine">
              {service.category}
            </span>
            <span className="ml-auto inline-flex items-center gap-1 text-accent-dark">
              Explore
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </span>
        </Link>
      </motion.div>
    </motion.div>
  );
}

export default function Services() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const visible = active === "All" ? services : services.filter((s) => s.category === active);

  return (
    <section id="services" className="relative scroll-mt-20 bg-smoke py-28">
      <div className="bg-grid-light absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_420px)]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Our <span className="text-accent-dark">Services</span>
            </>
          }
          text="We deliver comprehensive digital solutions tailored to your unique business needs — pick a lane, or combine them into one team."
        />

        {/* Filter tabs with sliding active pill */}
        <div className="mt-12 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter services">
          {categories.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(cat)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-bold transition-colors duration-300 ${
                  isActive ? "text-white" : "bg-white text-deep shadow-sm hover:bg-mint"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="service-tab"
                    className="absolute inset-0 rounded-full bg-deep"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">
                  {cat}
                  <span className={`ml-1.5 text-xs ${isActive ? "text-accent" : "text-accent-dark"}`}>
                    {cat === "All" ? services.length : services.filter((s) => s.category === cat).length}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated grid */}
        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
