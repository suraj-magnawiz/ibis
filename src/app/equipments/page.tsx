import type { Metadata } from "next";
import { EquipmentsPageClient } from "@/components/equipments/EquipmentsPageClient";

export const metadata: Metadata = {
  title: "Equipments & Air Filtration Systems Catalogue",
  description:
    "Browse IBIS International industrial air filtration equipments including Trim Collectors (TC), Collector Vertical Sleeve (VSC), Multi Application Collectors (MAC), and Contamination Collectors.",
};

export default function EquipmentsPage() {
  return <EquipmentsPageClient />;
}
