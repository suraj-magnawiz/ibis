import type { FaqItem } from "./home";

export type CategoryId = "trim" | "vsc" | "mac-turbo" | "mac-manifold" | "cc";

export interface EquipmentSpec {
  label: string;
  value: string;
}

export interface EquipmentItem {
  id: string;
  category: CategoryId;
  name: string;
  image: string;
  width: number;
  height: number;
  sliderMeta?: string;
  lightboxAlt?: string;
  specs: EquipmentSpec[];
}

export interface EquipmentCategory {
  id: CategoryId;
  name: string;
  drawingRef: string;
  description?: string;
}

export interface GalleryViewItem {
  id: string;
  label: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  group?: "turbo" | "manifold";
}

export interface VscSpecRow {
  unitSize: string;
  boxes: string;
  airflow: string;
  oal: string;
  mountingSpan: string;
  typicalHeight: string;
  sleeveDrop: string;
  sleeveOptions: string;
}

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    id: "trim",
    name: "TRIM COLLECTOR (TC)",
    drawingRef: "DWG NO. SAL-001",
  },
  {
    id: "vsc",
    name: "COLLECTOR VERTICAL SLEEVE (VSC)",
    drawingRef: "DWG NO. SAL-002",
    description:
      "Modular single-stage vertical single-sleeve collector series featuring 36.00\" typical air chamber boxes, 120.50\" vertical sleeve drop, and Ø0.50\" mounting flange geometry.",
  },
  {
    id: "mac-turbo",
    name: "COLLECTOR MULTIPLE APPLICATION (MAC) — TURBO",
    drawingRef: "DWG NO. SAL-006",
  },
  {
    id: "mac-manifold",
    name: "COLLECTOR MULTIPLE APPLICATION (MAC) — MANIFOLD",
    drawingRef: "DWG NO. SAL-007",
  },
  {
    id: "cc",
    name: "CONTAMINATION COLLECTOR",
    drawingRef: "DWG NO. SAL-007",
  },
];

export const VSC_SPEC_TABLE: VscSpecRow[] = [
  {
    unitSize: "VSC-50",
    boxes: "1 Box (Single)",
    airflow: "5,000 CFM / 8,500 CMH",
    oal: '36.15" (918 mm)',
    mountingSpan: '34.00" × 34.00" (864 × 864 mm)',
    typicalHeight: '146.50" (3721 mm)',
    sleeveDrop: '120.50" (3061 mm)',
    sleeveOptions: "Canton Flannel, 52 / 32 / 20 Mesh",
  },
  {
    unitSize: "VSC-100",
    boxes: "2 Boxes (Dual)",
    airflow: "10,000 CFM / 17,000 CMH",
    oal: '72.15" (1833 mm)',
    mountingSpan: '70.00" × 34.00" (1778 × 864 mm)',
    typicalHeight: '146.50" (3721 mm)',
    sleeveDrop: '120.50" (3061 mm)',
    sleeveOptions: "Canton Flannel, 52 / 32 / 20 Mesh",
  },
  {
    unitSize: "VSC-150",
    boxes: "3 Boxes (Triple)",
    airflow: "15,000 CFM / 25,500 CMH",
    oal: '108.15" (2747 mm)',
    mountingSpan: '106.00" × 34.00" (2692 × 864 mm)',
    typicalHeight: '146.50" (3721 mm)',
    sleeveDrop: '120.50" (3061 mm)',
    sleeveOptions: "Canton Flannel, 52 / 32 / 20 Mesh",
  },
  {
    unitSize: "VSC-200",
    boxes: "4 Boxes (Quad)",
    airflow: "20,000 CFM / 34,000 CMH",
    oal: '144.15" (3661 mm)',
    mountingSpan: '142.00" × 34.00" (3607 × 864 mm)',
    typicalHeight: '146.50" (3721 mm)',
    sleeveDrop: '120.50" (3061 mm)',
    sleeveOptions: "Canton Flannel, 52 / 32 / 20 Mesh",
  },
];

export const VSC_DRAWING_NOTES = [
  { label: "Drawing Reference", value: "DWG NO. SAL-002 (Rev 00) — Collector, Vertical Single Sleeve" },
  { label: "Typical Flange & Bay Pitch", value: '36.00" (914 mm) TYP Flange / 36.00" (914 mm) Bay Center-to-Center' },
  { label: "Mounting Holes (Detail E & F)", value: 'Ø0.50" (13 mm) TYP; 2.00" (51 mm) center-to-center at joined flanges' },
  { label: "Finish", value: "Match PO (See Parts for Material)" },
];

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  // Category 1: TRIM COLLECTOR (TC) — SAL-001
  {
    id: "tc-3-5",
    category: "trim",
    name: "TC- 3.5",
    image: "/images/products/trim-collector-tc-3-5.png",
    width: 616,
    height: 1100,
    sliderMeta: 'TRIM COLLECTOR (TC) · 3500 CFM / 6000 CMH · 12" X 12" / 12" X 24"',
    lightboxAlt: 'TC- 3.5 — TRIM COLLECTOR (3500 CFM / 6000 CMH)',
    specs: [
      { label: "Nominal", value: "3500 CFM / 6000 CMH" },
      { label: "Turbo Size", value: '12" X 12", 12" X 24"' },
      { label: "Sleeve", value: "Canton Flannel, 52 / 32 / 20 Mesh" },
    ],
  },
  {
    id: "tc-5",
    category: "trim",
    name: "TC- 5",
    image: "/images/products/trim-collector-tc-5.png",
    width: 562,
    height: 1100,
    sliderMeta: 'TRIM COLLECTOR (TC) · 5000 CFM / 8500 CMH · 12" X 12" / 12" X 24"',
    lightboxAlt: 'TC- 5 — TRIM COLLECTOR (5000 CFM / 8500 CMH)',
    specs: [
      { label: "Nominal", value: "5000 CFM / 8500 CMH" },
      { label: "Turbo Size", value: '12" X 12", 12" X 24"' },
      { label: "Sleeve", value: "Canton Flannel, 52 / 32 / 20 Mesh" },
    ],
  },
  {
    id: "tc-7-5",
    category: "trim",
    name: "TC- 7.5",
    image: "/images/products/trim-collector-tc-7-5.png",
    width: 446,
    height: 1100,
    sliderMeta: 'TRIM COLLECTOR (TC) · 7500 CFM / 12750 CMH · 12" X 12" / 12" X 24"',
    lightboxAlt: 'TC- 7.5 — TRIM COLLECTOR (7500 CFM / 12750 CMH)',
    specs: [
      { label: "Nominal", value: "7500 CFM / 12750 CMH" },
      { label: "Turbo Size", value: '12" X 12", 12" X 24"' },
      { label: "Sleeve", value: "Canton Flannel, 52 / 32 / 20 Mesh" },
    ],
  },
  {
    id: "tc-8",
    category: "trim",
    name: "TC- 8",
    image: "/images/products/trim-collector-tc-8.png",
    width: 638,
    height: 1100,
    sliderMeta: 'TRIM COLLECTOR (TC) · 8000 CFM / 13600 CMH · 18" X 24" / 24" X 12"',
    lightboxAlt: 'TC- 8 — TRIM COLLECTOR (8000 CFM / 13600 CMH)',
    specs: [
      { label: "Nominal", value: "8000 CFM / 13600 CMH" },
      { label: "Turbo Size", value: '18" X 24", 24" X 12"' },
      { label: "Sleeve", value: "Canton Flannel, 52 / 32 / 20 Mesh" },
    ],
  },
  {
    id: "tc-10",
    category: "trim",
    name: "TC- 10",
    image: "/images/products/trim-collector-tc-10.png",
    width: 591,
    height: 1100,
    sliderMeta: 'TRIM COLLECTOR (TC) · 10000 CFM / 17000 CMH · 18" X 24" / 24" X 12"',
    lightboxAlt: 'TC- 10 — TRIM COLLECTOR (10000 CFM / 17000 CMH)',
    specs: [
      { label: "Nominal", value: "10000 CFM / 17000 CMH" },
      { label: "Turbo Size", value: '18" X 24", 24" X 12"' },
      { label: "Sleeve", value: "Canton Flannel, 52 / 32 / 20 Mesh" },
    ],
  },
  {
    id: "tc-12",
    category: "trim",
    name: "TC- 12",
    image: "/images/products/trim-collector-tc-12.png",
    width: 487,
    height: 1100,
    sliderMeta: 'TRIM COLLECTOR (TC) · 12000 CFM / 20400 CMH · 18" X 24" / 24" X 12"',
    lightboxAlt: 'TC- 12 — TRIM COLLECTOR (12000 CFM / 20400 CMH)',
    specs: [
      { label: "Nominal", value: "12000 CFM / 20400 CMH" },
      { label: "Turbo Size", value: '18" X 24", 24" X 12"' },
      { label: "Sleeve", value: "Canton Flannel, 52 / 32 / 20 Mesh" },
    ],
  },
  {
    id: "tc-exploded-sleeve",
    category: "trim",
    name: "TRIM COLLECTOR — SLEEVE",
    image: "/images/products/trim-collector-exploded-sleeve.png",
    width: 1200,
    height: 1183,
    specs: [
      { label: "Assembly", value: "Air Take-Offs, Jacob Style Slide Gates, Internal Sleeve" },
      { label: "Inlet", value: "Rotates 360° (CW & CCW)" },
    ],
  },
  {
    id: "part-bd-sensor",
    category: "trim",
    name: "BD SENSOR OPTION",
    image: "/images/products/part-bd-sensor.png",
    width: 564,
    height: 632,
    specs: [{ label: "Detail", value: "DETAIL A — Pressure Sensor Option" }],
  },
  {
    id: "part-pressure-sensor",
    category: "trim",
    name: "PRESSURE SENSOR OPTION",
    image: "/images/products/part-pressure-sensor.png",
    width: 520,
    height: 631,
    specs: [{ label: "Detail", value: "DETAIL C — Pressure Sensor Option" }],
  },
  {
    id: "part-cover-plate",
    category: "trim",
    name: "COVER PLATE OPTION",
    image: "/images/products/part-cover-plate.png",
    width: 783,
    height: 498,
    specs: [{ label: "Detail", value: "DETAIL D — Cover Plate Option" }],
  },

  // Category 2 (NEW): COLLECTOR VERTICAL SLEEVE (VSC) — SAL-002
  {
    id: "vsc-50",
    category: "vsc",
    name: "VSC-50",
    image: "/images/products/vsc-50.png",
    width: 677,
    height: 1400,
    sliderMeta: 'COLLECTOR VERTICAL SLEEVE (VSC) · 5000 CFM / 8500 CMH · 36.15" OAL',
    lightboxAlt: 'VSC-50 — COLLECTOR VERTICAL SLEEVE (5000 CFM / 8500 CMH)',
    specs: [
      { label: "Normal Airflow", value: "5,000 CFM / 8,500 CMH" },
      { label: "Overall Length", value: '36.15" (918 mm) OAL' },
      { label: "Mounting Span", value: '34.00" × 34.00" (864 mm)' },
      { label: "Sleeve", value: "Canton Flannel, 52 / 32 / 20 Mesh" },
    ],
  },
  {
    id: "vsc-100",
    category: "vsc",
    name: "VSC-100",
    image: "/images/products/vsc-100.png",
    width: 781,
    height: 1400,
    sliderMeta: 'COLLECTOR VERTICAL SLEEVE (VSC) · 10000 CFM / 17000 CMH · 72.15" OAL',
    lightboxAlt: 'VSC-100 — COLLECTOR VERTICAL SLEEVE (10000 CFM / 17000 CMH)',
    specs: [
      { label: "Normal Airflow", value: "10,000 CFM / 17,000 CMH" },
      { label: "Overall Length", value: '72.15" (1833 mm) OAL' },
      { label: "Mounting Span", value: '70.00" × 34.00" (1778 × 864 mm)' },
      { label: "Sleeve", value: "Canton Flannel, 52 / 32 / 20 Mesh" },
    ],
  },
  {
    id: "vsc-150",
    category: "vsc",
    name: "VSC-150",
    image: "/images/products/vsc-150.png",
    width: 938,
    height: 1400,
    sliderMeta: 'COLLECTOR VERTICAL SLEEVE (VSC) · 15000 CFM / 25500 CMH · 108.15" OAL',
    lightboxAlt: 'VSC-150 — COLLECTOR VERTICAL SLEEVE (15000 CFM / 25500 CMH)',
    specs: [
      { label: "Normal Airflow", value: "15,000 CFM / 25,500 CMH" },
      { label: "Overall Length", value: '108.15" (2747 mm) OAL' },
      { label: "Mounting Span", value: '106.00" × 34.00" (2692 × 864 mm)' },
      { label: "Sleeve", value: "Canton Flannel, 52 / 32 / 20 Mesh" },
    ],
  },
  {
    id: "vsc-200",
    category: "vsc",
    name: "VSC-200",
    image: "/images/products/vsc-200.png",
    width: 1060,
    height: 1400,
    sliderMeta: 'COLLECTOR VERTICAL SLEEVE (VSC) · 20000 CFM / 34000 CMH · 144.15" OAL',
    lightboxAlt: 'VSC-200 — COLLECTOR VERTICAL SLEEVE (20000 CFM / 34000 CMH)',
    specs: [
      { label: "Normal Airflow", value: "20,000 CFM / 34,000 CMH" },
      { label: "Overall Length", value: '144.15" (3661 mm) OAL' },
      { label: "Mounting Span", value: '142.00" × 34.00" (3607 × 864 mm)' },
      { label: "Sleeve", value: "Canton Flannel, 52 / 32 / 20 Mesh" },
    ],
  },

  // Category 3: COLLECTOR MULTIPLE APPLICATION (MAC) — TURBO (SAL-006)
  {
    id: "mac-50-ccw",
    category: "mac-turbo",
    name: "MAC-50, CCW",
    image: "/images/products/mac-turbo-50-flat-bottom.png",
    width: 796,
    height: 1400,
    sliderMeta: "COLLECTOR MULTIPLE APPLICATION (MAC) · 5000 CFM / 8500 CMH · FLAT BOTTOM",
    lightboxAlt: "MAC-50, CCW — FLAT BOTTOM (5000 CFM / 8500 CMH)",
    specs: [
      { label: "Normal", value: "5000 CFM / 8500 CMH" },
      { label: "Type", value: "FLAT BOTTOM / SLIDE GATE / EXTERNAL BAG" },
      { label: "Wall Media", value: "Purple / Red, White / Orange" },
    ],
  },
  {
    id: "mac-75-1-ccw",
    category: "mac-turbo",
    name: "MAC-75-1, CCW",
    image: "/images/products/mac-turbo-75-1-flat-bottom.png",
    width: 478,
    height: 1100,
    sliderMeta: "COLLECTOR MULTIPLE APPLICATION (MAC) · 7500 CFM / 12800 CMH · FLAT BOTTOM",
    lightboxAlt: "MAC-75-1, CCW — FLAT BOTTOM (7500 CFM / 12800 CMH)",
    specs: [
      { label: "Normal", value: "7500 CFM / 12800 CMH" },
      { label: "Type", value: "FLAT BOTTOM / SLIDE GATE / EXTERNAL BAG" },
      { label: "Orientation", value: "CW / CCW" },
    ],
  },
  {
    id: "mac-75-2-cw",
    category: "mac-turbo",
    name: "MAC-75-2, CW",
    image: "/images/products/mac-turbo-75-2-flat-bottom.png",
    width: 649,
    height: 1100,
    sliderMeta: "COLLECTOR MULTIPLE APPLICATION (MAC) · 15000 CFM / 25500 CMH · FLAT BOTTOM",
    lightboxAlt: "MAC-75-2, CW — FLAT BOTTOM (15000 CFM / 25500 CMH)",
    specs: [
      { label: "Normal", value: "15000 CFM / 25500 CMH" },
      { label: "Type", value: "FLAT BOTTOM / SLIDE GATE / EXTERNAL BAG" },
      { label: "Fire Protection", value: "Standard / Advanced" },
    ],
  },
  {
    id: "mac-100-cw",
    category: "mac-turbo",
    name: "MAC-100, CW",
    image: "/images/products/mac-turbo-100-flat-bottom.png",
    width: 820,
    height: 1100,
    sliderMeta: "COLLECTOR MULTIPLE APPLICATION (MAC) · 10000 CFM / 17000 CMH · FLAT BOTTOM",
    lightboxAlt: "MAC-100, CW — FLAT BOTTOM (10000 CFM / 17000 CMH)",
    specs: [
      { label: "Normal", value: "10000 CFM / 17000 CMH" },
      { label: "Type", value: "FLAT BOTTOM / SLIDE GATE / EXTERNAL BAG" },
      { label: "Inner Sleeve Collar", value: '4" (Steel), 48" (Perf Steel)' },
    ],
  },
  {
    id: "mac-150-cw",
    category: "mac-turbo",
    name: "MAC-150, CW",
    image: "/images/products/mac-turbo-150-flat-bottom.png",
    width: 1191,
    height: 1400,
    sliderMeta: "COLLECTOR MULTIPLE APPLICATION (MAC) · 15000 CFM / 25500 CMH · FLAT BOTTOM",
    lightboxAlt: "MAC-150, CW — FLAT BOTTOM (15000 CFM / 25500 CMH)",
    specs: [
      { label: "Normal", value: "15000 CFM / 25500 CMH" },
      { label: "Type", value: "FLAT BOTTOM / SLIDE GATE / EXTERNAL BAG" },
      { label: "Sleeve", value: "Canton Flannel, 52 / 32 / 20 Mesh" },
    ],
  },
  {
    id: "mac-200-ccw",
    category: "mac-turbo",
    name: "MAC-200, CCW",
    image: "/images/products/mac-turbo-200-external-bag.png",
    width: 1079,
    height: 1400,
    sliderMeta: "COLLECTOR MULTIPLE APPLICATION (MAC) · 20000 CFM / 34000 CMH · SLIDE GATE / EXTERNAL BAG",
    lightboxAlt: "MAC-200, CCW — SLIDE GATE / EXTERNAL BAG (20000 CFM / 34000 CMH)",
    specs: [
      { label: "Normal", value: "20000 CFM / 34000 CMH" },
      { label: "Type", value: "SLIDE GATE / EXTERNAL BAG" },
      { label: "Fire Protection", value: "Advanced Fire Protection Setup" },
    ],
  },
  {
    id: "mac-cvs",
    category: "mac-turbo",
    name: "CVS",
    image: "/images/products/mac-turbo-cvs.png",
    width: 609,
    height: 1400,
    sliderMeta: "COLLECTOR MULTIPLE APPLICATION (MAC) · TURBO",
    lightboxAlt: "CVS — COLLECTOR MULTIPLE APPLICATION (MAC)",
    specs: [
      { label: "MAC Type", value: "CVS" },
      { label: "Discharge", value: 'Ø4" OD (102mm)' },
    ],
  },
  {
    id: "mac-floating-bag-collar",
    category: "mac-turbo",
    name: "FLOATING BAG COLLAR",
    image: "/images/products/mac-turbo-floating-bag-collar.png",
    width: 465,
    height: 1400,
    sliderMeta: "COLLECTOR MULTIPLE APPLICATION (MAC) · STAND WITH SLIDE GATE",
    lightboxAlt: "FLOATING BAG COLLAR — COLLECTOR MULTIPLE APPLICATION (MAC)",
    specs: [
      { label: "MAC Type", value: "FLOATING BAG COLLAR" },
      { label: "Stand", value: "Stand with Slide Gate" },
    ],
  },
  {
    id: "mac-exploded-sleeve",
    category: "mac-turbo",
    name: "SLEEVE (FLOATING BAG COLLAR)",
    image: "/images/products/mac-turbo-exploded-sleeve.png",
    width: 771,
    height: 1200,
    specs: [
      { label: "Sleeve Options", value: "Canton Flannel, 52 / 32 / 20 Mesh" },
      { label: "Inner Sleeve Collar", value: '4" (Steel), 48" (Perf Steel)' },
    ],
  },
  {
    id: "part-dwyer-gauge",
    category: "mac-turbo",
    name: "DWYER GAUGE",
    image: "/images/products/part-dwyer-gauge.png",
    width: 658,
    height: 800,
    specs: [{ label: "Option", value: "Pressure Gauge Option (SAL-006 / SAL-007)" }],
  },
  {
    id: "part-barb-fitting",
    category: "mac-turbo",
    name: "BARB FITTING (DOOR) OPTION",
    image: "/images/products/part-barb-fitting.png",
    width: 800,
    height: 800,
    specs: [{ label: "Detail", value: "DETAIL D — Barb Fitting (Door) Option" }],
  },

  // Category 4: COLLECTOR MULTIPLE APPLICATION (MAC) — MANIFOLD (SAL-007)
  {
    id: "mac-manifold-100-ds",
    category: "mac-manifold",
    name: "MAC-100, DS",
    image: "/images/products/mac-manifold-100-flat-bottom.png",
    width: 802,
    height: 1100,
    sliderMeta: "COLLECTOR MULTIPLE APPLICATION (MAC) · 10000 CFM / 17000 CMH · MANIFOLD",
    lightboxAlt: "MAC-100, DS — MANIFOLD FLAT BOTTOM (10000 CFM / 17000 CMH)",
    specs: [
      { label: "Normal", value: "10000 CFM / 17000 CMH" },
      { label: "Orientation", value: "Rear Side (RS), Door Side (DS)" },
      { label: "Type", value: "FLAT BOTTOM / SLIDE GATE / EXTERNAL BAG" },
    ],
  },
  {
    id: "mac-manifold-150-rs",
    category: "mac-manifold",
    name: "MAC-150, RS",
    image: "/images/products/mac-manifold-150-flat-bottom.png",
    width: 1069,
    height: 1400,
    sliderMeta: "COLLECTOR MULTIPLE APPLICATION (MAC) · 15000 CFM / 25500 CMH · MANIFOLD",
    lightboxAlt: "MAC-150, RS — MANIFOLD FLAT BOTTOM (15000 CFM / 25500 CMH)",
    specs: [
      { label: "Normal", value: "15000 CFM / 25500 CMH" },
      { label: "Orientation", value: "Rear Side (RS), Door Side (DS)" },
      { label: "Type", value: "FLAT BOTTOM" },
    ],
  },
  {
    id: "mac-manifold-200-ds",
    category: "mac-manifold",
    name: "MAC-200, DS",
    image: "/images/products/mac-manifold-200-flat-bottom.png",
    width: 1213,
    height: 1400,
    sliderMeta: "COLLECTOR MULTIPLE APPLICATION (MAC) · 20000 CFM / 34000 CMH · MANIFOLD",
    lightboxAlt: "MAC-200, DS — MANIFOLD FLAT BOTTOM (20000 CFM / 34000 CMH)",
    specs: [
      { label: "Normal", value: "20000 CFM / 34000 CMH" },
      { label: "Orientation", value: "Rear Side (RS), Door Side (DS)" },
      { label: "Fire Protection", value: "Standard / Advanced" },
    ],
  },
  {
    id: "mac-manifold-150-external",
    category: "mac-manifold",
    name: "MAC-150, RS — SLIDE GATE / EXTERNAL BAG",
    image: "/images/products/mac-manifold-150-external-bag.png",
    width: 886,
    height: 1400,
    specs: [
      { label: "Normal", value: "15000 CFM / 25500 CMH" },
      { label: "Note", value: "Manifold Can Be Rotated 180°" },
    ],
  },

  // Category 5: CONTAMINATION COLLECTOR — SAL-007
  {
    id: "cc-250-10",
    category: "cc",
    name: 'CC-250 - 10"',
    image: "/images/products/cc-250-10.png",
    width: 1026,
    height: 781,
    sliderMeta: "CONTAMINATION COLLECTOR · 1900–2400 CFM / 3200–4000 CMH",
    lightboxAlt: 'CC-250 - 10" — CONTAMINATION COLLECTOR (1900–2400 CFM)',
    specs: [
      { label: "Min / Max", value: "1900–2400 CFM / 3200–4000 CMH" },
      { label: "Flange Connection", value: "250" },
    ],
  },
  {
    id: "cc-300-12",
    category: "cc",
    name: 'CC-300 - 12"',
    image: "/images/products/cc-300-12.png",
    width: 1026,
    height: 781,
    sliderMeta: "CONTAMINATION COLLECTOR · 2700–3400 CFM / 4600–5750 CMH",
    lightboxAlt: 'CC-300 - 12" — CONTAMINATION COLLECTOR (2700–3400 CFM)',
    specs: [
      { label: "Min / Max", value: "2700–3400 CFM / 4600–5750 CMH" },
      { label: "Flange Connection", value: "300" },
    ],
  },
  {
    id: "cc-350-14",
    category: "cc",
    name: 'CC-350 - 14"',
    image: "/images/products/cc-350-14.png",
    width: 1042,
    height: 889,
    sliderMeta: "CONTAMINATION COLLECTOR · 3300–4600 CFM / 5600–7800 CMH",
    lightboxAlt: 'CC-350 - 14" — CONTAMINATION COLLECTOR (3300–4600 CFM)',
    specs: [
      { label: "Min / Max", value: "3300–4600 CFM / 5600–7800 CMH" },
      { label: "Flange Connection", value: "350" },
    ],
  },
  {
    id: "cc-400-16",
    category: "cc",
    name: 'CC-400 - 16"',
    image: "/images/products/cc-400-16.png",
    width: 1042,
    height: 889,
    sliderMeta: "CONTAMINATION COLLECTOR · 4800–6000 CFM / 8150–10200 CMH",
    lightboxAlt: 'CC-400 - 16" — CONTAMINATION COLLECTOR (4800–6000 CFM)',
    specs: [
      { label: "Min / Max", value: "4800–6000 CFM / 8150–10200 CMH" },
      { label: "Flange Connection", value: "400" },
    ],
  },
  {
    id: "cc-450-18",
    category: "cc",
    name: 'CC-450 - 18"',
    image: "/images/products/cc-450-18.png",
    width: 1004,
    height: 854,
    sliderMeta: "CONTAMINATION COLLECTOR · 6000–7800 CFM / 10200–13250 CMH",
    lightboxAlt: 'CC-450 - 18" — CONTAMINATION COLLECTOR (6000–7800 CFM)',
    specs: [
      { label: "Min / Max", value: "6000–7800 CFM / 10200–13250 CMH" },
      { label: "Flange Connection", value: "450" },
    ],
  },
  {
    id: "cc-500-20",
    category: "cc",
    name: 'CC-500 - 20"',
    image: "/images/products/cc-500-20.png",
    width: 916,
    height: 1024,
    sliderMeta: "CONTAMINATION COLLECTOR · 7500–9500 CFM / 12750–16150 CMH",
    lightboxAlt: 'CC-500 - 20" — CONTAMINATION COLLECTOR (7500–9500 CFM)',
    specs: [
      { label: "Min / Max", value: "7500–9500 CFM / 12750–16150 CMH" },
      { label: "Flange Connection", value: "500" },
    ],
  },
  {
    id: "cc-560-22",
    category: "cc",
    name: 'CC-560 - 22"',
    image: "/images/products/cc-560-22.png",
    width: 916,
    height: 1024,
    sliderMeta: "CONTAMINATION COLLECTOR · 8300–10500 CFM / 14100–17800 CMH",
    lightboxAlt: 'CC-560 - 22" — CONTAMINATION COLLECTOR (8300–10500 CFM)',
    specs: [
      { label: "Min / Max", value: "8300–10500 CFM / 14100–17800 CMH" },
      { label: "Flange Connection", value: "560" },
    ],
  },
];

export const SLIDER_EQUIPMENT_ITEMS: EquipmentItem[] = EQUIPMENT_ITEMS.filter(
  (item) => Boolean(item.sliderMeta)
);

export const MAC_GALLERY_VIEWS: GalleryViewItem[] = [
  {
    id: "mac-150-cw",
    label: "MAC-150, CW",
    src: "/images/products/mac-turbo-150-flat-bottom.png",
    alt: "MAC-150, CW",
    caption: "MAC-150, CW — FLAT BOTTOM",
    width: 1191,
    height: 1400,
    group: "turbo",
  },
  {
    id: "mac-200-ccw",
    label: "MAC-200, CCW",
    src: "/images/products/mac-turbo-200-external-bag.png",
    alt: "MAC-200, CCW",
    caption: "MAC-200, CCW — SLIDE GATE / EXTERNAL BAG",
    width: 1079,
    height: 1400,
    group: "turbo",
  },
  {
    id: "mac-sleeve",
    label: "SLEEVE",
    src: "/images/products/mac-turbo-exploded-sleeve.png",
    alt: "SLEEVE (FLOATING BAG COLLAR)",
    caption: "SLEEVE — FLOATING BAG COLLAR",
    width: 771,
    height: 1200,
    group: "turbo",
  },
  {
    id: "mac-cvs-view",
    label: "CVS",
    src: "/images/products/mac-turbo-cvs.png",
    alt: "CVS",
    caption: "CVS — COLLECTOR, MULTIPLE APPLICATION",
    width: 609,
    height: 1400,
    group: "turbo",
  },
  {
    id: "mac-collar",
    label: "FLOATING BAG COLLAR",
    src: "/images/products/mac-turbo-floating-bag-collar.png",
    alt: "FLOATING BAG COLLAR",
    caption: "FLOATING BAG COLLAR — STAND WITH SLIDE GATE",
    width: 465,
    height: 1400,
    group: "turbo",
  },
  {
    id: "mac-150-rs",
    label: "MAC-150, RS",
    src: "/images/products/mac-manifold-150-flat-bottom.png",
    alt: "MAC-150, RS",
    caption: "MAC-150, RS — FLAT BOTTOM",
    width: 1069,
    height: 1400,
    group: "manifold",
  },
  {
    id: "mac-200-ds",
    label: "MAC-200, DS",
    src: "/images/products/mac-manifold-200-flat-bottom.png",
    alt: "MAC-200, DS",
    caption: "MAC-200, DS — FLAT BOTTOM",
    width: 1213,
    height: 1400,
    group: "manifold",
  },
  {
    id: "mac-manifold-sleeve",
    label: "FLAT BOTTOM — SLEEVE",
    src: "/images/products/mac-manifold-exploded-sleeve.png",
    alt: "FLAT BOTTOM — SLEEVE",
    caption: "FLAT BOTTOM — SLEEVE (MANIFOLD)",
    width: 1089,
    height: 1200,
    group: "manifold",
  },
];

export const TRIM_GALLERY_VIEWS: GalleryViewItem[] = [
  {
    id: "trim-sleeve",
    label: "TRIM COLLECTOR — SLEEVE",
    src: "/images/products/trim-collector-exploded-sleeve.png",
    alt: "TRIM COLLECTOR — SLEEVE",
    caption: "TRIM COLLECTOR — SLEEVE",
    width: 1200,
    height: 1183,
  },
  {
    id: "trim-assembled",
    label: "TRIM COLLECTOR (TC)",
    src: "/images/products/trim-collector-assembled.png",
    alt: "TRIM COLLECTOR (TC)",
    caption: "TRIM COLLECTOR (TC)",
    width: 754,
    height: 1400,
  },
];

export const VSC_GALLERY_VIEWS: GalleryViewItem[] = [
  {
    id: "vsc-view-200",
    label: "VSC-200 (4-Box)",
    src: "/images/products/vsc-200.png",
    alt: "VSC-200 Collector Vertical Sleeve",
    caption: "VSC-200 — 20,000 CFM / 34,000 CMH (4 Air Chamber Boxes)",
    width: 1060,
    height: 1400,
  },
  {
    id: "vsc-view-150",
    label: "VSC-150 (3-Box)",
    src: "/images/products/vsc-150.png",
    alt: "VSC-150 Collector Vertical Sleeve",
    caption: "VSC-150 — 15,000 CFM / 25,500 CMH (3 Air Chamber Boxes)",
    width: 938,
    height: 1400,
  },
  {
    id: "vsc-view-100",
    label: "VSC-100 (2-Box)",
    src: "/images/products/vsc-100.png",
    alt: "VSC-100 Collector Vertical Sleeve",
    caption: "VSC-100 — 10,000 CFM / 17,000 CMH (2 Air Chamber Boxes)",
    width: 781,
    height: 1400,
  },
  {
    id: "vsc-view-50",
    label: "VSC-50 (1-Box)",
    src: "/images/products/vsc-50.png",
    alt: "VSC-50 Collector Vertical Sleeve",
    caption: "VSC-50 — 5,000 CFM / 8,500 CMH (1 Air Chamber Box)",
    width: 677,
    height: 1400,
  },
  {
    id: "vsc-view-dim",
    label: "SAL-002 Dimensions",
    src: "/images/products/vsc-dimensions-sal-002.png",
    alt: "SAL-002 Sheet 2 Dimensional & Mounting Hole Drawing",
    caption: "DWG NO. SAL-002 (Sheet 2) — Dimensions, Sections A–D & Mounting Details E/F",
    width: 2200,
    height: 1410,
  },
];

export const CC_GALLERY_VIEWS: GalleryViewItem[] = [
  {
    id: "cc-500-560",
    label: "CC-500 & CC-560",
    src: "/images/products/contamination-collector-cc500-560.png",
    alt: "CC-500 & CC-560",
    caption: "CC-500 & CC-560",
    width: 1400,
    height: 923,
  },
  {
    id: "cc-350-450",
    label: "CC-350, CC-400 & CC-450",
    src: "/images/products/contamination-collector-cc350-450.png",
    alt: "CC-350, CC-400 & CC-450",
    caption: "CC-350, CC-400 & CC-450",
    width: 1400,
    height: 837,
  },
  {
    id: "cc-250-300",
    label: "CC-250 & CC-300",
    src: "/images/products/contamination-collector-cc250-300.png",
    alt: "CC-250 & CC-300",
    caption: "CC-250 & CC-300",
    width: 1400,
    height: 910,
  },
];

export const EQUIPMENTS_FAQS: FaqItem[] = [
  {
    id: "eq-faq-1",
    question: "Can I request equipment or parts for several machines at once?",
    answer:
      "Yes. Group the items by machine and keep each item’s quantity, photos, and drawings with the corresponding equipment.",
    defaultOpen: true,
  },
  {
    id: "eq-faq-2",
    question: "Are holding bands and collars included with replacement filter media?",
    answer:
      "Check the quote for the hardware it covers. List any holding bands, collars, or seals you need so we can confirm which items are included.",
    defaultOpen: true,
  },
  {
    id: "eq-faq-3",
    question: "Should I send a used filter media sample?",
    answer:
      "Contact us before shipping. Tell us what the media collected and describe its condition. Used media can stretch or distort, so we’ll confirm whether a sample will help and how to prepare it.",
  },
  {
    id: "eq-faq-4",
    question: "How soon can I receive equipment or replacement parts?",
    answer:
      "Lead time depends on the item, quantity, fabrication requirements, and shipping destination. Ask us to confirm timing before you schedule the work.",
  },
  {
    id: "eq-faq-5",
    question: "Can I order a finer filter media grade?",
    answer:
      "Ask us to review the application first. A finer grade can change airflow resistance. We’ll consider capture requirements, airflow, and the cleaning method when reviewing the proposed grade.",
  },
  {
    id: "eq-faq-6",
    question: "Can IBIS install the equipment or replacement parts?",
    answer:
      "Send your plant location, equipment details, and planned work. We’ll confirm whether on-site service is available for that job and what it can cover.",
  },
];
