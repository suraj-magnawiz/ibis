import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeroSlider } from "@/components/home/HeroSlider";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { IbisButton } from "@/components/ui/IbisButton";
import { WaveDivider } from "@/components/ui/WaveDivider";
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

export default function HomePage() {
  return (
    <>
      {/* SECTION 0: HERO PICTURE WINDOW SLIDER (Floating IBIS logo removed per client request) */}
      <HeroSlider />

      {/* SECTION 1: MAIN HERO HEADING */}
      <section className="bg-black pt-5 pb-2.5 px-3 sm:px-5">
        <div className="max-w-[1500px] mx-auto text-center">
          <h1 className="m-0 py-2.5 sm:py-4.5 text-[var(--yellow)] text-[clamp(24px,6vw,42px)] leading-[1.08] font-black italic uppercase tracking-tight">
            EFFICIENT PROCESS AIR FILTRATION AND
            <br className="hidden sm:inline" /> DUST COLLECTION SYSTEMS
          </h1>
        </div>
      </section>

      {/* SECTION 2: BIRD ICON & INTRO */}
      <section
        className="relative pt-10 pb-28 sm:pb-32"
        style={{ background: "linear-gradient(180deg, #000000 0%, #0c0c0c 73%)" }}
      >
        <div className="w-[90%] lg:w-[80%] max-w-[1080px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-9 items-center relative z-[5]">
          <div className="flex items-center justify-center py-4">
            <Image
              src="/images/brand/ibis-logo.webp"
              alt="IBIS International"
              width={1024}
              height={573}
              className="w-full max-w-[440px] h-auto drop-shadow-[0_12px_30px_rgba(0,0,0,0.75)]"
            />
          </div>

          <div className="text-center">
            <h2 className="text-[26px] sm:text-[32px] mb-5 text-[var(--yellow)]">
              Process Air Filtration Equipment Parts and Service
            </h2>
            <p className="text-[18px] leading-[1.55] text-[var(--text-body)] mb-4">
              Get process air filtration replacement parts, filter media, and service for the equipment operating in your plant. IBIS International supports filtration, dust collection, and material-handling systems, including older IBIS, Vee Max, and Circle Vee equipment, plus selected systems from other manufacturers.
            </p>
            <p className="text-[18px] leading-[1.55] text-[var(--text-body)] mb-6">
              From a replacement filter sleeve to a worn shaft or seal, bring us your equipment requirements.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <IbisButton href="#contact-section">Get a Quote</IbisButton>
              <IbisButton href="/equipments" variant="outline">
                Browse Equipments
              </IbisButton>
            </div>
          </div>
        </div>

        <WaveDivider variant="to-charcoal" />
      </section>

      {/* SECTION 3: SUPPORTING MANUFACTURERS SINCE 1991 */}
      <section className="relative bg-[var(--bg-charcoal)] pt-9 pb-28 sm:pb-32">
        <div className="w-[90%] lg:w-[80%] max-w-[1080px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-9 items-stretch relative z-[5]">
          <div className="flex flex-col justify-center text-center py-3">
            <h2 className="text-[26px] sm:text-[30px] mb-4.5 text-[var(--yellow)]">
              Supporting Manufacturers Since 1991
            </h2>
            <p className="text-[18px] leading-[1.55] text-[var(--text-body)] mb-4">
              We are a U.S.-based industrial filtration parts supplier with experience in equipment that handles dust, fiber, and trim waste from manufacturing processes. Since 1991, we have worked with manufacturers whose production lines depend on process air filtration and material handling.
            </p>
            <p className="text-[18px] leading-[1.55] text-[var(--text-body)] mb-4">
              Our offering brings together replacement media, mechanical parts, fabricated components, equipment sales, and service. Our media department cuts and sews filter media in standard and custom sizes for supported equipment.
            </p>
            <p className="mt-2 mb-1.5 text-white text-[18px] font-bold">
              Industries We Serve
            </p>
            <p className="text-[var(--yellow-light)] text-[18px] font-bold leading-[1.5] m-0">
              {SITE_INFO.industries.join(" • ")}
            </p>
          </div>

          <div
            role="img"
            aria-label="IBIS Vee Max Industrial Air Filtration System"
            className="min-h-[300px] lg:min-h-[410px] bg-cover bg-center bg-no-repeat bg-[#181818] border border-[var(--yellow-border-hover)] shadow-[0_2px_18px_rgba(0,0,0,0.65)] rounded-[4px]"
            style={{ backgroundImage: "url('/images/hero/Vee-Max01.jpg')" }}
          />
        </div>

        <WaveDivider variant="to-black" />
      </section>

      {/* SECTION 4: PARTS & SUPPORT 5-CARD GRID */}
      <section className="bg-black pb-14">
        <div
          className="w-full relative px-4 sm:px-6 pt-14 sm:pt-20 pb-20 sm:pb-24 overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 8% 10%, rgba(253, 224, 71, 0.06) 0%, rgba(253, 224, 71, 0) 34%), radial-gradient(circle at 94% 85%, rgba(254, 240, 138, 0.05) 0%, rgba(254, 240, 138, 0) 32%), linear-gradient(135deg, #000000 0%, #090909 48%, #000000 100%)",
          }}
        >
          <div className="w-full max-w-[1180px] mx-auto">
            <div className="text-center mb-10">
              <h2 className="m-0 text-[26px] sm:text-[32px] text-[var(--yellow)]">
                Source the Parts and Support Your Equipment Needs
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 lg:gap-6">
              {PARTS_SUPPORT_CARDS.map((card, idx) => {
                const spanClasses =
                  idx < 3
                    ? "lg:col-span-2"
                    : idx === 3
                      ? "lg:col-start-2 lg:col-span-2"
                      : "md:col-span-2 md:max-w-[calc(50%-10px)] md:justify-self-center lg:max-w-none lg:col-start-4 lg:col-span-2";

                return (
                  <article key={card.title} className={`flex w-full ${spanClasses}`}>
                    <div
                      className="relative w-full h-full px-6 sm:px-7 py-7 sm:py-8 text-center border border-[var(--yellow-border)] rounded-[20px] shadow-[0_10px_28px_rgba(0,0,0,0.55)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--yellow-border-hover)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.72),0_0_22px_rgba(253,224,71,0.08)]"
                      style={{
                        background: "linear-gradient(180deg, #161616 0%, #101010 100%)",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-0 inset-x-4 h-[5px] rounded-b-lg"
                        style={{
                          background: "linear-gradient(90deg, var(--yellow), var(--yellow-light))",
                        }}
                      />
                      <h3 className="mt-2 mb-3.5 text-[22px] sm:text-[24px] text-[var(--yellow-light)]">
                        {card.title}
                      </h3>
                      <p className="m-0 text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body)]">
                        {card.body}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="text-center -mt-8 relative z-[4]">
          <IbisButton href="#contact-section">Get a Quote</IbisButton>
        </div>
      </section>

      {/* SECTION 5: FIND SUPPORT FOR YOUR EQUIPMENT */}
      <section className="bg-[var(--bg-alt)] pb-12 border-t border-b border-[rgba(253,224,71,0.14)]">
        <div
          className="relative w-full px-4 sm:px-6 lg:px-10 py-14 sm:py-20 overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 8% 12%, rgba(253, 224, 71, 0.055) 0, rgba(253, 224, 71, 0) 33%), radial-gradient(circle at 95% 92%, rgba(254, 240, 138, 0.05) 0, rgba(254, 240, 138, 0) 34%), linear-gradient(135deg, #080808 0%, #0d0d0d 45%, #050505 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="hidden sm:block absolute w-[280px] h-[280px] rounded-full border border-[rgba(253,224,71,0.12)] -top-[150px] right-[7%] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute w-[380px] h-[160px] rounded-full bg-[rgba(253,224,71,0.03)] -bottom-[100px] -left-20 -rotate-12 pointer-events-none"
          />

          <div className="relative z-[2] w-full max-w-[1600px] mx-auto">
            <div className="max-w-[1000px] mx-auto mb-9 sm:mb-11 md:text-center">
              <h2 className="mt-0 text-[26px] sm:text-[32px] text-[var(--yellow)]">
                Find Support for Your Equipment
              </h2>
              <p className="mt-4 max-w-[900px] mx-auto text-[17px] sm:text-[18px] leading-[1.7] text-[var(--text-body)]">
                Request industrial air filtration equipment parts, replacement media, and service by equipment type. Include the model and installed configuration to help us identify the correct components.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {EQUIPMENT_SUPPORT_CARDS.map((card) => (
                <article
                  key={card.number}
                  className="relative flex flex-col sm:flex-row items-start gap-5 p-6 sm:p-7 border border-[var(--yellow-border)] rounded-[18px] shadow-[0_10px_35px_rgba(0,0,0,0.55)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--yellow-border-hover)] hover:shadow-[0_18px_42px_rgba(0,0,0,0.72),0_0_20px_rgba(253,224,71,0.08)]"
                  style={{
                    background: "linear-gradient(145deg, #161616, #111111)",
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-7 bottom-7 w-[4px] rounded-r-lg"
                    style={{
                      background: "linear-gradient(180deg, var(--yellow), var(--yellow-light))",
                    }}
                  />
                  <div
                    className="flex-none w-12 h-12 rounded-[13px] text-black flex items-center justify-center font-extrabold text-[18px] leading-none shadow-[0_8px_18px_rgba(253,224,71,0.22)]"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--yellow-deep), var(--yellow), var(--yellow-light))",
                    }}
                  >
                    {card.number}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="mt-1 mb-4 text-[22px] sm:text-[24px] text-white">
                      {card.title}
                    </h3>

                    {card.items && (
                      <ul className="list-none m-0 p-0 space-y-3.5">
                        {card.items.map((it) => (
                          <li
                            key={it.label}
                            className="relative pl-5 text-[16px] sm:text-[17px] leading-[1.6] text-[var(--text-body)]"
                          >
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-[0.62em] w-2 h-2 rounded-full bg-[var(--yellow)] shadow-[0_0_0_4px_var(--yellow-glow)]"
                            />
                            <strong className="text-white">{it.label}</strong> {it.description}
                          </li>
                        ))}
                      </ul>
                    )}

                    {card.types && (
                      <p className="mb-4 text-[17px] text-[var(--yellow-light)] italic">
                        {card.types}
                      </p>
                    )}

                    {card.description && (
                      <p className="m-0 text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body)]">
                        {card.description}
                      </p>
                    )}

                    {card.href && (
                      <div className="mt-5 pt-3 border-t border-white/10">
                        <Link
                          href={card.href}
                          className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[var(--yellow)] no-underline hover:underline"
                        >
                          Explore Equipments Catalogue &rarr;
                        </Link>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTIONS 6 & 7: KEEP YOUR EXISTING EQUIPMENT SUPPORTED */}
      <section className="bg-[var(--bg-charcoal)] py-14 sm:py-16">
        <div className="w-[90%] lg:w-[80%] max-w-[1080px] mx-auto">
          <h2 className="text-[26px] sm:text-[32px] text-center mb-7 text-[var(--yellow)]">
            Keep Your Existing Equipment Supported
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <article className="bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-[20px] p-7 sm:p-8 text-center shadow-[inset_0_0_18px_rgba(0,0,0,0.65),0_10px_26px_rgba(0,0,0,0.45)]">
              <h3 className="text-[22px] sm:text-[24px] text-[var(--yellow-light)] mb-4">
                Older IBIS, Vee Max, and Circle Vee Systems
              </h3>
              <p className="text-[17px] sm:text-[18px] leading-[1.55] text-[var(--text-body)] mb-4">
                Get process air systems parts and service for equipment still operating in your plant. We support Vee Max Filter spare parts and service enquiries alongside replacement requirements for older IBIS and Circle Vee systems.
              </p>
              <p className="text-[17px] sm:text-[18px] leading-[1.55] text-[var(--text-body)] m-0">
                Send the serial number, nameplate details, or original drawing reference. If the equipment has been modified, include photographs and describe the changes so we can review its current configuration.
              </p>
            </article>

            <article className="bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-[20px] p-7 sm:p-8 text-center shadow-[inset_0_0_18px_rgba(0,0,0,0.65),0_10px_26px_rgba(0,0,0,0.45)] flex flex-col justify-center">
              <h3 className="text-[22px] sm:text-[24px] text-[var(--yellow-light)] mb-4">
                Selected Other Manufacturers&rsquo; Equipment
              </h3>
              <p className="text-[17px] sm:text-[18px] leading-[1.55] text-[var(--text-body)] m-0">
                We also supply media, replacement parts, and support for selected equipment from other manufacturers, including other name-brand drum filters. Share the make, model, and required item so we can confirm support for your system.
              </p>
            </article>
          </div>

          <div className="text-center mt-8">
            <IbisButton href="#contact-section">Get a Quote</IbisButton>
          </div>
        </div>
      </section>

      {/* SECTION 8: BRING US YOUR EQUIPMENT REQUIREMENTS */}
      <section
        className="relative pt-14 pb-28 sm:pb-32"
        style={{ background: "linear-gradient(180deg, #000000 0%, #0c0c0c 73%)" }}
      >
        <div className="w-[90%] lg:w-[80%] max-w-[1080px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-9 items-center relative z-[5]">
          <div className="flex justify-center">
            <Image
              src="/images/brand/Restored-Hoschton-2020-award-plaque.jpg"
              alt="Best of 2020 Hoschton Award Plaque"
              width={1098}
              height={1433}
              className="w-full max-w-[320px] lg:max-w-full h-auto rounded-[6px] border border-[var(--yellow-border)] shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
            />
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[26px] sm:text-[30px] mb-4.5 text-[var(--yellow)]">
              Bring Us Your Equipment Requirements
            </h2>
            <p className="text-[18px] leading-[1.55] text-[var(--text-body)] mb-4">
              Tell us what equipment you operate and what you need to replace, repair, or purchase. Include the serial number, equipment description, part number if available, and quantity required. Photographs, drawings, and existing media specifications help identify the requirement.
            </p>
            <p className="text-[18px] leading-[1.55] text-[var(--text-body)] mb-4">
              For service enquiries, describe the operating issue and include your plant location. Add any available airflow or pressure readings and your planned maintenance date.
            </p>
            <p className="text-[18px] leading-[1.55] text-[var(--text-body)] mb-6">
              Provide your name, company, email, and phone number so we can follow up on your request.
            </p>

            <div>
              <IbisButton href="#contact-section">Get a Quote</IbisButton>
            </div>

            <div className="mt-5 text-[18px] leading-[1.6]">
              <p className="m-0 mb-1">
                <strong className="text-white">Call:</strong>{" "}
                <a href={SITE_INFO.phoneHref} className="font-bold no-underline">
                  {SITE_INFO.phoneDisplay}
                </a>
              </p>
              <p className="m-0">
                <strong className="text-white">Email:</strong>{" "}
                <a href={`mailto:${SITE_INFO.email}`} className="no-underline">
                  {SITE_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <WaveDivider variant="to-charcoal" />
      </section>

      {/* SECTION 10: BEFORE YOU REQUEST A QUOTE (FAQS) */}
      <section className="bg-[var(--bg-charcoal)] py-14 sm:py-16">
        <div className="w-[90%] lg:w-[80%] max-w-[1080px] mx-auto">
          <h2 className="text-[26px] sm:text-[32px] text-center mb-8 text-[var(--yellow)]">
            Before You Request a Quote
          </h2>
          <FaqAccordion leftItems={HOME_FAQ_LEFT} rightItems={HOME_FAQ_RIGHT} />
        </div>
      </section>
    </>
  );
}
