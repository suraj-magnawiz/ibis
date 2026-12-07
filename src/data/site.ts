export const SITE_INFO = {
  name: "IBIS International, Inc.",
  shortName: "IBIS International",
  tagline: "Ibis International, Your Air Filtration Specialists!",
  description:
    "IBIS International is a specialized U.S.-based supplier of process air filtration equipment, replacement parts, custom filter media, and service since 1991.",
  phoneDisplay: "706-654-3232",
  phoneInternational: "+1 706-654-3232",
  phoneHref: "tel:+17066543232",
  email: "sales@ibis-usa.com",
  purchasingEmail: "miller.cm@ibis-usa.com",
  hours: [
    { label: "Monday to Thursday", value: "8:00 AM - 4:30 PM" },
    { label: "Friday to Sunday", value: "CLOSED" },
  ],
  shippingAddress: {
    title: "Shipping Address",
    lines: ["312 Suit-B Industrial Blvd.", "Toccoa, GA 30577"],
  },
  mailingAddress: {
    title: "Mailing Address",
    company: "Ibis International, Inc.",
    lines: ["P. O. Box 670", "9663 Jackson Trail Road", "Hoschton, Georgia 30548", "USA"],
    googleMapsUrl: "https://maps.google.com/?q=9663+Jackson+Trail+Road,+Hoschton,+GA+30548",
    osmEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=-83.7913%2C34.0765%2C-83.7313%2C34.1165&layer=mapnik&marker=34.0965%2C-83.7613",
  },
  facebookUrl: "https://www.facebook.com/Ibis-International-Inc-170895299637158/",
  departments: [
    {
      department: "Ibis Engineering Department",
      person: "David Dalton",
      email: "dalton.dp@ibis-usa.com",
    },
    {
      department: "Executive Assistant",
      person: "Christy Miller",
      email: "miller.cm@ibis-usa.com",
    },
    {
      department: "Ibis Operations Manager",
      person: "Dewayne Roberts",
      email: "roberts.dl@ibis-usa.com",
    },
  ],
  industries: [
    "Hygiene Products",
    "Nonwovens",
    "Tissue",
    "Paper",
    "Plastics",
    "Textiles",
  ],
} as const;
