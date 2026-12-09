import {
  ArrowRight,
  Cog,
  Factory,
  Layers,
  Mail,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqGridV3 } from "@/components/home-v3/FaqGridV3";
import { HeroCinematicV3 } from "@/components/home-v3/HeroCinematicV3";
import { IbisButton } from "@/components/ui/IbisButton";
import {
  EQUIPMENT_SUPPORT_CARDS,
  HOME_FAQ_LEFT,
  HOME_FAQ_RIGHT,
  PARTS_SUPPORT_CARDS,
} from "@/data/home";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title:
    "Process Air Filtration Parts & Components | Industrial Air Filtration and Equipment Supplier",
  description:
    "Get process air filtration replacement parts, filter media, equipments, and service for your plant. IBIS International has supported U.S. manufacturers since 1991.",
};

const PARTS_ICONS = [Layers, Wrench, Cog, ShieldCheck, Factory] as const;

export default function HomeThreePage() {
  const featuredEquipments = EQUIPMENT_SUPPORT_CARDS.slice(0, 2);
  const secondaryEquipments = EQUIPMENT_SUPPORT_CARDS.slice(2);

  return (
    <>
      {/* BAND 1: FULL-BLEED CINEMATIC HERO + ELEVATED BRAND INTRO CARD */}
      <HeroCinematicV3 />

      <section className="bg-black py-10 sm:py-14 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--yellow-border)] p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.7)] grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <div className="lg:col-span-4 flex items-center justify-center lg:justify-start lg:border-r lg:border-white/10 lg:pr-8">
              <Image
                src="/images/brand/ibis-logo.webp"
                alt="IBIS International"
                width={1024}
                height={573}
                className="w-[210px] sm:w-[250px] lg:w-full lg:max-w-[290px] h-auto drop-shadow-[0_10px_24px_rgba(0,0,0,0.75)]"
              />
            </div>

            <div className="lg:col-span-8 text-left">
              <h2 className="mt-0 mb-4 text-[22px] sm:text-[28px] text-[var(--yellow)]">
                Process Air Filtration Equipment Parts and Service
              </h2>
              <p className="text-[16px] sm:text-[17px] leading-[1.68] text-[var(--text-body)] mb-3.5">
                Get process air filtration replacement parts, filter media, and service for the equipment operating in your plant. IBIS International supports filtration, dust collection, and material-handling systems, including older IBIS, Vee Max, and Circle Vee equipment, plus selected systems from other manufacturers.
              </p>
              <p className="text-[16px] sm:text-[17px] leading-[1.68] text-[var(--text-body)] m-0">
                From a replacement filter sleeve to a worn shaft or seal, bring us your equipment requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: EDITORIAL SPLIT SHOWCASE & 6-CELL INDUSTRIES MATRIX */}
      <section className="bg-[var(--bg-charcoal)] py-16 sm:py-20 lg:py-24 border-b border-[var(--yellow-border)]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-left">
              <div
                aria-hidden="true"
                className="w-12 h-1 bg-[var(--yellow)] rounded-full mb-5"
              />
              <h2 className="mt-0 mb-6 text-[28px] sm:text-[36px] text-[var(--yellow)]">
                Supporting Manufacturers Since 1991
              </h2>
              <div className="space-y-4 text-[16px] sm:text-[17px] leading-[1.72] text-[var(--text-body)]">
                <p className="m-0">
                  We are a U.S.-based industrial filtration parts supplier with experience in equipment that handles dust, fiber, and trim waste from manufacturing processes. Since 1991, we have worked with manufacturers whose production lines depend on process air filtration and material handling.
                </p>
                <p className="m-0">
                  Our offering brings together replacement media, mechanical parts, fabricated components, equipment sales, and service. Our media department cuts and sews filter media in standard and custom sizes for supported equipment.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative p-3 rounded-2xl bg-[var(--bg-card)] border border-[var(--yellow-border)] shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#181818]">
                  <Image
                    src="/images/hero/Vee-Max01.jpg"
                    alt="IBIS Vee Max Industrial Air Filtration System"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 6-Cell Industries Matrix */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <p className="m-0 mb-4 text-white text-[15px] font-bold uppercase tracking-wider">
              Industries We Serve
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-[var(--yellow-border)] rounded-xl overflow-hidden border border-[var(--yellow-border)]">
              {SITE_INFO.industries.map((industry) => (
                <div
                  key={industry}
                  className="bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] transition-colors px-4 py-4 sm:py-5 flex items-center justify-center text-center gap-2 text-[var(--yellow-light)] font-bold text-[14px] sm:text-[15px]"
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[var(--yellow)] shrink-0"
                  />
                  <span>{industry}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 3: SWISS-EDITORIAL HORIZONTAL SPEC ROWS — PARTS & SUPPORT */}
      <section className="bg-black py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <h2 className="m-0 text-[28px] sm:text-[36px] text-[var(--yellow)] max-w-[720px]">
              Source the Parts and Support Your Equipment Needs
            </h2>
            <div className="shrink-0">
              <IbisButton href="#contact-section" size="md">
                Get a Quote
              </IbisButton>
            </div>
          </div>

          <div className="border-t border-b border-[var(--yellow-border)] divide-y divide-white/10">
            {PARTS_SUPPORT_CARDS.map((card, idx) => {
              const Icon = PARTS_ICONS[idx] ?? Layers;
              return (
                <article
                  key={card.title}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start py-6 sm:py-8 px-3 sm:px-6 transition-colors duration-200 hover:bg-[var(--bg-card)]"
                >
                  <div className="md:col-span-1 flex items-center gap-3 md:flex-col md:items-start md:gap-2">
                    <div className="w-10 h-10 rounded-lg bg-[var(--bg-card)] border border-[var(--yellow-border)] text-[var(--yellow)] flex items-center justify-center group-hover:bg-[var(--yellow)] group-hover:text-black transition-colors">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-xs font-extrabold tracking-widest text-[var(--text-muted)] tabular-nums"
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <h3 className="m-0 text-[21px] sm:text-[23px] text-[var(--yellow-light)] leading-snug">
                      {card.title}
                    </h3>
                  </div>

                  <div className="md:col-span-7">
                    <p className="m-0 text-[15px] sm:text-[16px] leading-[1.72] text-[var(--text-body)]">
                      {card.body}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BAND 4: FULL-VISIBILITY BALANCED 4-UP + 2-UP EQUIPMENT SHOWCASE */}
      <section className="bg-[var(--bg-alt)] py-16 sm:py-20 lg:py-24 border-y border-[var(--yellow-border)]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-[820px] mx-auto text-center mb-12">
            <h2 className="mt-0 mb-4 text-[28px] sm:text-[36px] text-[var(--yellow)]">
              Find Support for Your Equipment
            </h2>
            <p className="m-0 text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body)]">
              Request industrial air filtration equipment parts, replacement media, and service by equipment type. Include the model and installed configuration to help us identify the correct components.
            </p>
          </div>

          {/* Row 1 & Row 2: Full-Width Horizontal Showcase Panels (01 & 02) */}
          <div className="space-y-6 mb-6">
            {featuredEquipments.map((card) => (
              <article
                key={card.number}
                className="rounded-2xl bg-[var(--bg-card)] border border-[var(--yellow-border)] p-5 sm:p-7 lg:p-8 shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
                  <div className="flex items-center gap-3.5">
                    <span className="flex-none w-10 h-10 rounded-lg bg-[var(--yellow)] text-black flex items-center justify-center font-extrabold text-[15px] tabular-nums">
                      {card.number}
                    </span>
                    <h3 className="m-0 text-[22px] sm:text-[26px] text-white">
                      {card.title}
                    </h3>
                  </div>

                  {card.href && (
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--yellow)] no-underline hover:text-[var(--yellow-light)]"
                    >
                      <span>Explore Equipments Catalogue</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>

                {card.items && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {card.items.map((it) => (
                      <div
                        key={it.label}
                        className="bg-black/65 border border-white/10 rounded-xl p-5 flex flex-col hover:border-[var(--yellow-border)] transition-colors"
                      >
                        <h4 className="m-0 mb-2 text-[var(--yellow-light)] not-italic font-bold text-[16px] sm:text-[17px] leading-snug">
                          {it.label}
                        </h4>
                        <p className="m-0 text-[15px] leading-[1.65] text-[var(--text-body)]">
                          {it.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Row 3: Balanced 50/50 Side-by-Side Panels (03 & 04) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {secondaryEquipments.map((card) => {
              const splitTypes = card.types
                ? card.types
                    .split("•")
                    .map((t) => t.trim())
                    .filter(Boolean)
                : [];

              return (
                <article
                  key={card.number}
                  className="rounded-2xl bg-[var(--bg-card)] border border-[var(--yellow-border)] p-5 sm:p-7 lg:p-8 flex flex-col justify-between shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
                      <div className="flex items-center gap-3.5">
                        <span className="flex-none w-10 h-10 rounded-lg bg-[var(--yellow)] text-black flex items-center justify-center font-extrabold text-[15px] tabular-nums">
                          {card.number}
                        </span>
                        <h3 className="m-0 text-[22px] sm:text-[26px] text-white">
                          {card.title}
                        </h3>
                      </div>

                      {card.href && (
                        <Link
                          href={card.href}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--yellow)] no-underline hover:text-[var(--yellow-light)]"
                        >
                          <span>Explore Equipments Catalogue</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      )}
                    </div>

                    {splitTypes.length > 0 && (
                      <div className="flex flex-wrap gap-2.5 mb-5">
                        {splitTypes.map((typeName) => (
                          <span
                            key={typeName}
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-black/70 border border-[var(--yellow-border)] text-[var(--yellow-light)] text-[14px] sm:text-[15px] font-bold italic"
                          >
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full bg-[var(--yellow)]"
                            />
                            {typeName}
                          </span>
                        ))}
                      </div>
                    )}

                    {card.description && (
                      <p className="m-0 text-[15px] sm:text-[16px] leading-[1.7] text-[var(--text-body)]">
                        {card.description}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BAND 5: WEIGHTED 7/5 UNIFIED SPLIT DIPTYCH — EXISTING EQUIPMENT SUPPORT */}
      <section className="bg-[var(--bg-charcoal)] py-16 sm:py-20 lg:py-24 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center mb-10">
            <h2 className="m-0 text-[28px] sm:text-[36px] text-[var(--yellow)]">
              Keep Your Existing Equipment Supported
            </h2>
          </div>

          <div className="rounded-2xl border border-[var(--yellow-border)] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] grid grid-cols-1 lg:grid-cols-12">
            <article className="lg:col-span-7 bg-[var(--bg-card)] p-7 sm:p-9 lg:p-10">
              <div
                aria-hidden="true"
                className="w-10 h-1 bg-[var(--yellow)] rounded-full mb-4"
              />
              <h3 className="mt-0 mb-4 text-[22px] sm:text-[26px] text-[var(--yellow-light)]">
                Older IBIS, Vee Max, and Circle Vee Systems
              </h3>
              <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body)] mb-4">
                Get process air systems parts and service for equipment still operating in your plant. We support Vee Max Filter spare parts and service enquiries alongside replacement requirements for older IBIS and Circle Vee systems.
              </p>
              <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body)] m-0">
                Send the serial number, nameplate details, or original drawing reference. If the equipment has been modified, include photographs and describe the changes so we can review its current configuration.
              </p>
            </article>

            <article className="lg:col-span-5 bg-black/80 border-t lg:border-t-0 lg:border-l border-[var(--yellow-border)] p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-8">
              <div>
                <div
                  aria-hidden="true"
                  className="w-10 h-1 bg-[var(--yellow-border-hover)] rounded-full mb-4"
                />
                <h3 className="mt-0 mb-4 text-[22px] sm:text-[26px] text-[var(--yellow-light)]">
                  Selected Other Manufacturers&rsquo; Equipment
                </h3>
                <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body)] m-0">
                  We also supply media, replacement parts, and support for selected equipment from other manufacturers, including other name-brand drum filters. Share the make, model, and required item so we can confirm support for your system.
                </p>
              </div>

              <div>
                <IbisButton href="#contact-section" size="md" className="w-full sm:w-auto">
                  Get a Quote
                </IbisButton>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* BAND 6: SCULPTURAL GALLERY & DIRECT-ACTION COMMAND CARD */}
      <section className="bg-black py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="rounded-3xl border border-[var(--yellow-border)] overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.8)] grid grid-cols-1 lg:grid-cols-12">
            {/* Left Gallery Showcase */}
            <div
              className="lg:col-span-4 p-7 sm:p-9 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[var(--yellow-border)]"
              style={{
                background:
                  "radial-gradient(circle at 50% 40%, rgba(253,224,71,0.12), #0a0a0a 72%)",
              }}
            >
              <Image
                src="/images/brand/Restored-Hoschton-2020-award-plaque.jpg"
                alt="Best of 2020 Hoschton Award Plaque"
                width={1098}
                height={1433}
                className="w-full max-w-[260px] sm:max-w-[300px] lg:max-w-full h-auto rounded-xl border border-[var(--yellow-border)] shadow-[0_16px_40px_rgba(0,0,0,0.75)]"
              />
            </div>

            {/* Right Editorial & 3-Tile Action Panel */}
            <div className="lg:col-span-8 bg-[var(--bg-card)] p-7 sm:p-9 lg:p-11 flex flex-col justify-between gap-8">
              <div>
                <h2 className="mt-0 mb-5 text-[28px] sm:text-[34px] text-[var(--yellow)]">
                  Bring Us Your Equipment Requirements
                </h2>
                <div className="space-y-4 text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body)]">
                  <p className="m-0">
                    Tell us what equipment you operate and what you need to replace, repair, or purchase. Include the serial number, equipment description, part number if available, and quantity required. Photographs, drawings, and existing media specifications help identify the requirement.
                  </p>
                  <p className="m-0">
                    For service enquiries, describe the operating issue and include your plant location. Add any available airflow or pressure readings and your planned maintenance date.
                  </p>
                  <p className="m-0">
                    Provide your name, company, email, and phone number so we can follow up on your request.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-white/10">
                <a
                  href={SITE_INFO.phoneHref}
                  className="flex items-center gap-3 p-4 rounded-xl bg-black/70 border border-white/10 hover:border-[var(--yellow-border-hover)] no-underline min-w-0"
                >
                  <Phone className="w-5 h-5 text-[var(--yellow)] shrink-0" aria-hidden="true" />
                  <span className="min-w-0">
                    <strong className="text-white block text-xs uppercase tracking-wider">
                      Call:
                    </strong>
                    <span className="text-[var(--yellow)] font-bold text-[15px] block truncate">
                      {SITE_INFO.phoneDisplay}
                    </span>
                  </span>
                </a>

                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-center gap-3 p-4 rounded-xl bg-black/70 border border-white/10 hover:border-[var(--yellow-border-hover)] no-underline min-w-0"
                >
                  <Mail className="w-5 h-5 text-[var(--yellow)] shrink-0" aria-hidden="true" />
                  <span className="min-w-0">
                    <strong className="text-white block text-xs uppercase tracking-wider">
                      Email:
                    </strong>
                    <span className="text-[var(--yellow)] font-bold text-[14px] sm:text-[15px] block truncate">
                      {SITE_INFO.email}
                    </span>
                  </span>
                </a>

                <IbisButton href="#contact-section" size="md" className="w-full h-full min-h-[56px]">
                  Get a Quote
                </IbisButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 7: EDITORIAL HAIRLINE 2-COLUMN FAQ */}
      <section className="bg-[var(--bg-charcoal)] py-16 sm:py-20 lg:py-24 border-t border-[var(--yellow-border)]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-center gap-5 mb-12 text-center">
            <span
              aria-hidden="true"
              className="hidden sm:block h-px w-16 bg-[var(--yellow-border-hover)]"
            />
            <h2 className="m-0 text-[28px] sm:text-[36px] text-[var(--yellow)]">
              Before You Request a Quote
            </h2>
            <span
              aria-hidden="true"
              className="hidden sm:block h-px w-16 bg-[var(--yellow-border-hover)]"
            />
          </div>

          <FaqGridV3 leftItems={HOME_FAQ_LEFT} rightItems={HOME_FAQ_RIGHT} />
        </div>
      </section>
    </>
  );
}
