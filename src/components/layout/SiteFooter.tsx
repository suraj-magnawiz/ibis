import Link from "next/link";
import { SITE_INFO } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-black border-t border-[var(--yellow-border)] border-b border-b-[var(--border-subtle)] py-4">
      <div className="w-[94%] max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center">
        <div className="flex-1 text-center">
          <p className="m-0 text-[14px] font-bold leading-relaxed text-[var(--text-muted)]">
            &copy; {new Date().getFullYear()} {SITE_INFO.name} | All Rights Reserved |{" "}
            <Link href="/equipments" className="no-underline hover:underline">
              Equipments
            </Link>{" "}
            |{" "}
            <Link href="/privacy-policy" className="no-underline hover:underline">
              Privacy Policy
            </Link>
          </p>
        </div>

        <div className="flex items-center justify-center">
          <a
            href={SITE_INFO.facebookUrl}
            title="Follow on Facebook"
            aria-label="Follow on Facebook"
            target="_blank"
            rel="noopener noreferrer"
            className="w-[54px] h-[54px] rounded-[4px] bg-[var(--bg-card)] border border-[var(--yellow-border-hover)] text-[var(--yellow)] inline-flex items-center justify-center transition-all duration-200 hover:bg-[var(--yellow)] hover:text-black hover:-translate-y-0.5"
          >
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
              <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
