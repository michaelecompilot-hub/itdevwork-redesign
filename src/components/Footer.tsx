import Link from "next/link";
import { Code2, Mail } from "lucide-react";
import { services } from "@/data/services";
import BackToTop from "./BackToTop";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getYear();
  const colA = services.slice(0, 8);
  const colB = services.slice(8, 16);

  return (
    <footer className="relative overflow-hidden bg-deep text-white">
      <div className="bg-grid-dark absolute inset-0" aria-hidden />
      <div
        className="absolute -top-40 right-0 size-[480px] rounded-full bg-accent/15 blur-[140px]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_0.8fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-accent to-pine text-white shadow-lg shadow-accent/25">
                <Code2 className="size-5" strokeWidth={2.4} />
              </span>
              <span className="text-xl font-extrabold tracking-tight">
                itdev<span className="text-accent">work</span>
                <span className="text-white/50">.com</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-white/65">
              Crafting clever digital solutions that drive business transformation and growth —
              from strategy to execution.
            </p>
            <a
              href="mailto:info@itdevwork.com"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-bold transition-colors hover:border-accent hover:text-accent"
            >
              <Mail className="size-4" /> info@itdevwork.com
            </a>
          </div>

          <nav aria-label="Services">
            <h3 className="text-xs font-bold tracking-[0.22em] text-accent uppercase">Services</h3>
            <ul className="mt-5 space-y-2.5">
              {colA.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-[15px] text-white/70 transition-all hover:pl-1 hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="More services">
            <h3 className="text-xs font-bold tracking-[0.22em] text-accent uppercase">
              More services
            </h3>
            <ul className="mt-5 space-y-2.5">
              {colB.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-[15px] text-white/70 transition-all hover:pl-1 hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="text-xs font-bold tracking-[0.22em] text-accent uppercase">Company</h3>
            <ul className="mt-5 space-y-2.5">
              <li>
                <Link href="/#why-us" className="text-[15px] text-white/70 transition-all hover:pl-1 hover:text-white">
                  About / Why Us
                </Link>
              </li>
              <li>
                <Link href="/#process" className="text-[15px] text-white/70 transition-all hover:pl-1 hover:text-white">
                  Our Process
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-[15px] text-white/70 transition-all hover:pl-1 hover:text-white">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="text-[15px] text-white/70 transition-all hover:pl-1 hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>

            <BackToTop />
          </nav>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/45 sm:flex-row">
          <p>© {year} ITDevWork. All rights reserved.</p>
          <p>
            Enabling Digital Transformations — <span className="text-accent">build · support · grow</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
