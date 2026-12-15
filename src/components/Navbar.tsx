"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ChevronDown, Code2, Menu, X } from "lucide-react";
import { services } from "@/data/services";

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="ITDevWork home">
      <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-accent to-pine text-white shadow-lg shadow-accent/30 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
        <Code2 className="size-5" strokeWidth={2.4} />
      </span>
      <span
        className={`text-xl font-extrabold tracking-tight ${dark ? "text-deep" : "text-white"}`}
      >
        itdev<span className="text-accent">work</span>
        <span className={dark ? "text-deep/50" : "text-white/50"}>.com</span>
      </span>
    </Link>
  );
}

const navLink =
  "relative text-[15px] font-semibold transition-colors duration-200 after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-accent after:transition-all after:duration-300 hover:after:w-full";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-white/90 shadow-[0_8px_40px_-16px_rgba(0,71,71,0.35)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      {/* Scroll progress */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-accent via-accent to-deep"
        style={{ scaleX: progress }}
      />

      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo dark={solid} />

        {/* Desktop links */}
        <div
          className={`hidden items-center gap-9 lg:flex ${solid ? "text-deep" : "text-white"}`}
        >
          {/* Services mega-dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link href="/#services" className={`${navLink} flex items-center gap-1.5`}>
              Services
              <ChevronDown
                className={`size-4 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}
              />
            </Link>
            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="absolute top-full left-1/2 w-[640px] -translate-x-1/2 pt-5"
                >
                  <div className="overflow-hidden rounded-2xl border border-deep/10 bg-white p-3 shadow-2xl shadow-deep/25">
                    <ul className="grid grid-cols-2 gap-1">
                      {services.map((s, i) => (
                        <motion.li
                          key={s.slug}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.025, duration: 0.2 }}
                        >
                          <Link
                            href={`/services/${s.slug}`}
                            className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-deep transition-colors hover:bg-mint"
                          >
                            <s.icon className="size-4.5 shrink-0 text-pine transition-colors group-hover:text-accent-dark" />
                            <span className="truncate">{s.title}</span>
                          </Link>
                        </motion.li>
                      ))}
                    </ul>
                    <div className="mt-2 flex items-center justify-between rounded-xl bg-mint px-4 py-3">
                      <p className="text-sm font-bold text-deep">Not sure where to start?</p>
                      <Link
                        href="/#contact"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-dark hover:gap-2.5 transition-all"
                      >
                        Talk to us <ArrowRight className="size-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/#why-us" className={navLink}>Why Us</Link>
          <Link href="/#process" className={navLink}>Process</Link>
          <Link href="/careers" className={navLink}>Careers</Link>

          <motion.span whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-bold text-deep shadow-lg shadow-accent/35 transition-colors hover:bg-accent-dark hover:text-white"
            >
              Start a project <ArrowRight className="size-4" />
            </Link>
          </motion.span>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          className={`grid size-11 place-items-center rounded-full transition-colors lg:hidden ${
            solid ? "text-deep hover:bg-mint" : "text-white hover:bg-white/10"
          }`}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden lg:hidden"
          >
            <div className="max-h-[calc(100dvh-76px)] space-y-1 overflow-y-auto bg-white px-5 pt-2 pb-8">
              <p className="px-2 pt-2 pb-1 text-xs font-bold tracking-[0.2em] text-grey uppercase">
                Services
              </p>
              <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold text-deep hover:bg-mint"
                    >
                      <s.icon className="size-4.5 text-pine" /> {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 space-y-1 border-t border-deep/10 pt-4">
                {[
                  ["Why Us", "/#why-us"],
                  ["Process", "/#process"],
                  ["Careers", "/careers"],
                ].map(([label, href]) => (
                  <Link
                    key={label}
                    href={href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-3 text-base font-bold text-deep hover:bg-mint"
                  >
                    {label}
                  </Link>
                ))}
                <Link
                  href="/#contact"
                  onClick={() => setOpen(false)}
                  className="mt-3 flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-bold text-deep"
                >
                  Start a project <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
