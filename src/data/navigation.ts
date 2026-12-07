export interface NavChild {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Products",
    href: "/custom-filter-media",
    children: [
      { label: "Custom Filter Media", href: "/custom-filter-media" },
      { label: "Air Filtration System Spare Parts", href: "/air-filtration-system-spare-parts" },
      { label: "Filter Media & Filter Elements", href: "/filter-media-and-filter-elements" },
    ],
  },
  { label: "Equipments", href: "/equipments" },
  { label: "Media", href: "/media" },
  {
    label: "About Us",
    href: "/about-us",
    children: [{ label: "Staff", href: "/staff" }],
  },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Blog", href: "/blog" },
];
