import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe2, GraduationCap, HeartHandshake, Laptop } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Careers — ITDevWork",
  description:
    "Join the ITDevWork team. Remote-friendly roles across engineering, design, finance, content and support.",
};

const perks = [
  {
    icon: Globe2,
    title: "Remote-friendly",
    text: "Work with a distributed team across time zones — async-first, outcome-driven culture.",
  },
  {
    icon: GraduationCap,
    title: "Grow with AI",
    text: "Be at the frontier: AI-assisted workflows, modern stacks and constant learning.",
  },
  {
    icon: Laptop,
    title: "Modern tooling",
    text: "Next.js, cloud infrastructure and the latest developer tooling — no legacy drag.",
  },
  {
    icon: HeartHandshake,
    title: "Real impact",
    text: "Ship products businesses actually run on — websites, apps, teams and automations.",
  },
];

export default function CareersPage() {
  return (
    <>
      <section
        className="relative overflow-hidden pt-44 pb-20 text-white"
        style={{ backgroundImage: "linear-gradient(300deg, #000000 38%, #004747 100%)" }}
      >
        <Image
          src="/images/careers-team.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/60 via-deep/70 to-deep"
          aria-hidden
        />
        <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_30%,black,transparent)]" aria-hidden />
        <div className="absolute -top-20 right-1/4 size-72 rounded-full bg-accent/20 blur-[120px]" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            dark
            eyebrow="Careers"
            title={
              <>
                Build what&apos;s next, <span className="text-accent">with us</span>
              </>
            }
            text="We're always interested in meeting skilled, curious people across engineering, design, finance, content and support."
          />
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <div className="group h-full rounded-3xl border border-deep/8 bg-smoke p-7 transition-all hover:-translate-y-1.5 hover:border-accent/50 hover:bg-white hover:shadow-xl hover:shadow-deep/12">
                  <span className="grid size-13 place-items-center rounded-2xl bg-mint text-deep transition-colors group-hover:bg-deep group-hover:text-accent">
                    <p.icon className="size-6.5" strokeWidth={1.9} />
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-deep">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-grey">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-16">
            <div className="relative overflow-hidden rounded-[2rem] bg-deep px-8 py-12 text-center text-white shadow-2xl shadow-deep/30 sm:px-16">
              <div className="bg-grid-dark absolute inset-0" aria-hidden />
              <div className="absolute -top-20 left-1/2 size-72 -translate-x-1/2 rounded-full bg-accent/20 blur-[110px]" aria-hidden />
              <div className="relative">
                <h2 className="text-3xl font-extrabold sm:text-4xl">Don&apos;t see your role?</h2>
                <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/70">
                  Great teams aren&apos;t posted — they&apos;re found. Send us your background and
                  what you&apos;d love to build, and we&apos;ll keep you in mind for the next opening.
                </p>
                <Link
                  href="/#contact"
                  className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-accent px-8 py-4 font-bold text-deep shadow-lg shadow-accent/30 transition-colors hover:bg-accent-dark hover:text-white"
                >
                  Introduce yourself
                  <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
