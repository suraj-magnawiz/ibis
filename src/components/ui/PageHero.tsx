import { WaveDivider } from "./WaveDivider";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  waveTo?: "charcoal" | "black" | "none";
}

export function PageHero({
  title,
  subtitle,
  eyebrow,
  waveTo = "charcoal",
}: PageHeroProps) {
  return (
    <section className="relative bg-black pt-12 pb-24 sm:pt-16 sm:pb-28 border-b border-[var(--yellow-border)]/40">
      <div className="w-[90%] max-w-[1080px] mx-auto text-center relative z-[5]">
        {eyebrow && (
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[var(--yellow-light)] mb-3">
            {eyebrow}
          </p>
        )}
        <h1 className="text-[28px] sm:text-[38px] lg:text-[42px] font-black italic uppercase tracking-tight text-[var(--yellow)] mb-5">
          {title}
        </h1>
        {subtitle && (
          <p className="max-w-[820px] mx-auto text-base sm:text-lg leading-relaxed text-[var(--text-body)] m-0">
            {subtitle}
          </p>
        )}
      </div>
      {waveTo !== "none" && <WaveDivider variant={waveTo === "charcoal" ? "to-charcoal" : "to-black"} />}
    </section>
  );
}
