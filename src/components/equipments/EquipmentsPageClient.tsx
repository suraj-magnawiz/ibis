"use client";

import { FileText, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { EquipmentMarqueeSlider } from "@/components/equipments/EquipmentMarqueeSlider";
import { InteractiveGallery } from "@/components/equipments/InteractiveGallery";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { IbisButton } from "@/components/ui/IbisButton";
import { LightboxModal, type LightboxImage } from "@/components/ui/LightboxModal";
import { WaveDivider } from "@/components/ui/WaveDivider";
import {
  CC_GALLERY_VIEWS,
  EQUIPMENT_CATEGORIES,
  EQUIPMENT_ITEMS,
  EQUIPMENTS_FAQS,
  MAC_GALLERY_VIEWS,
  SLIDER_EQUIPMENT_ITEMS,
  TRIM_GALLERY_VIEWS,
  VSC_DRAWING_NOTES,
  VSC_GALLERY_VIEWS,
  VSC_SPEC_TABLE,
  type CategoryId,
} from "@/data/equipments";
import { SITE_INFO } from "@/data/site";

export function EquipmentsPageClient() {
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const [activeCategory, setActiveCategory] = useState<"all" | CategoryId>("all");

  const visibleCategories =
    activeCategory === "all"
      ? EQUIPMENT_CATEGORIES
      : EQUIPMENT_CATEGORIES.filter((c) => c.id === activeCategory);

  function handleSelectCategory(cat: "all" | CategoryId) {
    setActiveCategory(cat);
    const el = document.getElementById("all-equipments-catalogue");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <>
      {/* ====================================================================
           SECTION 1: HERO + CONTINUOUS EQUIPMENT SHOWCASE SLIDER
           ==================================================================== */}
      <section className="relative bg-black" aria-labelledby="equipments-hero-heading">
        <div className="pt-12 pb-10 sm:pt-14 sm:pb-12 text-center border-b border-[var(--yellow-border)]/40">
          <div className="w-[90%] max-w-[920px] mx-auto px-2">
            <h1
              id="equipments-hero-heading"
              className="text-[28px] sm:text-[38px] lg:text-[42px] font-black italic uppercase tracking-tight text-[var(--yellow)] mb-4"
            >
              Industrial Air Filtration Equipments &amp; Spare Parts
            </h1>
            <p className="text-[17px] sm:text-[18px] leading-[1.6] text-[var(--text-body)] mb-4">
              Source industrial air filtration equipments, collector assemblies, replacement shafts, seals, collector baskets, or custom filter media for your plant. Send the model or part number if you have it—a nameplate photo and assembly picture also give our engineering team a starting point. Based in Hoschton and Toccoa, Georgia, IBIS International has supported U.S. manufacturers since 1991.
            </p>
            <p className="text-[16px] text-[var(--yellow-light)] mb-6">
              <strong className="text-white">Industries served:</strong>{" "}
              {SITE_INFO.industries.join(", ")}.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <IbisButton href="/contact-us">Request an Equipment Quote</IbisButton>
              <IbisButton href="#all-equipments-catalogue" variant="outline" size="md">
                View Full Catalogue
              </IbisButton>
            </div>
          </div>
        </div>

        <EquipmentMarqueeSlider items={SLIDER_EQUIPMENT_ITEMS} onZoom={setLightboxImage} />

        <div className="relative h-[80px] sm:h-[100px] bg-[var(--bg-alt)]">
          <WaveDivider variant="to-charcoal" />
        </div>
      </section>

      {/* ====================================================================
           SECTION 2: EQUIPMENTS & COMPONENTS FOR THE WORK YOU HAVE PLANNED
           ==================================================================== */}
      <section className="bg-[var(--bg-charcoal)] py-16 sm:py-20" aria-labelledby="planned-work-heading">
        <div className="w-[92%] max-w-[1240px] mx-auto">
          <div className="max-w-[820px] mx-auto text-center mb-10">
            <h2 id="planned-work-heading" className="text-[26px] sm:text-[32px] text-[var(--yellow)] mb-3">
              Equipments &amp; Components for the Work You Have Planned
            </h2>
            <p className="text-[17px] text-[var(--text-body)] m-0">
              Our equipment and media teams supply{" "}
              <strong className="text-white">
                dust collection equipments and replacement components
              </strong>{" "}
              for systems handling dust, fiber, and trim. Tell us which unit or assembly you’re working on so we can review the items together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {[
              {
                title: "Replace a Worn Part",
                caption: "BD SENSOR OPTION",
                src: "/images/products/part-bd-sensor.png",
                width: 564,
                height: 632,
                body: "Source bearings, shafts, collector door latches, and seals, including felt seals for disk pre-separators. Replacement components for filtration equipment also include the hardware that secures media, such as sleeve collars and holding bands.",
              },
              {
                title: "Have a Component Made",
                caption: "COVER PLATE OPTION",
                src: "/images/products/part-cover-plate.png",
                width: 783,
                height: 498,
                body: "Share a current drawing or photos with dimensions. We’ll review the shape, material, and mounting points to determine what fabrication is required for your equipment.",
              },
              {
                title: "Order Media for the Right Filter Stage",
                caption: "SLEEVE (FLOATING BAG COLLAR)",
                src: "/images/products/mac-turbo-exploded-sleeve.png",
                width: 771,
                height: 1200,
                body: "Our dedicated media team cuts and sews standard and custom sizes. Request drum or Vee Max media, collector sleeves for VSC, MAC, and trim units, filter bags, disk pre-separator screens, or cartridge elements.",
                ctaHref: "/custom-filter-media",
                ctaLabel: "Explore Custom Filter Media",
              },
            ].map((card, i) => (
              <article
                key={card.title}
                className={`flex flex-col bg-[var(--bg-card)] rounded-xl border border-[var(--yellow-border)] border-t-4 border-t-[var(--yellow)] overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--yellow-border-hover)] ${
                  i === 2 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <figure className="m-0 flex flex-col border-b border-[var(--yellow-border)]">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: card.src,
                        alt: card.caption,
                        caption: card.caption,
                      })
                    }
                    aria-label={`Zoom ${card.caption}`}
                    className="group relative flex items-center justify-center w-full h-[200px] p-4 bg-[#f8fafc] border-0 cursor-zoom-in"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.src}
                      alt={card.caption}
                      width={card.width}
                      height={card.height}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-2.5 top-2.5 w-7 h-7 rounded-full bg-black/85 text-[var(--yellow)] border border-[var(--yellow-border-hover)] flex items-center justify-center opacity-0 scale-90 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100"
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>
                  <figcaption className="font-[family-name:var(--font-heading)] text-[0.82rem] font-bold text-[var(--yellow)] text-center px-3 py-2 bg-[var(--bg-alt)] border-t border-[var(--yellow-border)]">
                    {card.caption}
                  </figcaption>
                </figure>
                <div className="flex flex-col flex-1 p-6">
                  <h3 className="text-[21px] text-[var(--yellow-light)] mb-3">{card.title}</h3>
                  <p className="text-[15.5px] leading-[1.65] text-[var(--text-body)] m-0">
                    {card.body}
                  </p>
                  {card.ctaHref && (
                    <div className="mt-auto pt-5">
                      <IbisButton href={card.ctaHref} variant="outline" size="md">
                        {card.ctaLabel}
                      </IbisButton>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
           SECTION 3: DUST COLLECTOR EQUIPMENTS & ASSEMBLIES BY MACHINE
           ==================================================================== */}
      <section className="bg-black py-16 sm:py-20 border-t border-[var(--yellow-border)]/30" aria-labelledby="by-machine-heading">
        <div className="w-[92%] max-w-[1240px] mx-auto space-y-10">
          <div className="max-w-[820px] mx-auto text-center">
            <h2 id="by-machine-heading" className="text-[26px] sm:text-[32px] text-[var(--yellow)] mb-3">
              Dust Collector Equipments &amp; Parts by Machine
            </h2>
            <p className="text-[17px] text-[var(--text-body)] m-0">
              Use the assembly details below when specifying{" "}
              <strong className="text-white">equipments or replacement components</strong>. Machines in the same equipment family can use different inlet, cleaning, or mounting arrangements.
            </p>
          </div>

          {/* 3A. Drum Filters Technical Callout */}
          <article className="grid grid-cols-[6px_1fr] bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-lg overflow-hidden shadow-lg">
            <div className="bg-gradient-to-b from-[var(--yellow)] to-[var(--yellow-light)]" aria-hidden="true" />
            <div className="p-6 sm:px-9 sm:py-7">
              <h3 className="text-[22px] text-[var(--yellow)] mb-2.5">Drum Filters</h3>
              <p className="text-[16px] leading-[1.65] text-[var(--text-body)] m-0">
                Suction nozzles clean the drum media. For a replacement in that assembly, identify whether a sealed rotary valve (SRV) or a poppet-valve manifold directs suction to the nozzles.
              </p>
            </div>
          </article>

          {/* 3B. Multi Application Collectors (MAC) — Interactive Tabbed Gallery */}
          <article className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.3fr] gap-8 lg:gap-10 items-center bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-xl p-6 sm:p-10 shadow-xl">
            <div>
              <h3 className="text-[23px] sm:text-[26px] text-[var(--yellow)] mb-4">
                Multi Application Collectors (MAC)
              </h3>
              <ul className="list-none m-0 p-0 space-y-3.5 mb-6">
                <li className="relative pl-5 text-[16px] leading-[1.6] text-[var(--text-body)]">
                  <span className="absolute left-0 top-[0.58em] w-2 h-2 rounded-full bg-[var(--yellow)]" aria-hidden="true" />
                  <strong className="text-white">Filter stage and inlet.</strong> Specify the internal sleeve or external filter-wall media. Identify whether the unit has a turbo or manifold inlet.
                </li>
                <li className="relative pl-5 text-[16px] leading-[1.6] text-[var(--text-body)]">
                  <span className="absolute left-0 top-[0.58em] w-2 h-2 rounded-full bg-[var(--yellow)]" aria-hidden="true" />
                  <strong className="text-white">Sleeve material.</strong> MAC and trim collector sleeve options include Canton flannel and 20-, 32-, or 52-mesh media, depending on the application.
                </li>
              </ul>
              <p className="text-sm text-[var(--text-muted)] m-0">
                Use the inlet tabs on the gallery to switch between Turbo and Manifold views, or click any drawing to inspect full resolution.
              </p>
            </div>

            <InteractiveGallery
              views={MAC_GALLERY_VIEWS}
              onZoom={setLightboxImage}
              enableInletTabs
              thumbCols={4}
            />
          </article>

          {/* 3C. Trim & Turbo Sleeve Collectors */}
          <article className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-11 items-center bg-[var(--bg-charcoal)] border border-[var(--yellow-border)] rounded-xl p-6 sm:p-10">
            <InteractiveGallery
              views={TRIM_GALLERY_VIEWS}
              onZoom={setLightboxImage}
              compactStage
              thumbCols={2}
            />
            <div>
              <h3 className="text-[23px] sm:text-[26px] text-[var(--yellow)] mb-3.5">
                Trim &amp; Turbo Sleeve Collectors
              </h3>
              <p className="text-[16.5px] leading-[1.65] text-[var(--text-body)] m-0">
                Request the collector unit, sleeve, and retaining hardware for your installed system. For trim collectors (TC-3.5 through TC-12), identify the sleeve you need—the perforated metal inner sleeve shields the filter sleeve from larger waste while the 360&deg; rotating inlet accommodates CW or CCW ducting.
              </p>
            </div>
          </article>

          {/* 3D (NEW). Collector Vertical Sleeve (VSC) — DWG NO. SAL-002 */}
          <article
            id="vsc-spotlight"
            className="bg-[var(--bg-card)] border-2 border-[var(--yellow-border-hover)] rounded-xl p-6 sm:p-10 shadow-[0_12px_36px_rgba(253,224,71,0.08)]"
            aria-labelledby="vsc-heading"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-11 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[var(--yellow)]/15 border border-[var(--yellow-border-hover)] text-[var(--yellow)] text-xs font-bold uppercase tracking-wider mb-3">
                  <span>NEW · DWG NO. SAL-002 (Rev 00)</span>
                </div>
                <h3 id="vsc-heading" className="text-[24px] sm:text-[28px] text-[var(--yellow)] mb-3.5">
                  Collector Vertical Sleeve (VSC)
                </h3>
                <p className="text-[16.5px] leading-[1.65] text-[var(--text-body)] mb-4">
                  Designed for modular vertical single-sleeve filtration from{" "}
                  <strong className="text-white">5,000 CFM up to 20,000 CFM</strong>, the VSC series pairs flanged air chamber boxes (<code className="text-[var(--yellow-light)]">36.00&quot;</code> typical bay pitch) with vertical cylindrical filter sleeves (<code className="text-[var(--yellow-light)]">120.50&quot;</code> typical sleeve drop; <code className="text-[var(--yellow-light)]">146.50&quot;</code> typical overall height).
                </p>
                <ul className="list-none m-0 p-0 space-y-2.5 mb-6">
                  <li className="relative pl-5 text-[15.5px] text-[var(--text-body)]">
                    <span className="absolute left-0 top-[0.58em] w-2 h-2 rounded-full bg-[var(--yellow)]" aria-hidden="true" />
                    <strong className="text-white">4 Modular Sizes:</strong> VSC-50 (1-Box), VSC-100 (2-Box), VSC-150 (3-Box), and VSC-200 (4-Box).
                  </li>
                  <li className="relative pl-5 text-[15.5px] text-[var(--text-body)]">
                    <span className="absolute left-0 top-[0.58em] w-2 h-2 rounded-full bg-[var(--yellow)]" aria-hidden="true" />
                    <strong className="text-white">Sleeve Media Options:</strong> Canton Flannel, 52 Mesh, 32 Mesh, and 20 Mesh.
                  </li>
                  <li className="relative pl-5 text-[15.5px] text-[var(--text-body)]">
                    <span className="absolute left-0 top-[0.58em] w-2 h-2 rounded-full bg-[var(--yellow)]" aria-hidden="true" />
                    <strong className="text-white">Mounting Geometry:</strong>{" "}
                    <code className="text-[var(--yellow-light)]">&Oslash;0.50&quot; (13 mm)</code> mounting holes per Sections A–A through D–D and Details E &amp; F.
                  </li>
                </ul>

                <div className="flex flex-wrap gap-3">
                  <IbisButton href="/docs/SAL-002.pdf" size="md" external>
                    <FileText className="w-4 h-4" />
                    <span>View SAL-002 Spec PDF</span>
                  </IbisButton>
                  <IbisButton href="/contact-us" variant="outline" size="md">
                    Request VSC Quote
                  </IbisButton>
                </div>
              </div>

              <InteractiveGallery
                views={VSC_GALLERY_VIEWS}
                onZoom={setLightboxImage}
                thumbCols={5}
              />
            </div>

            {/* VSC Engineering Specifications Table from SAL-002.pdf */}
            <div className="mt-8 pt-7 border-t border-[var(--yellow-border)]">
              <h4 className="text-[19px] sm:text-[21px] text-[var(--yellow-light)] mb-4">
                Collector Vertical Sleeve (VSC) Specifications &amp; Dimensions — SAL-002
              </h4>
              <div className="overflow-x-auto rounded-lg border border-[var(--yellow-border)]">
                <table className="w-full min-w-[720px] border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="bg-[var(--bg-alt)] border-b border-[var(--yellow-border)] text-[var(--yellow)] uppercase text-[12px] tracking-wider">
                      <th className="py-3.5 px-4 font-bold">Unit Size</th>
                      <th className="py-3.5 px-4 font-bold">Configuration</th>
                      <th className="py-3.5 px-4 font-bold">Normal CFM / CMH</th>
                      <th className="py-3.5 px-4 font-bold">Overall Length (OAL)</th>
                      <th className="py-3.5 px-4 font-bold">Mounting Span</th>
                      <th className="py-3.5 px-4 font-bold">Height / Sleeve Drop</th>
                      <th className="py-3.5 px-4 font-bold">Sleeve Options</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 bg-[var(--bg-charcoal)]">
                    {VSC_SPEC_TABLE.map((row) => (
                      <tr key={row.unitSize} className="hover:bg-[var(--bg-card-hover)] transition-colors">
                        <td className="py-3.5 px-4 font-bold text-[var(--yellow)] whitespace-nowrap">
                          {row.unitSize}
                        </td>
                        <td className="py-3.5 px-4 text-white whitespace-nowrap">{row.boxes}</td>
                        <td className="py-3.5 px-4 text-[var(--text-body)] whitespace-nowrap">{row.airflow}</td>
                        <td className="py-3.5 px-4 text-[var(--text-body)] whitespace-nowrap">{row.oal}</td>
                        <td className="py-3.5 px-4 text-[var(--text-body)] whitespace-nowrap">{row.mountingSpan}</td>
                        <td className="py-3.5 px-4 text-[var(--text-body)] whitespace-nowrap">
                          {row.typicalHeight} / {row.sleeveDrop}
                        </td>
                        <td className="py-3.5 px-4 text-[var(--text-muted)]">{row.sleeveOptions}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
                {VSC_DRAWING_NOTES.map((note) => (
                  <div
                    key={note.label}
                    className="bg-[var(--bg-alt)] border border-white/10 rounded-md px-3.5 py-2.5 text-[13px]"
                  >
                    <p className="font-bold text-[var(--yellow-light)] m-0 mb-0.5">{note.label}</p>
                    <p className="text-[var(--text-muted)] m-0">{note.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* 3E. Contamination Collectors */}
          <article className="grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-8 lg:gap-11 items-center bg-[var(--bg-charcoal)] border border-[var(--yellow-border)] rounded-xl p-6 sm:p-10">
            <div className="lg:order-1 order-2">
              <h3 className="text-[23px] sm:text-[26px] text-[var(--yellow)] mb-3.5">
                Contamination Collectors
              </h3>
              <p className="text-[16.5px] leading-[1.65] text-[var(--text-body)] m-0">
                The removable wire basket intercepts large debris before it reaches downstream fans and filters. For a unit, basket, access-door latch, seal, or sensor request, identify the flange connection size (CC-250 through CC-560) and share any reference on the component.
              </p>
            </div>
            <div className="lg:order-2 order-1">
              <InteractiveGallery
                views={CC_GALLERY_VIEWS}
                onZoom={setLightboxImage}
                compactStage
                thumbCols={3}
              />
            </div>
          </article>
        </div>
      </section>

      {/* ====================================================================
           SECTION 4: ALL EQUIPMENTS CATALOGUE (Sticky Sidebar + Filtered Grid)
           ==================================================================== */}
      <section
        id="all-equipments-catalogue"
        className="bg-[var(--bg-charcoal)] py-16 sm:py-20 border-t border-b border-[var(--yellow-border)]"
        aria-labelledby="catalogue-heading"
      >
        <div className="w-[92%] max-w-[1400px] mx-auto">
          <div className="text-center max-w-[820px] mx-auto mb-10">
            <h2 id="catalogue-heading" className="text-[26px] sm:text-[32px] text-[var(--yellow)] mb-2">
              Equipments Catalogue
            </h2>
            <p className="text-[16px] text-[var(--text-muted)] m-0">
              Filter by equipment series below or click any drawing to inspect full specifications.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[285px_minmax(0,1fr)] gap-8 items-start">
            {/* Sticky Sidebar */}
            <aside className="lg:sticky lg:top-6" aria-label="Equipments Category Navigation">
              <details className="bg-[var(--bg-card)] border border-[var(--yellow-border)] border-t-4 border-t-[var(--yellow)] rounded-lg overflow-hidden shadow-xl" open>
                <summary className="px-4 py-3.5 font-[family-name:var(--font-heading)] italic font-extrabold text-[15px] text-[var(--yellow)] bg-[var(--bg-alt)] border-b border-[var(--yellow-border)] cursor-pointer list-none flex items-center justify-between">
                  <span>Categories</span>
                  <span className="text-xs font-normal not-italic text-[var(--text-muted)]">
                    Filter
                  </span>
                </summary>
                <nav aria-label="Browse Equipments by Category" className="p-2">
                  <ul className="list-none m-0 p-0 flex flex-col gap-1.5">
                    <li>
                      <button
                        type="button"
                        onClick={() => handleSelectCategory("all")}
                        className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-[4px] font-[family-name:var(--font-heading)] text-[12.5px] font-bold text-left border-0 cursor-pointer transition-colors ${
                          activeCategory === "all"
                            ? "bg-[var(--yellow)] text-black"
                            : "bg-transparent text-[var(--text-body)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--yellow)]"
                        }`}
                      >
                        <span>All Equipments</span>
                        <span
                          className={`inline-flex items-center justify-center min-w-[26px] h-[22px] px-1.5 rounded-full text-[11px] font-bold ${
                            activeCategory === "all"
                              ? "bg-black/15 text-black"
                              : "bg-[var(--bg-alt)] text-[var(--yellow)] border border-[var(--yellow-border)]"
                          }`}
                        >
                          {EQUIPMENT_ITEMS.length}
                        </span>
                      </button>
                    </li>

                    {EQUIPMENT_CATEGORIES.map((cat) => {
                      const count = EQUIPMENT_ITEMS.filter((i) => i.category === cat.id).length;
                      const active = activeCategory === cat.id;
                      return (
                        <li key={cat.id}>
                          <button
                            type="button"
                            onClick={() => handleSelectCategory(cat.id)}
                            className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-[4px] font-[family-name:var(--font-heading)] text-[12px] font-bold leading-[1.35] text-left border-0 cursor-pointer transition-colors ${
                              active
                                ? "bg-[var(--yellow)] text-black"
                                : "bg-transparent text-[var(--text-body)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--yellow)]"
                            }`}
                          >
                            <span>{cat.name}</span>
                            <span
                              className={`inline-flex items-center justify-center min-w-[26px] h-[22px] px-1.5 rounded-full text-[11px] font-bold shrink-0 ${
                                active
                                  ? "bg-black/15 text-black"
                                  : "bg-[var(--bg-alt)] text-[var(--yellow)] border border-[var(--yellow-border)]"
                              }`}
                            >
                              {count}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </details>
            </aside>

            {/* Catalogue Groups */}
            <div className="flex flex-col gap-10">
              {visibleCategories.map((cat) => {
                const catItems = EQUIPMENT_ITEMS.filter((i) => i.category === cat.id);
                return (
                  <div key={cat.id} id={`cat-${cat.id}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 mb-5 border-b-2 border-[var(--yellow-border)]">
                      <div>
                        <h3 className="text-[20px] sm:text-[22px] text-[var(--yellow)] m-0">
                          {cat.name}
                        </h3>
                        {cat.description && (
                          <p className="text-sm text-[var(--text-muted)] mt-1.5 mb-0 max-w-[780px]">
                            {cat.description}
                          </p>
                        )}
                      </div>
                      <span className="font-[family-name:var(--font-heading)] text-xs font-bold tracking-wider text-[var(--yellow-light)] bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded px-2.5 py-1">
                        {cat.drawingRef}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4.5">
                      {catItems.map((item) => (
                        <article
                          key={item.id}
                          className="flex flex-col bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-lg overflow-hidden shadow-md transition-all duration-200 hover:-translate-y-1 hover:border-[var(--yellow)]"
                        >
                          <figure className="m-0 flex flex-col">
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxImage({
                                  src: item.image,
                                  alt: item.name,
                                  caption: item.lightboxAlt || item.name,
                                })
                              }
                              aria-label={`Zoom ${item.name}`}
                              className="group relative flex items-center justify-center w-full h-[195px] p-3.5 bg-[#f8fafc] border-0 cursor-zoom-in"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={item.image}
                                alt={item.name}
                                width={item.width}
                                height={item.height}
                                loading="lazy"
                                className="w-full h-full object-contain"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute right-2 top-2 w-[26px] h-[26px] rounded-full bg-black/85 text-[var(--yellow)] border border-[var(--yellow-border-hover)] flex items-center justify-center opacity-0 scale-90 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </span>
                            </button>
                            <figcaption className="font-[family-name:var(--font-heading)] text-[0.84rem] font-bold text-[var(--yellow)] text-center px-2.5 py-2 bg-[var(--bg-alt)] border-t border-[var(--yellow-border)]">
                              {item.name}
                            </figcaption>
                          </figure>

                          <dl className="m-0 px-3.5 py-3 flex flex-col gap-1.5 text-[12.5px] leading-[1.4] border-t border-white/10 flex-1">
                            {item.specs.map((spec) => (
                              <div key={spec.label} className="flex justify-between gap-2">
                                <dt className="font-bold text-white shrink-0">{spec.label}</dt>
                                <dd className="m-0 text-[var(--text-muted)] text-right">
                                  {spec.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </article>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
           SECTION 5: HELP US CHECK THE FIT BEFORE YOU ORDER
           ==================================================================== */}
      <section className="bg-black py-16 sm:py-20" aria-labelledby="check-fit-heading">
        <div className="w-[92%] max-w-[1020px] mx-auto bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-xl p-6 sm:p-11 shadow-2xl">
          <div className="max-w-[780px] mx-auto text-center mb-8">
            <h2 id="check-fit-heading" className="text-[25px] sm:text-[30px] text-[var(--yellow)] mb-3">
              Help Us Check the Fit Before You Order
            </h2>
            <p className="text-[16.5px] text-[var(--text-body)] m-0">
              When reviewing{" "}
              <strong className="text-white">equipments and spare parts</strong>, we check how each item connects, mounts, or seals in the assembly. Include the details that apply to the equipment or part you need.
            </p>
          </div>

          <ul className="list-none m-0 p-0 grid grid-cols-1 md:grid-cols-2 gap-6 mb-7">
            <li className="bg-[var(--bg-charcoal)] border border-[var(--yellow-border)] border-l-4 border-l-[var(--yellow)] rounded-lg p-6">
              <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-4">
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[var(--yellow)] text-black font-extrabold text-sm shrink-0"
                >
                  01
                </span>
                <div className="flex gap-2.5">
                  {[
                    {
                      src: "/images/products/part-pressure-sensor.png",
                      caption: "PRESSURE SENSOR OPTION",
                    },
                    {
                      src: "/images/products/part-dwyer-gauge.png",
                      caption: "DWYER GAUGE",
                    },
                  ].map((thumb) => (
                    <figure
                      key={thumb.caption}
                      className="m-0 w-[96px] border border-[var(--yellow-border)] rounded overflow-hidden bg-[#f8fafc]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxImage({
                            src: thumb.src,
                            alt: thumb.caption,
                            caption: thumb.caption,
                          })
                        }
                        aria-label={`Zoom ${thumb.caption}`}
                        className="flex items-center justify-center w-full h-[60px] p-1 bg-transparent border-0 cursor-zoom-in"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={thumb.src}
                          alt={thumb.caption}
                          loading="lazy"
                          className="w-full h-full object-contain"
                        />
                      </button>
                      <figcaption className="text-[9.5px] font-bold leading-[1.2] text-[var(--yellow)] bg-[var(--bg-alt)] border-t border-[var(--yellow-border)] px-1 py-1 text-center">
                        {thumb.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
              <p className="text-[15.5px] leading-[1.6] text-[var(--text-body)] m-0">
                <strong className="text-white">Mechanical and fabricated parts.</strong> Send the connection details and current drawing revision. Point out any changes made since the drawing or previous order.
              </p>
            </li>

            <li className="bg-[var(--bg-charcoal)] border border-[var(--yellow-border)] border-l-4 border-l-[var(--yellow)] rounded-lg p-6">
              <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-4">
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[var(--yellow)] text-black font-extrabold text-sm shrink-0"
                >
                  02
                </span>
                <div className="flex gap-2.5">
                  {[
                    {
                      src: "/images/products/mac-manifold-exploded-sleeve.png",
                      caption: "FLAT BOTTOM — SLEEVE",
                    },
                    {
                      src: "/images/products/part-barb-fitting.png",
                      caption: "BARB FITTING (DOOR) OPTION",
                    },
                  ].map((thumb) => (
                    <figure
                      key={thumb.caption}
                      className="m-0 w-[96px] border border-[var(--yellow-border)] rounded overflow-hidden bg-[#f8fafc]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxImage({
                            src: thumb.src,
                            alt: thumb.caption,
                            caption: thumb.caption,
                          })
                        }
                        aria-label={`Zoom ${thumb.caption}`}
                        className="flex items-center justify-center w-full h-[60px] p-1 bg-transparent border-0 cursor-zoom-in"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={thumb.src}
                          alt={thumb.caption}
                          loading="lazy"
                          className="w-full h-full object-contain"
                        />
                      </button>
                      <figcaption className="text-[9.5px] font-bold leading-[1.2] text-[var(--yellow)] bg-[var(--bg-alt)] border-t border-[var(--yellow-border)] px-1 py-1 text-center">
                        {thumb.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
              <p className="text-[15.5px] leading-[1.6] text-[var(--text-body)] m-0">
                <strong className="text-white">Filter media.</strong> Share the documented grade or mesh, the material being filtered, and operating conditions. Include photos of seams, closures, and attachment points where relevant.
              </p>
            </li>
          </ul>

          <div className="bg-[var(--bg-alt)] border-l-4 border-l-[var(--yellow)] rounded px-5 py-4">
            <Link
              href="/blog/replacing-drum-filter-media-what-to-confirm-before-you-order"
              className="font-[family-name:var(--font-heading)] font-bold text-[15px] text-[var(--yellow)] no-underline inline-flex items-center gap-2 hover:underline"
            >
              <span>See the Drum Filter Media Ordering Guide</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================================================
           SECTION 6: KEEP OLDER EQUIPMENT SUPPLIED
           ==================================================================== */}
      <section className="bg-[var(--bg-charcoal)] py-16 sm:py-20 border-t border-[var(--yellow-border)]/30" aria-labelledby="older-equipment-heading">
        <div className="w-[92%] max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-12 items-center">
          <div>
            <h2 id="older-equipment-heading" className="text-[26px] sm:text-[32px] text-[var(--yellow)] mb-4">
              Keep Older Equipment Supplied
            </h2>
            <p className="text-[16.5px] leading-[1.65] text-[var(--text-body)] mb-4">
              We supply{" "}
              <strong className="text-white">industrial filter replacement parts</strong> and media for older IBIS, Vee Max, and Circle Vee equipment. We also review dust collector equipment and spare-part requests for selected third-party systems.
            </p>
            <p className="text-[16.5px] leading-[1.65] text-[var(--text-body)] mb-6">
              A previous IBIS order or assembly drawing can help us trace replacement components for filtration systems when the original part number is missing. If you only have part of the drawing, show us which assembly it refers to.
            </p>
            <IbisButton href="/contact-us" size="md">
              Request an Equipment Quote
            </IbisButton>
          </div>

          <figure className="m-0 bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-lg overflow-hidden shadow-xl">
            <button
              type="button"
              onClick={() =>
                setLightboxImage({
                  src: "/images/products/mac-manifold-150-external-bag.png",
                  alt: "MAC-150, RS — SLIDE GATE / EXTERNAL BAG",
                  caption: "MAC-150, RS — SLIDE GATE / EXTERNAL BAG",
                })
              }
              aria-label="Enlarge MAC-150, RS SLIDE GATE / EXTERNAL BAG"
              className="group relative flex items-center justify-center w-full h-[300px] sm:h-[380px] p-5 bg-[#f8fafc] border-0 cursor-zoom-in"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/products/mac-manifold-150-external-bag.png"
                alt="MAC-150, RS — SLIDE GATE / EXTERNAL BAG"
                width={886}
                height={1400}
                loading="lazy"
                className="w-full h-full object-contain"
              />
              <span
                aria-hidden="true"
                className="absolute right-3 top-3 w-7 h-7 rounded-full bg-black/85 text-[var(--yellow)] border border-[var(--yellow-border-hover)] flex items-center justify-center opacity-0 scale-90 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100"
              >
                <Plus className="w-4 h-4" />
              </span>
            </button>
            <figcaption className="font-[family-name:var(--font-heading)] text-[0.86rem] font-bold text-[var(--yellow)] text-center px-4 py-2.5 bg-[var(--bg-alt)] border-t border-[var(--yellow-border)]">
              MAC-150, RS — SLIDE GATE / EXTERNAL BAG
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ====================================================================
           SECTION 7: REQUEST EQUIPMENTS & REPLACEMENT PARTS
           ==================================================================== */}
      <section className="relative bg-black pt-16 pb-28 sm:pt-20 sm:pb-32" aria-labelledby="request-equipments-heading">
        <div className="w-[92%] max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-12 items-center relative z-[5]">
          <figure className="m-0 bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-lg overflow-hidden shadow-xl">
            <button
              type="button"
              onClick={() =>
                setLightboxImage({
                  src: "/images/products/mac-turbo-50-flat-bottom.png",
                  alt: "MAC-50, CCW — FLAT BOTTOM",
                  caption: "MAC-50, CCW — FLAT BOTTOM",
                })
              }
              aria-label="Enlarge MAC-50, CCW"
              className="group relative flex items-center justify-center w-full h-[300px] sm:h-[380px] p-5 bg-[#f8fafc] border-0 cursor-zoom-in"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/products/mac-turbo-50-flat-bottom.png"
                alt="MAC-50, CCW — FLAT BOTTOM"
                width={796}
                height={1400}
                loading="lazy"
                className="w-full h-full object-contain"
              />
              <span
                aria-hidden="true"
                className="absolute right-3 top-3 w-7 h-7 rounded-full bg-black/85 text-[var(--yellow)] border border-[var(--yellow-border-hover)] flex items-center justify-center opacity-0 scale-90 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100"
              >
                <Plus className="w-4 h-4" />
              </span>
            </button>
            <figcaption className="font-[family-name:var(--font-heading)] text-[0.86rem] font-bold text-[var(--yellow)] text-center px-4 py-2.5 bg-[var(--bg-alt)] border-t border-[var(--yellow-border)]">
              MAC-50, CCW — FLAT BOTTOM
            </figcaption>
          </figure>

          <div>
            <h2 id="request-equipments-heading" className="text-[26px] sm:text-[32px] text-[var(--yellow)] mb-4">
              Request Equipments &amp; Replacement Parts
            </h2>
            <p className="text-[16.5px] leading-[1.65] text-[var(--text-body)] mb-5">
              If you’re sourcing dust collector equipments or replacement parts for a shutdown, give us the date the items must be on site and the date the work begins.
            </p>
            <ul className="list-none m-0 p-0 space-y-3 mb-5">
              {[
                { label: "Machine.", text: "Make, model, and serial number, if available." },
                {
                  label: "Item.",
                  text: "Description, drawing or part reference (e.g. VSC-100, MAC-150), quantity, and relevant photos or specs.",
                },
                { label: "Delivery.", text: "Ship-to location and required arrival date." },
                { label: "Contact.", text: "Your name, company, email, and phone number." },
              ].map((row) => (
                <li
                  key={row.label}
                  className="relative pl-5 text-[16px] leading-[1.6] text-[var(--text-body)]"
                >
                  <span className="absolute left-0 top-[0.58em] w-2 h-2 rounded-full bg-[var(--yellow)]" aria-hidden="true" />
                  <strong className="text-white">{row.label}</strong> {row.text}
                </li>
              ))}
            </ul>
            <p className="text-[16px] text-[var(--text-body)] mb-6">
              We’ll review the request, flag any details we still need, and confirm availability or fabrication requirements for the items we can supply.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <IbisButton href="/contact-us" size="md">
                Request an Equipment Quote
              </IbisButton>
              <IbisButton href={SITE_INFO.phoneHref} variant="outline" size="md">
                Call {SITE_INFO.phoneDisplay}
              </IbisButton>
            </div>
          </div>
        </div>

        <WaveDivider variant="to-charcoal" />
      </section>

      {/* ====================================================================
           SECTION 8: FREQUENTLY ASKED QUESTIONS
           ==================================================================== */}
      <section className="bg-[var(--bg-charcoal)] py-16 sm:py-20" aria-labelledby="equipments-faq-heading">
        <div className="w-[92%] max-w-[1080px] mx-auto">
          <h2 id="equipments-faq-heading" className="text-[26px] sm:text-[32px] text-center text-[var(--yellow)] mb-8">
            Frequently Asked Questions
          </h2>
          <FaqAccordion leftItems={EQUIPMENTS_FAQS} singleOpenPerColumn={false} />
        </div>
      </section>

      <LightboxModal image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </>
  );
}
