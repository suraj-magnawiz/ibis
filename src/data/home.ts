export interface HeroSlide {
  src: string;
  alt: string;
}

export interface SupportCard {
  title: string;
  body: string;
}

export interface EquipmentCategoryCard {
  number: string;
  title: string;
  items?: { label: string; description: string }[];
  types?: string;
  description?: string;
  href?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export const HERO_SLIDES: HeroSlide[] = [
  { src: "/images/hero/Hero-Products5a.jpg", alt: "IBIS Industrial Air Filtration Equipment Slide 1" },
  { src: "/images/hero/Hero-Products2.jpg", alt: "IBIS Industrial Air Filtration Equipment Slide 2" },
  { src: "/images/hero/Hero-Products4.jpg", alt: "IBIS Industrial Air Filtration Equipment Slide 3" },
  { src: "/images/hero/Hero-Products1.jpg", alt: "IBIS Industrial Air Filtration Equipment Slide 4" },
  { src: "/images/hero/Hero-Products3.jpg", alt: "IBIS Industrial Air Filtration Equipment Slide 5" },
];

export const PARTS_SUPPORT_CARDS: SupportCard[] = [
  {
    title: "Filter Media and Elements",
    body: "Source replacement media for drum, Vee Max, and disk filters, along with filter bags, sleeves, and elements for supported collectors. For MAC and trim collector sleeves, options include Canton flannel and 20-, 32-, or 52-mesh materials, depending on the application and equipment configuration.",
  },
  {
    title: "Spare and Wear Parts",
    body: "We supply air filtration equipment spare parts for mechanical assemblies and media mounting, including bearings, shafts, seals, and holding bands. Collector replacement hardware includes access-door latches and sleeve holding components.",
  },
  {
    title: "Fabricated Replacement Components",
    body: "Request air filtration system replacement components built as needed for your equipment. Share an existing drawing, part reference, or photographs with dimensions so we can review the component’s geometry, connection points, and fabrication requirements.",
  },
  {
    title: "Equipment Service",
    body: "Arrange industrial filtration equipment service for existing filters, collectors, and supported material-handling systems. Service enquiries can cover mechanical wear, uneven nozzle cleaning, reduced airflow, and material buildup, with the work scoped to your equipment and operating conditions.",
  },
  {
    title: "Equipment Sales",
    body: "Work with a process filtration equipment supplier that also provides parts and service. Share the material being handled, required airflow, and installation requirements to discuss equipment suited to your application.",
  },
];

export const EQUIPMENT_SUPPORT_CARDS: EquipmentCategoryCard[] = [
  {
    number: "01",
    title: "Filtration Equipment",
    href: "/equipments",
    items: [
      {
        label: "Drum Filters:",
        description:
          "Replacement media, mechanical parts, and service for IBIS and selected other name-brand filters. IBIS drum-filter cleaning arrangements include suction nozzles controlled by sealed rotary valves (SRVs) or poppet valve manifolds.",
      },
      {
        label: "Vee Max / Circle Vee Filters:",
        description:
          "Filter media, replacement components, and service for existing equipment, including older systems.",
      },
      {
        label: "Disk Filters:",
        description:
          "Replacement filter screens and felt seals for IBIS disk pre-separators, which remove larger particles and fiber ahead of secondary filtration.",
      },
      {
        label: "Cartridge Filters and Bag House Filters:",
        description:
          "Replacement cartridges, filter bags, and elements matched to the installed filter configuration.",
      },
    ],
  },
  {
    number: "02",
    title: "Collection Equipment",
    href: "/equipments",
    items: [
      {
        label: "Trim Collectors:",
        description:
          "Industrial dust collection replacement parts, including filter sleeves, holding bands, and door latches. The collector’s perforated inner sleeve shields the filter sleeve from larger trim materials.",
      },
      {
        label: "Multi Application Collectors / MAC Units:",
        description:
          "Internal sleeves and external filter-wall media for two-stage filtration, with support for turbo-inlet and manifold-inlet configurations.",
      },
      {
        label: "Vertical Sleeve / Turbo Sleeve Collectors:",
        description:
          "Modular single-stage VSC air chamber boxes, replacement sleeves, holding bands, and sleeve collars for vertical collection units.",
      },
      {
        label: "Contamination Collectors:",
        description:
          "Parts and service for units that use removable wire baskets to intercept large debris, including material from web tears, before it reaches downstream fans and filters.",
      },
    ],
  },
  {
    number: "03",
    title: "Separation and Air Movement",
    href: "/equipments",
    types: "Pneumatic Separators • Condensers • Cyclones • Fans",
    description:
      "Get replacement parts and service for pneumatic separation, material recovery, and air movement. Support covers equipment used to collect trim, separate material from an air stream, and move process air through the system.",
  },
  {
    number: "04",
    title: "Material Feeding and Opening",
    href: "/equipments",
    types: "Volumetric Feeders • Bale Openers",
    description:
      "Get parts and service for bale openers that break down baled reclaim material into loose fiber, and volumetric feeders that meter material into the production process.",
  },
];

export const HOME_FAQ_LEFT: FaqItem[] = [
  {
    id: "home-faq-1",
    question: "Can I request a quote without a part number?",
    answer:
      "Yes. Send the equipment description, serial number if available, and a photograph or drawing showing the component. Include its location on the machine and the quantity needed.",
    defaultOpen: true,
  },
  {
    id: "home-faq-2",
    question: "What specifications are needed for replacement filter media?",
    answer:
      "Provide the equipment model, media dimensions, material or mesh specification, and attachment details where known. For MAC units, identify whether you need the internal sleeve or external filter-wall media. Include the existing MERV rating for wall media if available.",
  },
  {
    id: "home-faq-3",
    question: "Can I include parts for several machines in one enquiry?",
    answer:
      "Yes. List each machine separately with its make, model, serial number, required parts, and quantities. Keep photographs and drawing references linked to the correct machine.",
  },
];

export const HOME_FAQ_RIGHT: FaqItem[] = [
  {
    id: "home-faq-4",
    question: "Are replacement parts stocked or made to order?",
    answer:
      "Availability depends on the item and equipment configuration. We supply replacement items and build-as-needed components. Include the part details and quantity so we can confirm availability or fabrication requirements.",
    defaultOpen: true,
  },
  {
    id: "home-faq-5",
    question: "How long will it take to receive replacement parts?",
    answer:
      "Lead times depend on the item, quantity, fabrication requirements, and delivery location. Include your maintenance deadline when requesting a quote, and confirm the delivery schedule before arranging the work.",
  },
  {
    id: "home-faq-6",
    question: "Is on-site equipment service available at my plant?",
    answer:
      "Send your plant location, equipment details, and a description of the issue or planned maintenance. We will confirm the available service support and scope for your location.",
  },
];
