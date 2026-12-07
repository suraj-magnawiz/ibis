import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import { SPARE_PARTS_DATA } from "@/data/services";

export const metadata: Metadata = {
  title: "Air Filtration System Spare Parts",
  description:
    "Industrial filter replacement parts, filter media, mechanical bearings/shafts/seals, and fabricated components for IBIS, Vee Max, Circle Vee, and selected third-party systems.",
};

export default function AirFiltrationSparePartsPage() {
  return <ServicePageTemplate data={SPARE_PARTS_DATA} eyebrow="Products · Replacement & Spare Parts" />;
}
