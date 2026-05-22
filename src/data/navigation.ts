export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Architectural Shingle Roofs", href: "/services/architectural-shingle-roofs" },
      { label: "Metal Roofs", href: "/services/metal-roofs" },
      { label: "Roof Inspection & Consultation", href: "/services/roof-inspection-and-consultation" },
      { label: "Roof Repair", href: "/services/roof-repair" },
      { label: "Custom Decks & Patios", href: "/services/custom-decks-and-patios" },
      { label: "Shops & Garages", href: "/services/shops-and-garages" },
      { label: "Kitchen Remodeling", href: "/services/kitchen-remodeling" },
      { label: "Bathroom Remodeling", href: "/services/bathroom-remodeling" },
      { label: "Siding", href: "/services/siding" },
      { label: "General Construction", href: "/services/general-construction" },
    ],
  },
  { label: "Our Work", href: "/our-work" },
  { label: "Service Area", href: "/service-area" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];
