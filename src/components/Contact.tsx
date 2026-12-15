"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, Send } from "lucide-react";
import { services } from "@/data/services";
import Reveal from "./Reveal";

const inputCls =
  "w-full rounded-2xl border border-deep/15 bg-white px-5 py-3.5 text-deep placeholder:text-grey/60 outline-none transition-all focus:border-accent focus:ring-4 focus:ring-accent/20";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `New project enquiry${form.service ? ` — ${form.service}` : ""}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${
        form.phone || "—"
      }\nInterested in: ${form.service || "—"}\n\nHow can we help?\n${
        form.message
      }`
    );
    window.location.href = `mailto:info@itdevwork.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden bg-smoke py-28"
    >
      <div
        className="bg-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_80%_20%,black,transparent)]"
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Copy side */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.22em] text-deep uppercase">
              <span className="h-[2px] w-9 bg-accent" /> Let&apos;s work
              together
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-deep sm:text-5xl">
              Ready to transform your business?
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-grey">
              Get in touch with our team to discuss your project and explore how
              we can help you achieve your digital goals.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <a
              href="mailto:info@itdevwork.com"
              className="group mt-8 inline-flex items-center gap-3 rounded-2xl border border-deep/12 bg-white px-6 py-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-lg"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-mint text-pine transition-colors group-hover:bg-accent group-hover:text-deep">
                <Mail className="size-5" />
              </span>
              <span>
                <span className="block text-xs font-bold tracking-wider text-grey uppercase">
                  Email us directly
                </span>
                <span className="font-extrabold text-deep">
                  info@itdevwork.com
                </span>
              </span>
              <ArrowRight className="ml-2 size-5 text-accent-dark transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>

          <Reveal delay={0.32}>
            <ul className="mt-10 space-y-3 text-[15px] font-semibold text-deep">
              {[
                "Reply within one business day",
                "No-obligation discovery conversation",
                "A clear next-step plan, transparent pricing scope",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-5 shrink-0 text-accent-dark" />{" "}
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Form side */}
        <Reveal delay={0.15} y={40}>
          <div className="relative overflow-hidden rounded-[2rem] border border-deep/10 bg-white p-8 shadow-2xl shadow-deep/12 sm:p-10">
            <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-accent via-pine to-deep" />
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 220, damping: 20 }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <motion.span
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 15,
                      delay: 0.1,
                    }}
                    className="grid size-20 place-items-center rounded-full bg-mint text-accent-dark"
                  >
                    <CheckCircle2 className="size-10" />
                  </motion.span>
                  <h3 className="mt-6 text-2xl font-extrabold text-deep">
                    Message on its way!
                  </h3>
                  <p className="mt-3 max-w-sm leading-relaxed text-grey">
                    Your email app should have opened with your enquiry
                    addressed to{" "}
                    <strong className="text-deep">info@itdevwork.com</strong>.
                    Hit send there and we&apos;ll reply within one business day.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-7 rounded-full border border-deep/15 px-6 py-3 text-sm font-bold text-deep transition-colors hover:border-accent hover:bg-mint"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-sm font-bold text-deep">
                        Full name *
                      </span>
                      <input
                        required
                        value={form.name}
                        onChange={set("name")}
                        placeholder="Jane Smith"
                        className={inputCls}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-2 block text-sm font-bold text-deep">
                        Email *
                      </span>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={set("email")}
                        placeholder="jane@company.com"
                        className={inputCls}
                      />
                    </label>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-sm font-bold text-deep">
                        Phone
                      </span>
                      <input
                        value={form.phone}
                        onChange={set("phone")}
                        placeholder="+1 555 000 0000"
                        className={inputCls}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-2 block text-sm font-bold text-deep">
                        Interested in *
                      </span>
                      <select
                        required
                        value={form.service}
                        onChange={set("service")}
                        className={inputCls}
                      >
                        <option value="" disabled>
                          Select a service
                        </option>
                        {services.map((s) => (
                          <option key={s.slug} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Something else">Something else</option>
                      </select>
                    </label>
                  </div>
                  <label className="block">
                    <span className="mb-2 block text-sm font-bold text-deep">
                      How can we help? *
                    </span>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={set("message")}
                      placeholder="Tell us about your project, timeline and goals…"
                      className={`${inputCls} resize-none`}
                    />
                  </label>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-accent px-8 py-4 text-base font-bold text-deep shadow-lg shadow-accent/35 transition-colors hover:bg-accent-dark hover:text-white"
                  >
                    <Send className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    Submit enquiry
                  </motion.button>
                  <p className="text-center text-xs text-grey">
                    Submitting opens your email app addressed to
                    info@itdevwork.com — no data is stored on this site.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
