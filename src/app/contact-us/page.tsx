import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { FullContactForm } from "@/components/forms/FullContactForm";
import { PageHero } from "@/components/ui/PageHero";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact IBIS International for process air filtration equipments, custom filter media, spare parts, or field service. Call 706-654-3232 or email sales@ibis-usa.com.",
};

export default function ContactUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Ibis International"
        subtitle="Thank you for visiting our website. One thing we hope to convey is our total dedication to professional, knowledgeable service and support for our clients."
        waveTo="charcoal"
      />

      <section className="bg-[var(--bg-charcoal)] py-16">
        <div className="w-[92%] max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 items-start">
          {/* Form Card */}
          <div className="bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-[18px] p-6 sm:p-9 shadow-2xl">
            <h2 className="text-[26px] sm:text-[30px] text-[var(--yellow)] mb-2">
              Request a Quote or Support
            </h2>
            <p className="text-[16px] text-[var(--text-muted)] mb-6">
              If you have any questions, equipment requirements, or spare-part inquiries, please submit the form below or contact a department directly.
            </p>
            <FullContactForm />
          </div>

          {/* Direct Contact & Department Directory */}
          <div className="space-y-6">
            <div className="bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-[18px] p-6 sm:p-7">
              <h2 className="text-[24px] text-[var(--yellow)] mb-4">Reach Out to Us</h2>
              <div className="space-y-3 text-[16px]">
                <p className="flex items-center gap-3 m-0 text-[var(--text-body)]">
                  <Phone className="w-5 h-5 text-[var(--yellow)] shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Phone:</strong>{" "}
                    <a href={SITE_INFO.phoneHref} className="font-bold no-underline hover:underline">
                      {SITE_INFO.phoneDisplay}
                    </a>
                  </span>
                </p>
                <p className="flex items-center gap-3 m-0 text-[var(--text-body)]">
                  <Mail className="w-5 h-5 text-[var(--yellow)] shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Email:</strong>{" "}
                    <a href={`mailto:${SITE_INFO.email}`} className="font-bold no-underline hover:underline">
                      {SITE_INFO.email}
                    </a>
                  </span>
                </p>
                <p className="flex items-start gap-3 m-0 text-[var(--text-body)]">
                  <MapPin className="w-5 h-5 text-[var(--yellow)] shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Mailing:</strong> P. O. Box 670, 9663 Jackson Trail Road, Hoschton, GA 30548
                    <br />
                    <strong className="text-white">Shipping:</strong> 312 Suit-B Industrial Blvd., Toccoa, GA 30577
                  </span>
                </p>
              </div>
            </div>

            <div className="bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-[18px] p-6 sm:p-7">
              <h3 className="text-[22px] text-[var(--yellow)] mb-4">Contact Our Departments</h3>
              <div className="space-y-4">
                {SITE_INFO.departments.map((dept) => (
                  <div
                    key={dept.email}
                    className="bg-[var(--bg-alt)] border border-white/10 rounded-lg px-4 py-3.5"
                  >
                    <p className="text-sm font-bold text-[var(--yellow-light)] m-0">
                      {dept.department}
                    </p>
                    <p className="text-[16px] font-bold text-white m-0 my-0.5">{dept.person}</p>
                    <a
                      href={`mailto:${dept.email}`}
                      className="text-sm text-[var(--yellow)] no-underline hover:underline"
                    >
                      {dept.email}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
