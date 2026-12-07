export interface BlogSection {
  heading?: string;
  subheading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  category: string;
  author: string;
  image: string;
  excerpt: string;
  sections: BlogSection[];
  faqs?: { question: string; answer: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "which-air-filtration-system-spare-parts-should-you-keep-on-the-shelf",
    title: "Which Air Filtration System Spare Parts Should You Keep on the Shelf?",
    date: "Dec 1, 2026",
    category: "Spare Parts & Maintenance",
    author: "IBIS International",
    image: "/images/blog/Disk-Filter1.jpg",
    excerpt:
      "In nonwovens, tissue, and hygiene plants, the air filtration system runs every hour the line runs. Its media, sleeves, and seals wear a little each shift—here is how to sort what belongs on your spare-parts shelf.",
    sections: [
      {
        paragraphs: [
          "In nonwovens, tissue, and hygiene plants, the air filtration system runs every hour the line runs. Its media, sleeves, and seals wear a little each shift, yet most teams check the spare-parts shelf only when something is missing.",
          "A torn trim collector sleeve or a worn drum filter bearing can stop a production line. The replacement may be one call away, or it may need cutting, sewing, or fabrication first. That waiting time decides what belongs on your shelf.",
          "The short answer: keep the air filtration system spare parts that would stop production if they failed and that you cannot get back fast. Order the rest when you need them. Below, we show how to sort your parts, how many to hold, and how to store them so they fit the first time.",
        ],
      },
      {
        heading: "How Do You Decide Which Spare Parts to Keep in Stock?",
        paragraphs: [
          "Ask two questions about each part. If it fails, does the line stop? And how long would a replacement take to reach your plant? Parts that score high on both belong on the shelf. Parts that score low on both can wait for an order. Everything in between needs a judgment call.",
          "This matrix follows a common spare parts stocking policy used by maintenance teams. The same guidance flags a frequent mistake: plants stock cheap, easy items and skip the long-lead parts that cause the longest stops.",
        ],
        subheading: "Is Every Critical Part a Shelf Part?",
      },
      {
        paragraphs: [
          "Not always. A part can be critical to the machine without needing a spot on the shelf if you can see the failure coming and order in time. Filter media that loads slowly gives a warning through a rising pressure reading. A torn sleeve or a snapped door latch gives no warning. Parts that fail without warning are the ones to stock.",
        ],
      },
      {
        heading: "Which Filtration Parts Usually Make the Shelf List?",
        paragraphs: [
          "Most shelf lists of dust collector spare parts cover four groups: filter media, mounting hardware, mechanical wear parts, and fabricated components. A rotary drum filter, a Multi Application Collector (MAC), a Collector Vertical Sleeve (VSC), and a trim collector each use different parts.",
        ],
      },
      {
        subheading: "Filter Media, Sleeves and Screens",
        paragraphs: [
          "These are your consumables. Drum and disk filter media, MAC, VSC, and trim collector sleeves, and disk pre-separator screens all wear with use. Custom sizes need cutting and sewing before they ship, so plan for extra time. Our media team cuts and sews custom filter media in standard and custom sizes for supported equipment.",
        ],
      },
      {
        subheading: "Mounting Hardware",
        paragraphs: [
          "Holding bands, sleeve collars, door latches, and felt seals cost little. Yet one missing band can stall a media change halfway through. Keep a few with every media spare.",
        ],
      },
      {
        subheading: "Mechanical Wear Parts",
        paragraphs: [
          "Bearings, shafts and seals keep drums and fans turning. A failed bearing can take a whole filter offline, so check the lead time on each one before you decide.",
        ],
      },
      {
        subheading: "Fabricated Components",
        paragraphs: [
          "Wire baskets for contamination collectors and perforated metal sleeves for trim collectors may need fabrication to a drawing. If you do not stock them, keep the drawing and dimensioned photos on file. That record gives a supplier what it needs to quote the part.",
        ],
      },
      {
        heading: "How Many of Each Spare Should You Keep?",
        paragraphs: [
          "Keep enough to cover the failures you expect while a new order is on its way, plus a small buffer. Three numbers set that quantity: how many units you run, how often unplanned replacements happen, and the lead time for that exact item.",
        ],
        bullets: [
          "Count by position, not by part name. Two similar collectors may use sleeves with different lengths or collars.",
          "Separate planned and unplanned use. You order full sets for scheduled changes through a shutdown spare-parts list. The shelf covers surprises between shutdowns.",
          "Avoid patching a large set with a few new filters. New media has lower resistance, so more air flows through it, and it loads faster.",
        ],
      },
      {
        paragraphs: [
          "Hypothetical example: a plant replaces about two trim collector sleeves a month after they tear. Its custom sleeves take about four weeks to arrive. That plant should hold two sleeves to cover the wait, plus one or two as a buffer. The same logic works for all industrial filter replacement parts, from sleeves to seals.",
        ],
        subheading: "Can You Keep Too Many Spares?",
      },
      {
        paragraphs: [
          "Yes. Extra stock ties up cash and shelf space. Media can age past its shelf life before you use it. A process change or a new media grade can also leave old spares that no longer fit. Stock for the risk you have today, not for every possible failure.",
        ],
      },
      {
        heading: "What Is the Right Way to Store Spare Filter Media and Parts?",
        paragraphs: [
          "Store filtration spares dry, away from frost and out of direct sunlight, in their original packaging. Label each item with the machine and position it fits.",
        ],
        bullets: [
          "Check the maker’s storage limits. Shelf life varies by product.",
          "Rotate stock. A first-in, first-out rule puts the oldest parts into service first.",
          "Tag every spare with the machine name and serial number, the exact position, the media spec or drawing revision, and the date received.",
        ],
      },
      {
        heading: "Do Older or Discontinued Systems Need a Different Shelf List?",
        paragraphs: [
          "Yes. Older systems need deeper shelves. When the original maker no longer supports a design, a supplier may need to identify the part from photos or drawings and build it new. That adds time, so more parts move into the “keep on the shelf” group.",
          "We have supported manufacturers since 1991, including plants that still run older IBIS, Vee Max and Circle Vee filtration systems. Keep a nameplate photo, drawings with revision numbers, dimensioned photos of wear parts, and records of past orders on file.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can IBIS supply spares for other manufacturers’ equipment?",
        answer:
          "Yes, for selected systems. Send the make, model, and configuration, and we will confirm what we can support.",
      },
      {
        question: "Can I order a spare part without a part number?",
        answer:
          "Yes. Send the serial number, an equipment description, and clear photos or drawings so we can identify the part.",
      },
      {
        question: "Are holding bands and collars included with replacement media?",
        answer:
          "Not always. Ask for a quote breakdown that shows which retaining hardware comes with the media.",
      },
      {
        question: "Can I switch to a finer media grade when I restock?",
        answer:
          "Only after an application review. A finer grade can raise airflow resistance and change how the media cleans.",
      },
    ],
  },
  {
    slug: "planning-a-filtration-shutdown-how-to-build-your-spare-parts-list",
    title: "Planning a Filtration Shutdown? How to Build Your Spare-Parts List",
    date: "Nov 11, 2026",
    category: "Custom Filter Media",
    author: "IBIS International",
    image: "/images/blog/IMG_2493.jpg",
    excerpt:
      "A missing holding band or the wrong filter sleeve can delay shutdown work even when the main replacement parts arrive on time. Build a shutdown list connected to confirmed equipment records.",
    sections: [
      {
        paragraphs: [
          "A missing holding band or the wrong filter sleeve can delay shutdown work even when the main replacement parts arrive on time. A useful spare-parts list connects each item to a machine, a maintenance task, and a confirmed specification.",
          "Start with equipment records, review the planned work, and separate definite replacements from backup stock. Then confirm specifications, quantities, and delivery dates. At IBIS International, those details help us review your equipment requirements before you place an order.",
        ],
      },
      {
        heading: "What Information Should You Collect Before Making the List?",
        paragraphs: [
          "Create a separate entry for each filter or collector. Record its manufacturer, model, serial number, and plant equipment tag.",
        ],
        bullets: [
          "Current drawings and existing part numbers.",
          "Photographs showing the component and its mounting points.",
          "Previous orders that matched the equipment successfully.",
          "Maintenance records, recurring faults, and recent process changes.",
        ],
      },
      {
        heading: "Which Filtration Components Belong on the Shutdown List?",
        paragraphs: [
          "For each selected item, record the machine tag, part description, reference, quantity, reason for replacement, and required delivery date. Include the small components that make the main replacement usable—seals, retaining bands, and mounting hardware.",
          "Before internal inspections, have authorized personnel follow the equipment manual and the plant’s hazardous-energy-control procedures, including compressed air isolation.",
        ],
      },
      {
        heading: "Which Spare Parts Should You Buy First?",
        paragraphs: [
          "Prioritize each item by the planned work, the consequence of its absence, and the confirmed lead time. Divide the list into three groups:",
        ],
        bullets: [
          "Planned replacements: Parts that the approved maintenance scope requires.",
          "Backup parts: Additional items that maintenance history or an identified risk justifies holding.",
          "Check before buying: Components that need a condition check or specification review before purchase.",
        ],
      },
      {
        heading: "How Early Should You Order Shutdown Parts?",
        paragraphs: [
          "Work backward from the date you need parts on site, allowing time to check the delivery before installation. Give custom components and unresolved identification requests early attention, and confirm dimensions and connection details before fabrication starts.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I request parts without a part number?",
        answer:
          "Yes. Send the equipment description, serial number if available, photographs, and drawing references. Identify the component’s location on the machine.",
      },
      {
        question: "Can IBIS help with another manufacturer’s equipment?",
        answer:
          "We support selected other manufacturers’ systems. Share the make, model, and required item so we can confirm support for your equipment.",
      },
      {
        question: "Can two similar machines share the same spare?",
        answer:
          "Only after you confirm compatibility. Compare the component references, mounting details, specifications, and equipment modifications before treating one spare as interchangeable.",
      },
    ],
  },
  {
    slug: "replacing-drum-filter-media-what-to-confirm-before-you-order",
    title: "Replacing Drum Filter Media: What to Confirm Before You Order",
    date: "Oct 14, 2026",
    category: "Replacing Drum Filter",
    author: "IBIS International",
    image: "/images/blog/IMG_2657.jpg",
    excerpt:
      "The right size is only part of getting drum filter media right. Confirm material grade, airflow resistance, cleaning system arrangement, and attachment details before ordering.",
    sections: [
      {
        paragraphs: [
          "The right size is only part of getting drum filter media right. A replacement also needs to suit the dust or fiber your process generates and work with the filter’s airflow and suction-cleaning system. That makes ordering more than a matter of matching dimensions, especially if your equipment or production conditions have changed.",
          "At IBIS International, we cut and sew standard and custom filter media for supported equipment. Here is what to confirm before you order replacement filter media, from the material specification to the fit and attachment details.",
        ],
      },
      {
        heading: "Which Drum Filter and Filtration Stage Need Replacement Media?",
        paragraphs: [
          "Start with the machine and the exact location of the media. Send the manufacturer, model, serial number, and existing media part number where available, plus any modifications to the drum, mounting arrangement, or cleaning equipment.",
        ],
      },
      {
        heading: "Which Media Specification Suits Your Process?",
        paragraphs: [
          "Confirm the existing material specification and explain what the filter handles. Do not transfer a specification from a baghouse, MAC collector, or filter bank to a drum filter simply because both handle dust.",
        ],
        bullets: [
          "Material handled: Identify the fiber, dust, or mixture entering the filter.",
          "Operating conditions: Provide known temperature and moisture conditions, plus any unusual contamination.",
          "Process changes: Note new materials, additional production lines, or changes in operating hours.",
          "Existing specification: Include the material grade, thickness or fabric weight where documented, and filtration requirements.",
        ],
      },
      {
        heading: "What Measurements and Attachment Details Should You Confirm?",
        paragraphs: [
          "Confirm the measurement method and units, and distinguish the drum dimensions from the finished media dimensions. An old piece can help identify construction, but wear or distortion can make its dimensions misleading. Do not add a cutting allowance or copy a stretched dimension without confirmation.",
        ],
      },
      {
        heading: "Should You Check the Cleaning System Before Replacing the Media?",
        paragraphs: [
          "Yes, particularly when uneven buildup or repeated damage prompted the order. IBIS drum-filter cleaning arrangements include sealed rotary valves (SRVs) and poppet valve manifolds that control suction through the cleaning nozzles. Tell us which arrangement your equipment uses so we can distinguish a media requirement from a cleaning-system issue.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I start an enquiry without a media part number?",
        answer:
          "Yes. Provide the equipment description, serial number if available, photographs, and any drawings or previous order records.",
      },
      {
        question: "Can IBIS supply media for a drum filter from another manufacturer?",
        answer:
          "We support selected other manufacturers’ equipment. Share the make, model, and media requirements so we can confirm support for your particular filter.",
      },
      {
        question: "Can I send a used media sample for identification?",
        answer:
          "Ask us before shipping it. Describe the material it has collected and its condition, then confirm whether a sample would help and how to prepare it for assessment.",
      },
    ],
  },
  {
    slug: "dust-collector-still-leaking-after-a-filter-change-what-to-check",
    title: "Dust Collector Still Leaking After a Filter Change? What to Check",
    date: "Sep 29, 2026",
    category: "Dust Collector",
    author: "IBIS International",
    image: "/images/blog/Hero-Products1.jpg",
    excerpt:
      "A dust collector can continue leaking after a filter change because of poor seating, damaged gaskets, missing hardware, or defects that let dust bypass the filter media.",
    sections: [
      {
        paragraphs: [
          "A dust collector can continue leaking after a filter change because of poor seating, damaged gaskets, missing hardware, or defects that let dust bypass the filter media. Dust remaining in the clean-air section after an earlier failure can also contribute to emissions.",
          "Before ordering dust collector replacement parts, check where dust escapes, how the new filters are installed, and which surrounding components need attention.",
        ],
      },
      {
        heading: "Locate Where the Dust Is Escaping",
        bullets: [
          "At the clean-air outlet: Investigate filter damage, sealing gaps, internal bypass, or residual dust.",
          "Around doors or discharge connections: Inspect the affected closure and its seals.",
          "Around the collection hood: Investigate capture airflow and duct restrictions.",
        ],
      },
      {
        heading: "Check the New Filters’ Fit and Installation",
        paragraphs: [
          "Check the equipment model and filter reference against the replacement supplied. Verify dimensions, gasket configuration, mounting arrangement, and suitability for the application. Clean sealing surfaces and check that each filter seats evenly without trapped dust or displaced seals.",
        ],
      },
      {
        heading: "Inspect the Seals, Hardware, and Tubesheet",
        bullets: [
          "Torn, missing, or poorly compressed gaskets.",
          "Loose clamps, retainers, or missing attachment hardware.",
          "Incorrectly seated bag cuffs, sleeve holding bands, or snap bands.",
          "Worn mounting surfaces, holes, or damaged welds around the tubesheet partition.",
        ],
      },
      {
        heading: "Check for Dust Left Behind by the Previous Leak",
        paragraphs: [
          "An earlier filter failure may have deposited dust in the clean-air chamber, exhaust duct, or fan. Inspect affected areas and arrange appropriate cleaning before restart. Keep each item linked to the correct machine when requesting air filtration system spare parts.",
        ],
      },
    ],
  },
];
