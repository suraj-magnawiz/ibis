import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { IbisButton } from "@/components/ui/IbisButton";
import { PageHero } from "@/components/ui/PageHero";
import { STAFF_MEMBERS } from "@/data/staff";

export const metadata: Metadata = {
  title: "Our Staff",
  description:
    "Meet the IBIS International engineering, operations, and administrative team supporting process air filtration systems across the USA.",
};

export default function StaffPage() {
  return (
    <>
      <PageHero
        eyebrow="Leadership & Support"
        title="Our Staff"
        subtitle="Work directly with experienced engineers, operations specialists, and customer support staff who know IBIS process air filtration systems inside and out."
        waveTo="charcoal"
      />

      <section className="bg-[var(--bg-charcoal)] py-16">
        <div className="w-[90%] max-w-[1140px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {STAFF_MEMBERS.map((member, idx) => (
              <article
                key={member.email}
                className="relative flex flex-col bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-[18px] p-7 shadow-xl transition-all duration-200 hover:-translate-y-1 hover:border-[var(--yellow-border-hover)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-5 h-[4px] rounded-b-md"
                  style={{ background: "linear-gradient(90deg, var(--yellow), var(--yellow-light))" }}
                />
                <div className="mb-4 mt-1">
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-[var(--yellow-light)] mb-1">
                    0{idx + 1} · {member.role}
                  </span>
                  <h2 className="text-[24px] text-[var(--yellow)] m-0">{member.name}</h2>
                </div>

                <p className="text-[16px] leading-[1.65] text-[var(--text-body)] mb-6 flex-1">
                  {member.bio}
                </p>

                <div className="pt-4 border-t border-white/10">
                  <a
                    href={`mailto:${member.email}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[var(--yellow)] no-underline hover:underline"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{member.email}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <IbisButton href="/contact-us" size="md">
              Contact Our Team
            </IbisButton>
          </div>
        </div>
      </section>
    </>
  );
}
