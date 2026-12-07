import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for IBIS International, Inc.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="How IBIS International, Inc. handles information submitted through our website."
        waveTo="charcoal"
      />

      <section className="bg-[var(--bg-charcoal)] py-14 sm:py-16">
        <div className="w-[90%] max-w-[840px] mx-auto bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-[18px] p-7 sm:p-10 space-y-6">
          <div>
            <h2 className="text-[22px] text-[var(--yellow)] mb-2">
              Information Collection and Use
            </h2>
            <p className="text-[16.5px] leading-[1.65] text-[var(--text-body)] m-0">
              {SITE_INFO.name} respects your privacy and is the sole owner of the information collected on this website. We collect contact and equipment details voluntarily submitted through our quote and enquiry forms solely to respond to your requests, prepare quotations, and support your filtration systems.
            </p>
          </div>

          <div>
            <h2 className="text-[22px] text-[var(--yellow)] mb-2">
              Confidentiality &amp; Third Parties
            </h2>
            <p className="text-[16.5px] leading-[1.65] text-[var(--text-body)] m-0">
              We do not sell, rent, or trade your personal or plant contact information to unrelated third parties. Technical drawings, serial numbers, and project specifications shared with our engineering and sales teams are handled confidentially.
            </p>
          </div>

          <div>
            <h2 className="text-[22px] text-[var(--yellow)] mb-2">
              Contact &amp; Policy Updates
            </h2>
            <p className="text-[16.5px] leading-[1.65] text-[var(--text-body)] m-0">
              If we update this privacy policy, changes will be posted on this page. For questions regarding your submitted data, contact us at{" "}
              <a href={`mailto:${SITE_INFO.email}`} className="underline">
                {SITE_INFO.email}
              </a>{" "}
              or call{" "}
              <a href={SITE_INFO.phoneHref} className="underline">
                {SITE_INFO.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
