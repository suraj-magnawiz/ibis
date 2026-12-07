"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PRIMARY_NAV } from "@/data/navigation";
import { SITE_INFO } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  function isActive(href: string, children?: { href: string }[]) {
    if (href === "/") return pathname === "/";
    if (pathname.startsWith(href)) return true;
    if (children?.some((c) => pathname.startsWith(c.href))) return true;
    return false;
  }

  return (
    <header className="relative z-50 bg-black border-b border-[var(--yellow-border)] shadow-[0_2px_18px_rgba(0,0,0,0.75)]">
      <div className="w-[98%] max-w-[1920px] mx-auto px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2.5 flex-nowrap">
        {/* Logo */}
        <div className="flex-initial w-[32%] sm:w-[24%] xl:w-[14%] min-w-0">
          <Link
            href="/"
            aria-label="IBIS International Home"
            className="inline-block w-full max-w-[185px]"
          >
            <Image
              src="/images/brand/ibis-logo.webp"
              alt="IBIS International"
              width={1024}
              height={573}
              priority
              className="w-full max-w-[185px] h-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
            />
          </Link>
        </div>

        {/* Nav + Mobile Toggle */}
        <div className="flex-1 flex items-center justify-end xl:justify-center min-w-0">
          <nav className="hidden xl:block w-full" aria-label="Primary Navigation">
            <ul className="list-none m-0 p-0 flex items-center justify-center gap-[clamp(8px,1vw,16px)] flex-nowrap">
              {PRIMARY_NAV.map((item) => {
                const active = isActive(item.href, item.children);
                const hasChildren = Boolean(item.children?.length);

                return (
                  <li
                    key={item.label}
                    className={`relative shrink-0 px-1.5 ${hasChildren ? "group" : ""}`}
                  >
                    <Link
                      href={item.href}
                      aria-haspopup={hasChildren ? "true" : undefined}
                      aria-current={active ? "page" : undefined}
                      className={`inline-flex items-center text-[clamp(11px,1vw,15px)] font-bold uppercase leading-[1.3] whitespace-nowrap py-3 no-underline transition-colors ${
                        active
                          ? "text-[var(--yellow)]"
                          : "text-[var(--text-body)] hover:text-[var(--yellow)]"
                      } ${hasChildren ? "pr-4 relative" : ""}`}
                    >
                      <span>{item.label}</span>
                      {hasChildren && (
                        <span
                          aria-hidden="true"
                          className="absolute right-0.5 top-1/2 w-[7px] h-[7px] border-r-2 border-b-2 border-current -translate-y-[65%] rotate-45 transition-transform duration-200 group-hover:-translate-y-[30%] group-hover:-rotate-[135deg] group-focus-within:-translate-y-[30%] group-focus-within:-rotate-[135deg]"
                        />
                      )}
                    </Link>

                    {hasChildren && item.children && (
                      <ul className="list-none m-0 py-2 absolute top-full left-0 w-[330px] max-w-[calc(100vw-32px)] bg-[var(--bg-charcoal)] border-t-4 border-[var(--yellow)] rounded-b-lg shadow-[0_12px_28px_rgba(0,0,0,0.75)] z-[999] opacity-0 invisible translate-y-1.5 transition-all duration-200 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0">
                        {item.children.map((child, idx) => (
                          <li
                            key={child.href}
                            className={idx > 0 ? "border-t border-white/10" : ""}
                          >
                            <Link
                              href={child.href}
                              className={`block px-5 py-3.5 text-[14px] font-semibold uppercase leading-[1.5] no-underline whitespace-normal transition-colors ${
                                pathname === child.href
                                  ? "text-[var(--yellow)] bg-[var(--bg-card-hover)]"
                                  : "text-[var(--text-body)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--yellow)]"
                              }`}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Hamburger Button (below xl / 1280px) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobileNavDrawer"
            className="xl:hidden inline-flex items-center justify-center bg-transparent border border-[var(--yellow-border)] rounded-[6px] px-3 py-2.5 cursor-pointer text-[var(--yellow)]"
          >
            <span className="flex flex-col gap-[5px] w-[26px]" aria-hidden="true">
              <span
                className={`block h-[3px] w-full bg-[var(--yellow)] rounded-[2px] transition-transform duration-200 ${
                  mobileOpen ? "translate-y-[8px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[3px] w-full bg-[var(--yellow)] rounded-[2px] transition-opacity duration-200 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-[3px] w-full bg-[var(--yellow)] rounded-[2px] transition-transform duration-200 ${
                  mobileOpen ? "-translate-y-[8px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        {/* Header Call CTA */}
        <div className="flex-initial w-[32%] sm:w-[24%] xl:w-[15%] min-w-0">
          <a
            href={SITE_INFO.phoneHref}
            className="block w-full text-center font-bold uppercase text-[12px] md:text-[15px] xl:text-[18px] px-2 py-2.5 leading-[1.3] whitespace-nowrap rounded-[3px] bg-[var(--yellow)] text-black border-2 border-[var(--yellow)] no-underline transition-all duration-300 hover:bg-black hover:text-[var(--yellow)]"
          >
            Call Now
          </a>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobileNavDrawer"
          aria-label="Mobile Navigation"
          className="xl:hidden bg-[var(--bg-charcoal)] border-t-[3px] border-t-[var(--yellow)] border-b border-b-[var(--yellow-border)] shadow-[0_12px_26px_rgba(0,0,0,0.85)]"
        >
          <ul className="list-none m-0 p-0">
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item.href, item.children);
              return (
                <li key={item.label} className="border-b border-white/10">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-5 py-3.5 text-[14px] font-bold uppercase no-underline transition-colors ${
                      active
                        ? "text-[var(--yellow)] bg-[var(--bg-card)]"
                        : "text-[var(--text-body)] hover:text-[var(--yellow)] hover:bg-[var(--bg-card)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="list-none m-0 p-0">
                      {item.children.map((child) => (
                        <li key={child.href} className="border-t border-white/5">
                          <Link
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className={`block pl-9 pr-5 py-3 text-[13px] font-semibold uppercase no-underline transition-colors ${
                              pathname === child.href
                                ? "text-[var(--yellow)] bg-[var(--bg-card)]"
                                : "text-[var(--text-muted)] hover:text-[var(--yellow)] hover:bg-[var(--bg-card)]"
                            }`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
