import type { Metadata } from "next";
import Image from "next/image";
import { IbisButton } from "@/components/ui/IbisButton";
import { PageHero } from "@/components/ui/PageHero";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "About IBIS International",
  description:
    "Incorporated in 1991, IBIS International provides engineered process air filtration systems, spare parts, custom filter media, and field service from Hoschton and Toccoa, Georgia.",
};

export default function AboutUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Since 1991"
        title="About Ibis International"
        subtitle="Engineered process air systems, replacement parts, custom filter media, and field service for manufacturers across the United States and worldwide."
        waveTo="charcoal"
      />

      <section className="relative bg-[var(--bg-charcoal)] pt-12 pb-28 sm:pb-32">
        <div className="w-[90%] max-w-[1080px] mx-auto space-y-10 relative z-[5]">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
            <article className="bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-[18px] p-7 sm:p-9 shadow-xl">
              <h2 className="text-[26px] sm:text-[30px] text-[var(--yellow)] mb-4">
                Our Mission
              </h2>
              <p className="text-[17px] leading-[1.65] text-[var(--text-body)] m-0">
                At Ibis we believe the selection of equipment is ONLY the first step in our TOTAL system responsibility. After sales, engineering, and manufacturing is completed, our field service and parts availability complete our TOTAL commitment to our customers. At Ibis we know &ldquo;PROCESS AIR SYSTEMS,&rdquo; and all of us here at Ibis International are committed and dedicated to providing you, our customer, with the best total-solution system. We look forward to working with you on your system design in the future.
              </p>
            </article>

            <div className="flex flex-col items-center justify-center bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-[18px] p-8">
              <Image
                src="/images/brand/ibis-logo.webp"
                alt="IBIS International"
                width={1024}
                height={573}
                className="w-full max-w-[300px] h-auto mb-5"
              />
              <p className="text-center text-sm font-bold uppercase tracking-wider text-[var(--yellow-light)] m-0">
                {SITE_INFO.industries.join(" • ")}
              </p>
            </div>
          </div>

          <article className="bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-[18px] p-7 sm:p-9 shadow-xl space-y-4">
            <h2 className="text-[26px] sm:text-[30px] text-[var(--yellow)] mb-2">
              Decades of Successful Business in the Air Filtration Industry
            </h2>
            <p className="text-[17px] leading-[1.65] text-[var(--text-body)] m-0">
              Ibis International, Inc. provides engineered process air systems for the hygiene product, nonwoven, paper, tissue, plastics, and textile industries. Included are systems for process air filtration, scrap/trim/cull collections, reclaim/recycle, SAP handling/dosing/insertion, central vacuum cleaning, fiber handling and metering, scrap and fiber baling, and electrical controls. The technical solutions and equipment from Ibis have been applied across the USA and around the world.
            </p>
            <p className="text-[17px] leading-[1.65] text-[var(--text-body)] m-0">
              Ibis was incorporated in 1991 in Stone Mountain, Georgia, USA. Our focus from day one has been on the hygienic product and nonwoven industries. In 1998, Ibis moved to our facility in Hoschton, Georgia—about 40 miles north of Atlanta—alongside our shipping and parts operations in Toccoa, Georgia. From engineering and SolidWorks/Onshape drawings to manufacturing, shop assembly, testing, field installation, system balancing, and equipment service, we deliver a true total solution.
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <IbisButton href="/equipments" size="md">
                Explore Equipments
              </IbisButton>
              <IbisButton href="/staff" variant="outline" size="md">
                Meet Our Staff
              </IbisButton>
            </div>
          </article>
        </div>

        <WaveDivider variant="to-black" />
      </section>
    </>
  );
}
