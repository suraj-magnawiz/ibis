import Link from "next/link";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { IbisButton } from "@/components/ui/IbisButton";
import { WaveDivider } from "@/components/ui/WaveDivider";
import type { ServicePageData } from "@/data/services";
import { SITE_INFO } from "@/data/site";

interface ServicePageTemplateProps {
  data: ServicePageData;
  eyebrow: string;
}

export function ServicePageTemplate({ data, eyebrow }: ServicePageTemplateProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-black pt-14 pb-28 sm:pt-18 sm:pb-32">
        <div className="w-[90%] max-w-[1000px] mx-auto text-center relative z-[5]">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[var(--yellow-light)] mb-3">
            {eyebrow}
          </p>
          <h1 className="text-[28px] sm:text-[38px] lg:text-[42px] font-black italic uppercase tracking-tight text-[var(--yellow)] mb-5">
            {data.heroTitle}
          </h1>
          <div className="space-y-4 max-w-[860px] mx-auto mb-7">
            {data.heroParagraphs.map((p) => (
              <p key={p} className="text-[17px] sm:text-[18px] leading-[1.6] text-[var(--text-body)] m-0">
                {p}
              </p>
            ))}
          </div>
          <p className="text-[16px] font-bold text-[var(--yellow-light)] mb-7">
            <span className="text-white">Industries We Serve:</span>{" "}
            {SITE_INFO.industries.join(" • ")}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <IbisButton href="#contact-section">{data.heroCtaLabel}</IbisButton>
            <IbisButton href="/equipments" variant="outline">
              Browse Equipments
            </IbisButton>
          </div>
        </div>
        <WaveDivider variant="to-charcoal" />
      </section>

      {/* 3-Column Capabilities / Media Categories */}
      <section className="relative bg-[var(--bg-charcoal)] pt-14 pb-28 sm:pb-32">
        <div className="w-[90%] max-w-[1180px] mx-auto relative z-[5]">
          <div className="text-center max-w-[820px] mx-auto mb-10">
            <h2 className="text-[26px] sm:text-[32px] text-[var(--yellow)] mb-3">
              {data.categoriesHeading}
            </h2>
            <p className="text-[17px] text-[var(--text-body)] m-0">{data.categoriesIntro}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {data.categories.map((cat) => (
              <article
                key={cat.title}
                className="relative bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-[18px] p-7 shadow-xl transition-all duration-200 hover:-translate-y-1 hover:border-[var(--yellow-border-hover)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-5 h-[4px] rounded-b-md"
                  style={{ background: "linear-gradient(90deg, var(--yellow), var(--yellow-light))" }}
                />
                <h3 className="text-[22px] text-[var(--yellow-light)] mt-2 mb-3.5">
                  {cat.title}
                </h3>
                {cat.body && (
                  <p className="text-[16px] leading-[1.65] text-[var(--text-body)] mb-3 last:mb-0">
                    {cat.body}
                  </p>
                )}
                {cat.bullets && (
                  <ul className="list-none m-0 p-0 space-y-2.5 mt-3">
                    {cat.bullets.map((b) => (
                      <li key={b.label} className="relative pl-5 text-[15.5px] leading-[1.6] text-[var(--text-body)]">
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-[0.58em] w-2 h-2 rounded-full bg-[var(--yellow)]"
                        />
                        <strong className="text-white">{b.label}</strong> {b.text}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
        <WaveDivider variant="to-black" />
      </section>

      {/* 4-Card What to Confirm / Equipment Types */}
      <section className="bg-black py-16 sm:py-20">
        <div className="w-[90%] max-w-[1180px] mx-auto">
          <div className="text-center max-w-[860px] mx-auto mb-10">
            <h2 className="text-[26px] sm:text-[32px] text-[var(--yellow)] mb-3">
              {data.confirmHeading}
            </h2>
            <p className="text-[17px] text-[var(--text-body)] m-0">{data.confirmIntro}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {data.confirmCards.map((card, idx) => (
              <article
                key={card.title}
                className="relative flex items-start gap-5 bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-[16px] p-6 sm:p-7"
              >
                <div
                  className="flex-none w-11 h-11 rounded-[10px] text-black flex items-center justify-center font-extrabold text-[17px]"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--yellow-deep), var(--yellow), var(--yellow-light))",
                  }}
                >
                  0{idx + 1}
                </div>
                <div>
                  <h3 className="text-[21px] text-white mb-2">{card.title}</h3>
                  <p className="text-[16px] leading-[1.65] text-[var(--text-body)] m-0">
                    {card.body}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-[var(--bg-charcoal)] border-l-4 border-l-[var(--yellow)] rounded-r-lg px-6 py-4 text-[16px] text-[var(--text-body)]">
            <p className="m-0">
              {data.confirmNote}{" "}
              <Link
                href="/blog/replacing-drum-filter-media-what-to-confirm-before-you-order"
                className="font-bold underline"
              >
                Read the Drum Filter Media Ordering Guide &rarr;
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Older Equipment & Request Quote Split */}
      <section className="relative bg-[var(--bg-charcoal)] pt-16 pb-28 sm:pb-32 border-t border-[var(--yellow-border)]/30">
        <div className="w-[90%] max-w-[1180px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-[5]">
          <article className="bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-[18px] p-7 sm:p-8">
            <h2 className="text-[24px] sm:text-[28px] text-[var(--yellow)] mb-4">
              {data.olderHeading}
            </h2>
            <div className="space-y-4">
              {data.olderParagraphs.map((p) => (
                <p key={p} className="text-[16.5px] leading-[1.65] text-[var(--text-body)] m-0">
                  {p}
                </p>
              ))}
            </div>
            {data.olderBullets && (
              <ul className="list-none m-0 p-0 space-y-3 mt-4">
                {data.olderBullets.map((b) => (
                  <li key={b.label} className="relative pl-5 text-[16px] text-[var(--text-body)]">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[0.58em] w-2 h-2 rounded-full bg-[var(--yellow)]"
                    />
                    <strong className="text-white">{b.label}</strong> {b.text}
                  </li>
                ))}
              </ul>
            )}
          </article>

          <article className="bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-[18px] p-7 sm:p-8">
            <h2 className="text-[24px] sm:text-[28px] text-[var(--yellow)] mb-4">
              {data.requestHeading}
            </h2>
            <p className="text-[16.5px] text-[var(--text-body)] mb-4">{data.requestIntro}</p>
            <ul className="list-none m-0 p-0 space-y-2.5 mb-4">
              {data.requestList.map((item, i) => (
                <li key={i} className="relative pl-5 text-[16px] text-[var(--text-body)]">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[0.58em] w-2 h-2 rounded-full bg-[var(--yellow)]"
                  />
                  {item.label && <strong className="text-white">{item.label} </strong>}
                  {item.text}
                </li>
              ))}
            </ul>
            <p className="text-[15.5px] text-[var(--text-muted)] mb-6">{data.requestClosing}</p>
            <div className="flex flex-wrap gap-3">
              <IbisButton href="/contact-us" size="md">
                Get a Quote
              </IbisButton>
              <IbisButton href={SITE_INFO.phoneHref} variant="outline" size="md">
                Call {SITE_INFO.phoneDisplay}
              </IbisButton>
            </div>
          </article>
        </div>
        <WaveDivider variant="to-black" />
      </section>

      {/* FAQs */}
      <section className="bg-black py-14 sm:py-16">
        <div className="w-[90%] max-w-[1080px] mx-auto">
          <h2 className="text-[26px] sm:text-[32px] text-center text-[var(--yellow)] mb-8">
            Before You Request a Quote
          </h2>
          <FaqAccordion leftItems={data.faqs} singleOpenPerColumn={false} />
        </div>
      </section>
    </>
  );
}
