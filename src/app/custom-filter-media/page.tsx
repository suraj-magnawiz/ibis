import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import { CUSTOM_FILTER_MEDIA_DATA } from "@/data/services";

export const metadata: Metadata = {
  title: "Custom Filter Media for Process-Air Equipment",
  description:
    "Custom-sewn filter media, drum covers, collector sleeves, and filter screens cut and sewn in the USA by IBIS International.",
};

export default function CustomFilterMediaPage() {
  return <ServicePageTemplate data={CUSTOM_FILTER_MEDIA_DATA} eyebrow="Products · Custom Filter Media" />;
}
