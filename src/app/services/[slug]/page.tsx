import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { getService, services } from "@/data/services";
import Reveal from "@/components/Reveal";

const categoryImages: Record<string, { src: string; alt: string }> = {
  Build: {
    src: "/images/service-build.jpg",
    alt: "Developers building software in a bright modern office",
  },
  "Support & Ops": {
    src: "/images/service-support.jpg",
    alt: "Cloud server infrastructure with glowing status lights",
  },
  "Teams & Finance": {
    src: "/images/service-teams.jpg",
    alt: "Professionals planning team and finance work with laptops and documents",
  },
  Growth: {
    src: "/images/service-growth.jpg",
    alt: "Video editing timeline on a production monitor",
  },
};

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found — ITDevWork" };
  return {
    title: `${service.title} — ITDevWork`,
    description: service.description,
  };
}

export default function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-deep" aria-label="Loading service" />
      }
    >
      <ServiceDetail params={params} />
    </Suspense>
  );
}

async function ServiceDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = service.icon;
  const related = services
    .filter((s) => s.category === service.category && s.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      {/* Hero band */}
      <section
        className="relative overflow-hidden pt-40 pb-20 text-white"
        style={{ backgroundImage: "linear-gradient(300deg, #000000 38%, #004747 100%)" }}
      >
        <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_60%_30%,black,transparent)]" aria-hidden />
        <div className="absolute -top-24 right-[12%] size-80 rounded-full bg-accent/20 blur-[120px]" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 text-sm font-bold text-white/65 transition-colors hover:text-accent"
            >
              <ArrowLeft className="size-4" /> All services
            </Link>
          </Reveal>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Reveal delay={0.05}>
              <span className="grid size-20 place-items-center rounded-3xl bg-accent/15 text-accent ring-1 ring-accent/35">
                <Icon className="size-10" strokeWidth={1.8} />
              </span>
            </Reveal>
            <div>
              <Reveal delay={0.1}>
                <span className="rounded-full bg-accent px-3.5 py-1 text-xs font-black tracking-wide text-deep uppercase">
                  {service.category}
                </span>
              </Reveal>
              <Reveal delay={0.16}>
                <h1 className="mt-4 max-w-2xl text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
                  {service.title}
                </h1>
              </Reveal>
            </div>
          </div>
          <Reveal delay={0.22}>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/72">{service.description}</p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-6 flex flex-wrap gap-2">
              {service.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-sm font-semibold text-white/75"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.38} y={36}>
            <div className="relative mt-14 h-72 max-w-4xl overflow-hidden rounded-[2rem] shadow-2xl shadow-black/40 ring-1 ring-white/20 sm:h-80">
              <Image
                src={categoryImages[service.category].src}
                alt={categoryImages[service.category].alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                aria-hidden
              />
              <span className="absolute bottom-5 left-5 grid size-14 place-items-center rounded-2xl bg-accent text-deep shadow-xl shadow-black/30">
                <Icon className="size-7" strokeWidth={2} />
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Deliverables + CTA */}
      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <h2 className="text-3xl font-extrabold text-deep">What you get</h2>
            </Reveal>
            <ul className="mt-8 space-y-4">
              {service.deliverables.map((d, i) => (
                <Reveal key={d} delay={i * 0.08} y={16}>
                  <li className="flex items-center gap-4 rounded-2xl border border-deep/8 bg-mint/60 px-6 py-5 font-semibold text-deep transition-all hover:translate-x-1.5 hover:border-accent/50">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-deep">
                      <Check className="size-4.5" strokeWidth={3} />
                    </span>
                    {d}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={0.15} y={36}>
            <div className="relative overflow-hidden rounded-[2rem] bg-deep p-9 text-white shadow-2xl shadow-deep/30">
              <div className="bg-grid-dark absolute inset-0" aria-hidden />
              <div className="absolute -top-16 -right-16 size-48 rounded-full bg-accent/25 blur-3xl" aria-hidden />
              <div className="relative">
                <h3 className="text-2xl font-extrabold">Interested in {service.title}?</h3>
                <p className="mt-3 leading-relaxed text-white/70">
                  Tell us about your project and we&apos;ll reply within one business day with
                  next steps — no obligation.
                </p>
                <Link
                  href="/#contact"
                  className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 font-bold text-deep shadow-lg shadow-accent/30 transition-colors hover:bg-accent-dark hover:text-white"
                >
                  Start the conversation
                  <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
                </Link>
                <p className="mt-5 text-sm text-white/50">
                  Prefer email?{" "}
                  <a href="mailto:info@itdevwork.com" className="font-bold text-accent hover:underline">
                    info@itdevwork.com
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-smoke py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <h2 className="text-3xl font-extrabold text-deep">
                Related <span className="text-accent-dark">services</span>
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((s, i) => {
                const RIcon = s.icon;
                return (
                  <Reveal key={s.slug} delay={i * 0.1}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="group flex h-full flex-col rounded-3xl border border-deep/8 bg-white p-7 shadow-sm transition-all hover:-translate-y-1.5 hover:shadow-xl hover:shadow-deep/15"
                    >
                      <span className="grid size-13 place-items-center rounded-2xl bg-mint text-deep transition-colors group-hover:bg-deep group-hover:text-accent">
                        <RIcon className="size-6.5" strokeWidth={1.9} />
                      </span>
                      <h3 className="mt-5 text-xl font-extrabold text-deep">{s.title}</h3>
                      <p className="mt-2 flex-1 leading-relaxed text-grey">{s.short}</p>
                      <span className="mt-5 inline-flex items-center gap-1.5 font-bold text-accent-dark">
                        Explore
                        <ArrowUpRight className="size-4.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
