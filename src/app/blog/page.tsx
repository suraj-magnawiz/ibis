import type { Metadata } from "next";
import { BlogListClient } from "@/components/blog/BlogListClient";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Blog & Technical Guides",
  description:
    "Technical guidance from IBIS International on spare parts stocking, filtration shutdown planning, drum filter media replacement, and dust collector troubleshooting.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Technical Resources"
        title="IBIS International Blog"
        subtitle="Practical maintenance and ordering guides for process air filtration, drum filters, collector sleeves, and dust collection spare parts."
        waveTo="charcoal"
      />
      <BlogListClient />
    </>
  );
}
