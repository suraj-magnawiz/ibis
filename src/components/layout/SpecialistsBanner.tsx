import { SITE_INFO } from "@/data/site";

export function SpecialistsBanner() {
  return (
    <section className="bg-black py-10 sm:py-12">
      <div className="w-[88%] max-w-[1080px] mx-auto text-center">
        <h2 className="text-[26px] sm:text-[32px] font-bold italic text-[var(--yellow)] m-0">
          {SITE_INFO.tagline}
        </h2>
      </div>
    </section>
  );
}
