import { Sparkle } from "lucide-react";
import { services } from "@/data/services";

/** Infinite scrolling strip of every capability. Pauses on hover. */
export default function Marquee() {
  const items = [...services, ...services];
  return (
    <div className="relative overflow-hidden border-y border-deep/10 bg-accent py-4" aria-hidden>
      <div className="animate-marquee marquee-track flex w-max items-center gap-10 pr-10">
        {items.map((s, i) => (
          <span
            key={`${s.slug}-${i}`}
            className="flex items-center gap-10 text-sm font-extrabold tracking-wide whitespace-nowrap text-deep uppercase"
          >
            {s.title}
            <Sparkle className="size-4 fill-deep" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-accent to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-accent to-transparent" />
    </div>
  );
}
