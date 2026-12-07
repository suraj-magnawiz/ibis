import Image from "next/image";
import { FooterContactForm } from "@/components/forms/FooterContactForm";
import { SITE_INFO } from "@/data/site";

export function ContactFooterBand() {
  return (
    <section
      id="contact-section"
      className="border-t border-[var(--yellow-border)] py-12 sm:py-14 shadow-[0_2px_18px_rgba(0,0,0,0.55)]"
      style={{
        background: "radial-gradient(circle at center, #141414 5%, #000000 100%)",
      }}
    >
      <div className="w-[90%] max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-7 items-start">
        {/* Column 1: Brand & Blurb */}
        <div>
          <div className="flex justify-center mb-5">
            <Image
              src="/images/brand/ibis-logo.webp"
              alt="IBIS International"
              width={1024}
              height={573}
              className="w-full max-w-[240px] h-auto drop-shadow-[0_10px_24px_rgba(0,0,0,0.7)]"
            />
          </div>
          <p className="text-center text-[16px] leading-[1.55] text-[var(--text-body)] m-0">
            IBIS International is a specialized U.S.-based supplier of parts and service for process air filtration and material-handling equipment.
          </p>
        </div>

        {/* Column 2: Hours, Contact, Shipping Address */}
        <div className="space-y-6 text-[16px] leading-[1.6]">
          <div>
            <h3 className="text-[24px] sm:text-[26px] text-[var(--yellow)] mb-2.5">
              Hours Of Operation
            </h3>
            <p className="m-0 text-[var(--text-body)]">
              {SITE_INFO.hours.map((h, i) => (
                <span key={h.label}>
                  <strong className="text-white">{h.label}:</strong> {h.value}
                  {i === 0 && <br />}
                </span>
              ))}
            </p>
          </div>

          <div>
            <h3 className="text-[24px] sm:text-[26px] text-[var(--yellow)] mb-2.5">
              Contact Us
            </h3>
            <p className="m-0 text-[var(--text-body)]">
              <strong className="text-white">Call:</strong>{" "}
              <a href={SITE_INFO.phoneHref} className="no-underline">
                {SITE_INFO.phoneDisplay}
              </a>
              <br />
              <strong className="text-white">Email:</strong>{" "}
              <a href={`mailto:${SITE_INFO.email}`} className="no-underline">
                {SITE_INFO.email}
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-[24px] sm:text-[26px] text-[var(--yellow)] mb-2.5">
              {SITE_INFO.shippingAddress.title}
            </h3>
            <p className="m-0 text-[var(--text-body)]">
              {SITE_INFO.shippingAddress.lines[0]}
              <br />
              {SITE_INFO.shippingAddress.lines[1]}
            </p>
          </div>
        </div>

        {/* Column 3: Mailing Address & Dark Map */}
        <div>
          <h3 className="text-[24px] sm:text-[26px] text-[var(--yellow)] mb-2.5">
            {SITE_INFO.mailingAddress.title}
          </h3>
          <div className="relative w-full h-[340px] rounded-lg overflow-hidden border border-[var(--yellow-border)] bg-[var(--bg-card)]">
            <iframe
              title="IBIS International Mailing Address Map — Hoschton, Georgia"
              src={SITE_INFO.mailingAddress.osmEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0 ibis-map-dark"
            />
            <div className="absolute inset-x-2.5 bottom-2.5 bg-[rgba(10,10,10,0.92)] border border-[var(--yellow-border-hover)] rounded-[6px] px-3 py-2.5 text-[13px] leading-[1.45] text-[var(--text-body)] backdrop-blur-sm">
              <p className="m-0 mb-1 font-bold text-[var(--yellow)] text-[14px]">
                {SITE_INFO.mailingAddress.company}
              </p>
              <p className="m-0 mb-1.5">
                {SITE_INFO.mailingAddress.lines.map((line, i) => (
                  <span key={line}>
                    {line}
                    {i < SITE_INFO.mailingAddress.lines.length - 1 && <br />}
                  </span>
                ))}
              </p>
              <a
                href={SITE_INFO.mailingAddress.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] font-bold text-[var(--yellow-light)] no-underline hover:underline"
              >
                Open in Google Maps &rarr;
              </a>
            </div>
          </div>
        </div>

        {/* Column 4: Footer Contact Form */}
        <div>
          <FooterContactForm />
        </div>
      </div>
    </section>
  );
}
