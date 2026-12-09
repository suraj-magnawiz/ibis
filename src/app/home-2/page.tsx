import { Cog, Factory, Layers, Mail, Phone, ShieldCheck, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { EquipmentSupportExplorerV2 } from "@/components/home-v2/EquipmentSupportExplorerV2";
import { FaqListV2 } from "@/components/home-v2/FaqListV2";
import { HeroShowcaseV2 } from "@/components/home-v2/HeroShowcaseV2";
import { IbisButton } from "@/components/ui/IbisButton";
import { HOME_FAQ_LEFT, HOME_FAQ_RIGHT, PARTS_SUPPORT_CARDS } from "@/data/home";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title:
    "Process Air Filtration Parts & Components | Industrial Air Filtration and Equipment Supplier",
  description:
    "Get process air filtration replacement parts, filter media, equipments, and service for your plant. IBIS International has supported U.S. manufacturers since 1991.",
};

const PARTS_ICONS = [Layers, Wrench, Cog, ShieldCheck, Factory] as const;

export default function HomeTwoPage() {
  return (
    <>
      {/* BAND 1: UNIFIED ASYMMETRIC SPLIT HERO */}
      <section className="relative bg-black overflow-hidden py-10 sm:py-14 lg:py-16 border-b border-[var(--yellow-border)]">
        {/* Subtle industrial blueprint grid texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(253, 224, 71, 0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(253, 224, 71, 0.7) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* Soft top-right ambient yellow glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[640px] h-[540px]"
          style={{
            background:
              "radial-gradient(circle at 75% 25%, rgba(253, 224, 71, 0.08), transparent 65%)",
          }}
        />

        <div className="relative z-[2] max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-center">
            {/* Left Column: Brand Lockup, H1, Intro Copy, Primary CTAs */}
            <div className="lg:col-span-6 text-left">
              <div className="flex items-center gap-5">
                <Image
                  src="/images/brand/ibis-logo.webp"
                  alt="IBIS International"
                  width={1024}
                  height={573}
                  priority
                  className="w-[180px] sm:w-[215px] h-auto drop-shadow-[0_10px_24px_rgba(0,0,0,0.75)]"
                />
                <span
                  aria-hidden="true"
                  className="hidden sm:block h-px flex-1 bg-gradient-to-r from-[var(--yellow-border-hover)] to-transparent"
                />
              </div>

              <h1 className="mt-6 mb-4 text-[var(--yellow)] text-[clamp(26px,3.4vw,46px)] leading-[1.08] font-black italic uppercase tracking-tight">
                EFFICIENT PROCESS AIR FILTRATION AND DUST COLLECTION SYSTEMS
              </h1>

              <h2 className="mt-0 mb-4 text-[20px] sm:text-[24px] text-[var(--yellow-light)]">
                Process Air Filtration Equipment Parts and Service
              </h2>

              <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[var(--text-body)] mb-3.5">
                Get process air filtration replacement parts, filter media, and service for the equipment operating in your plant. IBIS International supports filtration, dust collection, and material-handling systems, including older IBIS, Vee Max, and Circle Vee equipment, plus selected systems from other manufacturers.
              </p>

              <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[var(--text-body)] mb-0">
                From a replacement filter sleeve to a worn shaft or seal, bring us your equipment requirements.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <IbisButton href="#contact-section" size="md">
                  Get a Quote
                </IbisButton>
                <IbisButton href="/equipments" variant="outline" size="md">
                  Browse Equipments
                </IbisButton>
              </div>
            </div>

            {/* Right Column: Interactive Architectural Hero Showcase */}
            <div className="lg:col-span-6">
              <HeroShowcaseV2 />
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: EDITORIAL HERITAGE & INDUSTRIES */}
      <section className="bg-[var(--bg-charcoal)] py-16 sm:py-20 lg:py-24 border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Framed Photo */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -inset-2.5 rounded-2xl border border-[var(--yellow-border)] pointer-events-none"
                />
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[var(--yellow-border-hover)] shadow-[0_20px_50px_rgba(0,0,0,0.65)] bg-[#181818]">
                  <Image
                    src="/images/hero/Vee-Max01.jpg"
                    alt="IBIS Vee Max Industrial Air Filtration System"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Editorial Copy & Industries Grid */}
            <div className="lg:col-span-7 text-left">
              <h2 className="border-l-4 border-[var(--yellow)] pl-5 text-[28px] sm:text-[36px] text-[var(--yellow)] mb-6 mt-0">
                Supporting Manufacturers Since 1991
              </h2>

              <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body)] mb-4">
                We are a U.S.-based industrial filtration parts supplier with experience in equipment that handles dust, fiber, and trim waste from manufacturing processes. Since 1991, we have worked with manufacturers whose production lines depend on process air filtration and material handling.
              </p>

              <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body)] mb-0">
                Our offering brings together replacement media, mechanical parts, fabricated components, equipment sales, and service. Our media department cuts and sews filter media in standard and custom sizes for supported equipment.
              </p>

              <div className="mt-7 p-5 sm:p-6 rounded-xl bg-[var(--bg-card)] border border-[var(--yellow-border)]">
                <p className="m-0 mb-3.5 text-white text-[15px] font-bold uppercase tracking-wider">
                  Industries We Serve
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {SITE_INFO.industries.map((industry) => (
                    <span
                      key={industry}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-black/75 border border-[var(--yellow-border)] text-[var(--yellow-light)] text-[14px] sm:text-[15px] font-bold"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[var(--yellow)]"
                      />
                      {industry}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 3: ASYMMETRIC 2+3 BENTO GRID — PARTS & SUPPORT */}
      <section className="bg-black py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-7 mb-10 border-b border-white/10">
            <h2 className="m-0 text-[28px] sm:text-[36px] text-[var(--yellow)] max-w-[700px]">
              Source the Parts and Support Your Equipment Needs
            </h2>
            <div className="shrink-0">
              <IbisButton href="#contact-section" size="md">
                Get a Quote
              </IbisButton>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {PARTS_SUPPORT_CARDS.map((card, idx) => {
              const Icon = PARTS_ICONS[idx] ?? Layers;
              const colSpanClass =
                idx < 2
                  ? "md:col-span-3"
                  : idx < 4
                    ? "md:col-span-3 lg:col-span-2"
                    : "md:col-span-6 lg:col-span-2";

              return (
                <article
                  key={card.title}
                  className={`group relative flex flex-col h-full p-6 sm:p-7 rounded-2xl bg-[var(--bg-card)] border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--yellow-border-hover)] hover:bg-[var(--bg-card-hover)] shadow-[0_12px_32px_rgba(0,0,0,0.5)] ${colSpanClass}`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-11 h-11 rounded-xl bg-black border border-[var(--yellow-border)] text-[var(--yellow)] flex items-center justify-center transition-colors group-hover:border-[var(--yellow)]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-xs font-extrabold tracking-widest text-[var(--text-muted)] tabular-nums"
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-[21px] sm:text-[23px] text-[var(--yellow-light)] mt-5 mb-3">
                    {card.title}
                  </h3>
                  <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[var(--text-body)] m-0">
                    {card.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BAND 4: INTERACTIVE EQUIPMENT SUPPORT EXPLORER */}
      <section className="bg-[var(--bg-alt)] py-16 sm:py-20 lg:py-24 border-y border-[var(--yellow-border)]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
            <div className="lg:col-span-5">
              <h2 className="m-0 text-[28px] sm:text-[36px] text-[var(--yellow)]">
                Find Support for Your Equipment
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="m-0 text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body)]">
                Request industrial air filtration equipment parts, replacement media, and service by equipment type. Include the model and installed configuration to help us identify the correct components.
              </p>
            </div>
          </div>

          <EquipmentSupportExplorerV2 />
        </div>
      </section>

      {/* BAND 5: ARCHITECTURAL 4/8 SPLIT — EXISTING EQUIPMENT SUPPORT */}
      <section className="bg-[var(--bg-charcoal)] py-16 sm:py-20 lg:py-24 border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Anchor Panel */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-8 p-7 sm:p-8 rounded-2xl bg-black/70 border border-[var(--yellow-border)]">
              <div>
                <div
                  aria-hidden="true"
                  className="w-12 h-1 bg-[var(--yellow)] rounded-full mb-5"
                />
                <h2 className="m-0 text-[26px] sm:text-[32px] leading-[1.2] text-[var(--yellow)]">
                  Keep Your Existing Equipment Supported
                </h2>
              </div>

              <div>
                <IbisButton href="#contact-section" size="md" className="w-full sm:w-auto">
                  Get a Quote
                </IbisButton>
              </div>
            </div>

            {/* Right Stacked Support Panels */}
            <div className="lg:col-span-8 flex flex-col gap-5">
              <article className="rounded-2xl bg-[var(--bg-card)] border border-white/10 border-l-4 border-l-[var(--yellow)] p-7 sm:p-8 shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
                <h3 className="text-[22px] sm:text-[24px] text-[var(--yellow-light)] mt-0 mb-4">
                  Older IBIS, Vee Max, and Circle Vee Systems
                </h3>
                <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[var(--text-body)] mb-3.5">
                  Get process air systems parts and service for equipment still operating in your plant. We support Vee Max Filter spare parts and service enquiries alongside replacement requirements for older IBIS and Circle Vee systems.
                </p>
                <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[var(--text-body)] m-0">
                  Send the serial number, nameplate details, or original drawing reference. If the equipment has been modified, include photographs and describe the changes so we can review its current configuration.
                </p>
              </article>

              <article className="rounded-2xl bg-[var(--bg-card)] border border-white/10 border-l-4 border-l-[var(--yellow-border-hover)] p-7 sm:p-8 shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
                <h3 className="text-[22px] sm:text-[24px] text-[var(--yellow-light)] mt-0 mb-4">
                  Selected Other Manufacturers&rsquo; Equipment
                </h3>
                <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[var(--text-body)] m-0">
                  We also supply media, replacement parts, and support for selected equipment from other manufacturers, including other name-brand drum filters. Share the make, model, and required item so we can confirm support for your system.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 6: EXECUTIVE ACTION & AWARD PLAQUE SHOWCASE */}
      <section className="bg-black py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Direct Action Strip */}
            <div className="lg:col-span-7 text-left">
              <h2 className="text-[28px] sm:text-[36px] text-[var(--yellow)] mt-0 mb-5">
                Bring Us Your Equipment Requirements
              </h2>

              <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body)] mb-4">
                Tell us what equipment you operate and what you need to replace, repair, or purchase. Include the serial number, equipment description, part number if available, and quantity required. Photographs, drawings, and existing media specifications help identify the requirement.
              </p>

              <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body)] mb-4">
                For service enquiries, describe the operating issue and include your plant location. Add any available airflow or pressure readings and your planned maintenance date.
              </p>

              <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body)] mb-0">
                Provide your name, company, email, and phone number so we can follow up on your request.
              </p>

              <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--yellow-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <IbisButton href="#contact-section" size="md">
                  Get a Quote
                </IbisButton>

                <div className="flex flex-col gap-2 text-[16px] leading-[1.5]">
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[var(--yellow)] shrink-0" aria-hidden="true" />
                    <span>
                      <strong className="text-white">Call:</strong>{" "}
                      <a href={SITE_INFO.phoneHref} className="font-bold no-underline">
                        {SITE_INFO.phoneDisplay}
                      </a>
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[var(--yellow)] shrink-0" aria-hidden="true" />
                    <span>
                      <strong className="text-white">Email:</strong>{" "}
                      <a href={`mailto:${SITE_INFO.email}`} className="no-underline">
                        {SITE_INFO.email}
                      </a>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pedestal Award Showcase */}
            <div className="lg:col-span-5 flex justify-center">
              <div
                className="relative w-full max-w-[360px] p-5 sm:p-6 rounded-2xl border border-[var(--yellow-border)] shadow-[0_24px_60px_rgba(0,0,0,0.8)]"
                style={{
                  background:
                    "radial-gradient(circle at 50% 35%, rgba(253,224,71,0.12), #111111 65%)",
                }}
              >
                <Image
                  src="/images/brand/Restored-Hoschton-2020-award-plaque.jpg"
                  alt="Best of 2020 Hoschton Award Plaque"
                  width={1098}
                  height={1433}
                  className="w-full h-auto rounded-lg border border-[var(--yellow-border)] shadow-[0_12px_30px_rgba(0,0,0,0.7)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 7: STICKY-SIDEBAR EDITORIAL FAQ */}
      <section className="bg-[var(--bg-charcoal)] py-16 sm:py-20 lg:py-24 border-t border-[var(--yellow-border)]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-8">
              <div
                aria-hidden="true"
                className="w-14 h-1 bg-[var(--yellow)] rounded-full mb-5"
              />
              <h2 className="m-0 text-[28px] sm:text-[36px] text-[var(--yellow)] leading-[1.2]">
                Before You Request a Quote
              </h2>
            </div>

            <div className="lg:col-span-8">
              <FaqListV2 items={[...HOME_FAQ_LEFT, ...HOME_FAQ_RIGHT]} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
