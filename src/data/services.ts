import type { FaqItem } from "./home";

export interface ServicePageData {
  heroTitle: string;
  heroParagraphs: string[];
  heroCtaLabel: string;
  categoriesHeading: string;
  categoriesIntro: string;
  categories: {
    title: string;
    body?: string;
    bullets?: { label: string; text: string }[];
  }[];
  confirmHeading: string;
  confirmIntro: string;
  confirmCards: { title: string; body: string }[];
  confirmNote: string;
  olderHeading: string;
  olderParagraphs: string[];
  olderBullets?: { label: string; text: string }[];
  requestHeading: string;
  requestIntro: string;
  requestList: { label?: string; text: string }[];
  requestClosing: string;
  faqs: FaqItem[];
}

export const CUSTOM_FILTER_MEDIA_DATA: ServicePageData = {
  heroTitle: "Custom Filter Media for Your Process-Air Equipment",
  heroParagraphs: [
    "Maximize filtration efficiency and equipment lifespan with custom-engineered filter media tailored to your system’s operational demands. IBIS International supplies replacement filter media and industrial filter elements for equipment handling dust, fiber, and trim. Based in Hoschton, Georgia, we’re a filter media supplier in the USA with a dedicated department for standard and custom sewn media.",
    "Bring us your equipment details. We’ll check the material, finished construction, and attachment requirements before confirming the replacement.",
  ],
  heroCtaLabel: "Request Custom Media Quote",
  categoriesHeading: "Industrial Dust Collector Filter Media",
  categoriesIntro:
    "Our media department cuts and sews filter media for air filtration equipment. We check sizes and construction against the installed system.",
  categories: [
    {
      title: "Drum and Vee Max Media",
      body: "Request replacement filter media for your drum or Vee Max filter. Include the current material specification, coverage dimensions, and retaining arrangement so we can identify the required construction.",
    },
    {
      title: "Collector Sleeves and Bags",
      body: "We supply sleeves for Multi Application Collectors (MAC), trim, Collector Vertical Sleeve (VSC), and supported turbo sleeve collectors. MAC internal sleeves and external filter-wall media are separate requirements. For MAC, VSC, and trim sleeves, options include Canton flannel and 20-, 32-, or 52-mesh materials, depending on the application.",
    },
    {
      title: "Filter Screens and Elements",
      body: "Discuss disk pre-separator screens and process air filter elements for supported cartridge, baghouse and final-filter systems. We’ll confirm the available supply for your equipment and the item you need.",
    },
  ],
  confirmHeading: "What to Confirm Before Ordering Replacement Filter Elements",
  confirmIntro:
    "We check replacement filter elements against the assembly and operating duty. Send the details that establish suitability:",
  confirmCards: [
    {
      title: "Equipment and Stage",
      body: "Manufacturer, model, and the exact media position.",
    },
    {
      title: "Finished Construction",
      body: "Dimensions, seams, closures, and attachment points. For sleeves, show both ends and the collar or band arrangement.",
    },
    {
      title: "Process Conditions",
      body: "Material handled, cleaning method, temperature, and moisture where known.",
    },
    {
      title: "Existing Records",
      body: "Media specification, drawing revision, or previous successful order. For repeat orders, note any material or process changes.",
    },
  ],
  confirmNote:
    "A worn sample can stretch or distort. Confirm the measurement method before copying its dimensions or adding allowances. Our drum-media ordering guide explains what to check.",
  olderHeading: "Support for the Equipment You Already Operate",
  olderParagraphs: [
    "We support older IBIS, Vee Max, and Circle Vee systems, plus selected equipment from other manufacturers. Ask us about industrial filter elements for your make, model, and current configuration.",
    "If the original part number is missing, start with photographs, a nameplate, or a previous drawing. Tell us about modifications so the replacement reflects the machine operating in your plant.",
  ],
  requestHeading: "Request Custom Filter Media",
  requestIntro: "For process air filter elements, send:",
  requestList: [
    { label: "Item:", text: "Equipment details, media reference, and quantity." },
    { label: "Construction:", text: "Photographs, drawings, and known specifications." },
    { label: "Delivery:", text: "Destination and required maintenance date." },
  ],
  requestClosing:
    "Include your name, company, email, and phone number. Our media team can then clarify missing details and establish the requirement for quotation.",
  faqs: [
    {
      id: "cfm-faq-1",
      question: "Can I order replacement media for multiple machines in one enquiry?",
      answer:
        "Yes. List each machine and media item separately, keeping its specifications, photographs, and quantity together.",
      defaultOpen: true,
    },
    {
      id: "cfm-faq-2",
      question: "Are holding bands, collars, and seals included with filter media?",
      answer:
        "Ask us to identify the included hardware on your quotation. Confirm whether you need media alone or related bands, collars, or seals.",
      defaultOpen: true,
    },
    {
      id: "cfm-faq-3",
      question: "Should I ship a worn filter media sample?",
      answer:
        "Contact us before shipping. Describe what the media has collected and its condition so we can confirm whether a sample would be useful.",
    },
    {
      id: "cfm-faq-4",
      question: "What determines lead time on custom filter media?",
      answer:
        "The item, quantity, fabrication requirements, and destination affect timing. Confirm availability and delivery before scheduling the work.",
    },
    {
      id: "cfm-faq-5",
      question: "Can I switch to a finer media grade?",
      answer:
        "Before changing filter media for air filtration, confirm particle-capture requirements, airflow resistance, and cleaning compatibility. A finer grade needs application review.",
    },
    {
      id: "cfm-faq-6",
      question: "Do you ship outside Georgia or the United States?",
      answer:
        "Send your destination and item details. As a filter media supplier in the USA, we’ll confirm whether we can supply and ship the requested item.",
    },
  ],
};

export const SPARE_PARTS_DATA: ServicePageData = {
  heroTitle: "Air Filtration System Spare Parts",
  heroParagraphs: [
    "IBIS International supplies industrial filter replacement parts, filter media, and fabricated components for process-air equipment handling dust, fiber, and trim waste. Based in Hoschton, Georgia, USA, we work with manufacturers in hygiene products, nonwovens, tissue, paper, plastics, and textiles.",
    "Bring us your component details, media requirements, or equipment reference. Our parts and media teams can review what your installed system needs, from a replacement sleeve to a worn shaft or seal.",
  ],
  heroCtaLabel: "Request Spare Parts Quote",
  categoriesHeading: "Filter Media and Dust Collector Spare Parts",
  categoriesIntro:
    "Source replacement parts for air filter equipment, including sewn media, mechanical components, and mounting hardware.",
  categories: [
    {
      title: "Replacement Filter Media",
      body: "Our media department cuts and sews standard and custom sizes. Request drum and disk filter media, bags and sleeves, disk filter screens, or elements for supported cartridge, baghouse, and final-filter banks.",
    },
    {
      title: "Mechanical and Mounting Parts",
      body: "We supply bearings, shafts, and seals, including disk-filter felt seals, plus holding bands, sleeve collars, and collector door latches. For contamination collectors, include the basket, latch, seal, or sensor reference you need checked.",
    },
    {
      title: "Fabricated Components",
      body: "Send a drawing or component photographs with dimensions so we can review the shape, mounting points, and fabrication requirements.",
    },
  ],
  confirmHeading: "Parts for the Equipment Operating in Your Plant",
  confirmIntro: "Specify dust collector replacement parts by collector type and component location:",
  confirmCards: [
    {
      title: "Drum Filters",
      body: "Suction nozzles clean the media. A sealed rotary valve or poppet-valve manifold controls which nozzles receive suction. Identify the installed arrangement when requesting related components.",
    },
    {
      title: "Multi Application Collectors (MAC)",
      body: "Distinguish the internal sleeve from the separate external filter-wall media. Identify whether the unit has a turbo or manifold inlet.",
    },
    {
      title: "Trim and Vertical/Turbo Sleeve Collectors",
      body: "Request sleeves and retaining hardware for the installed unit. A trim collector’s perforated metal sleeve protects its filter sleeve from larger waste. For VSC and MAC sleeves, options include Canton flannel and 20-, 32-, or 52-mesh materials.",
    },
    {
      title: "Contamination Collectors",
      body: "Removable wire baskets intercept larger debris before downstream fans and filters.",
    },
  ],
  confirmNote:
    "We review replacement components for filtration systems against the installed arrangement. Dimensions, materials, and attachment details all matter: matching the overall size alone does not establish suitability.",
  olderHeading: "Support for Older IBIS and Selected Other Systems",
  olderParagraphs: [
    "We support older IBIS, Vee Max, and Circle Vee systems, alongside selected equipment from other manufacturers. Include the make, model, and current configuration so we can confirm which industrial filter replacement parts are supported.",
    "Discuss media and its retaining hardware together so the replacement request accounts for how the filter is assembled. If the original reference is missing, start with photographs, the component’s location, and any previous order or drawing. We will use those records to establish what further identification or measurements are needed.",
  ],
  requestHeading: "Request Replacement Parts for Air Filter Equipment",
  requestIntro: "To request air filtration system spare parts, send:",
  requestList: [
    { text: "Equipment make, model, and serial number, where available." },
    { text: "Item description, part reference, and quantity." },
    { text: "Photographs, drawings, and relevant specifications." },
    { text: "Delivery location and required maintenance date." },
  ],
  requestClosing:
    "Include your name, company, email, and phone number. Contact our purchasing and parts team at miller.cm@ibis-usa.com or sales@ibis-usa.com, or call 706-654-3232.",
  faqs: [
    {
      id: "sp-faq-1",
      question: "Can I include parts for several machines in one request?",
      answer:
        "Yes. List each machine separately and keep its required items, quantities, and supporting records together.",
      defaultOpen: true,
    },
    {
      id: "sp-faq-2",
      question: "Are holding bands and collars included with media quotes?",
      answer:
        "Ask us to confirm whether your quotation covers the media alone or also includes the required retaining hardware.",
      defaultOpen: true,
    },
    {
      id: "sp-faq-3",
      question: "Can I send a worn media or seal sample?",
      answer:
        "Contact us before shipping. Describe the collected material and sample condition so we can confirm whether a sample would be useful and how to prepare it.",
    },
    {
      id: "sp-faq-4",
      question: "How long do replacement parts take to ship?",
      answer:
        "Timing depends on the item, quantity, fabrication requirements, and destination. Confirm availability and delivery before scheduling the work.",
    },
    {
      id: "sp-faq-5",
      question: "Can I change to a finer filtration grade?",
      answer:
        "A change requires application review. The proposed grade must suit the filtration duty, airflow, and cleaning system; finer filtration can change airflow resistance.",
    },
    {
      id: "sp-faq-6",
      question: "Does IBIS offer on-site service for spare part installation?",
      answer:
        "Send the plant location and planned work. We will confirm available service support and its scope for your equipment.",
    },
  ],
};

export const FILTER_MEDIA_ELEMENTS_DATA: ServicePageData = {
  heroTitle: "Replacement Filter Media and Filter Elements for Process Air Equipment",
  heroParagraphs: [
    "Source replacement filter media and industrial filter elements for the equipment your plant depends on, from sewn drum covers to replacement cartridges. IBIS International is a U.S. filter media supplier based in Hoschton, Georgia. Our dedicated media department cuts and sews standard and custom filter media for supported equipment that handles dust, fiber, and trim.",
    "Send us the machine details and the item you need. We’ll check the material, finished construction, and attachment before confirming the replacement.",
  ],
  heroCtaLabel: "Request Filter Elements Quote",
  categoriesHeading: "Filter Media and Elements by Equipment Type",
  categoriesIntro:
    "We check how filter media for industrial air filtration fits, what it needs to capture, and how it will be cleaned.",
  categories: [
    {
      title: "Drum and Vee Max Filter Media",
      body: "Order replacement filter media for supported drum and Vee Max filters.",
      bullets: [
        {
          label: "Drum media fit:",
          text: "Share the existing material specification, the area the media covers, and how it’s held in place.",
        },
        {
          label: "Equipment changes:",
          text: "Tell us if the drum or its suction-cleaning arrangement has changed since your last order so we can review the current setup.",
        },
      ],
    },
    {
      title: "Collector Sleeves and Filter Bags",
      body: "We supply filter sleeves for Multi Application Collectors (MAC), trim collectors, Collector Vertical Sleeve (VSC), and supported turbo sleeve collectors.",
      bullets: [
        {
          label: "MAC filter stage:",
          text: "Identify the internal sleeve or external filter-wall media.",
        },
        {
          label: "MAC inlet:",
          text: "Specify whether the unit has a turbo or manifold inlet.",
        },
        {
          label: "Sleeve material:",
          text: "Options for MAC, VSC, and trim collectors include Canton flannel and 20-, 32-, or 52-mesh media, depending on the application.",
        },
      ],
    },
    {
      title: "Disk Filter Screens and Industrial Filter Elements",
      bullets: [
        {
          label: "Disk screens:",
          text: "Request a screen for your IBIS disk pre-separator. This stage removes larger particles and fiber ahead of secondary filtration.",
        },
        {
          label: "Process air filter elements:",
          text: "Request elements for supported cartridge, baghouse, and final-filter systems. Tell us where the element sits so we can confirm what’s available for that position.",
        },
      ],
    },
  ],
  confirmHeading: "What to Confirm Before a Filter Media Replacement",
  confirmIntro:
    "Send these four details so we can assess replacement filter elements or sewn media for your equipment.",
  confirmCards: [
    {
      title: "Equipment and Stage",
      body: "Send the manufacturer, model, and exact media position. For MAC wall media, include the existing MERV rating if available.",
    },
    {
      title: "Finished Construction",
      body: "Provide the dimensions and show the seams, closures, and attachment points. For a sleeve, show both ends and how the collar or holding band secures it.",
    },
    {
      title: "Process Conditions",
      body: "Describe the dust, fiber, or trim the system handles. Include the cleaning method and any known temperature or moisture conditions.",
    },
    {
      title: "Existing Records",
      body: "Share the media specification, current drawing revision, or a previous order that worked. Mention any equipment, material, or process changes since then.",
    },
  ],
  confirmNote:
    "Measuring a worn sample: Used fabric can stretch or distort. Check how to measure it and whether allowances apply before using it as a pattern.",
  olderHeading: "Media for Older and Modified Equipment",
  olderParagraphs: [
    "We review air filtration media and element requests for older IBIS, Vee Max, and Circle Vee systems, as well as selected equipment from other manufacturers.",
  ],
  olderBullets: [
    {
      label: "Missing part number:",
      text: "Send a nameplate photo and an image of where the part sits, or share a previous drawing.",
    },
    {
      label: "Modified equipment:",
      text: "Show us what changed so we can check the replacement against the machine you run today.",
    },
  ],
  requestHeading: "Request a Quote for Custom Filter Media or Replacement Filter Elements",
  requestIntro: "For a quote on process air filter elements or sewn media, send the following details.",
  requestList: [
    {
      label: "Item and quantity:",
      text: "Include the item reference, quantity, and any available photos or drawings.",
    },
    {
      label: "Delivery and timing:",
      text: "Tell us where the order needs to go, whether your plant is in Hoschton, Braselton, Winder, or elsewhere. Include your required maintenance date.",
    },
    {
      label: "Contact details:",
      text: "Send your name, company, email, and phone number.",
    },
  ],
  requestClosing:
    "Our media team will review your request against your schedule and follow up for any details needed to prepare your quote.",
  faqs: [
    {
      id: "fme-faq-1",
      question: "Can I list multiple machines and media items in one quote?",
      answer:
        "Yes. List each machine and media item separately. Keep each item’s specifications, photos, and quantity with the corresponding machine.",
      defaultOpen: true,
    },
    {
      id: "fme-faq-2",
      question: "How do I know if bands, collars, or seals are included?",
      answer:
        "Ask us to confirm what the quote includes. Specify any bands, collars, or seals you need so we can identify them on the quotation.",
      defaultOpen: true,
    },
    {
      id: "fme-faq-3",
      question: "Can I ship a worn media sample for identification?",
      answer:
        "Contact us before shipping a sample. Tell us what the media collected and what condition it’s in so we can confirm whether it would help identify the replacement.",
    },
    {
      id: "fme-faq-4",
      question: "What affects lead times on filter elements?",
      answer:
        "Lead times depend on the item, quantity, fabrication requirements, and destination. Confirm availability and delivery timing with us before scheduling the work.",
    },
    {
      id: "fme-faq-5",
      question: "Can I move to a finer filter media grade?",
      answer:
        "A grade change needs an application review. We’ll check the particle-capture requirements, airflow resistance, and cleaning compatibility before confirming a different grade.",
    },
    {
      id: "fme-faq-6",
      question: "Do you supply filter media outside the local Georgia area?",
      answer:
        "Yes, you can request it. As a U.S. filter media supplier, we’ll review the item and shipping destination and confirm whether we can supply and ship it.",
    },
  ],
};
