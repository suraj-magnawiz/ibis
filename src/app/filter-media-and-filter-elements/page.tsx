import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import { FILTER_MEDIA_ELEMENTS_DATA } from "@/data/services";

export const metadata: Metadata = {
  title: "Replacement Filter Media & Filter Elements",
  description:
    "Replacement filter media, collector sleeves, disk pre-separator screens, and industrial filter elements for process air equipment.",
};

export default function FilterMediaAndElementsPage() {
  return (
    <ServicePageTemplate
      data={FILTER_MEDIA_ELEMENTS_DATA}
      eyebrow="Products · Filter Media & Elements"
    />
  );
}
