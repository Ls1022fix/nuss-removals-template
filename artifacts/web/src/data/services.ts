export interface ServiceDetail {
  title: string;
  slug: string;
  tagline: string;
  description: string;
  features: string[];
  image: string;
}

export const ALL_SERVICES: ServiceDetail[] = [
  {
    title: "Local Sydney Removals",
    slug: "local",
    tagline: "Expert furniture removals across 660+ Sydney suburbs",
    description: "NUSS has been providing professional local removals across Sydney since 1892. Our experienced team handles everything from single-item moves to complete household relocations, with a focus on careful handling and on-time delivery. We service over 660 suburbs across Greater Sydney, from the Northern Beaches to the Sutherland Shire, and everywhere in between.",
    features: [
      "Fully trained and uniformed removalists",
      "Comprehensive furniture protection with quilted blankets and wrapping",
      "Efficient loading and unloading with specialised equipment",
      "Flexible scheduling including weekends and public holidays",
      "Real-time communication throughout your move",
      "Full or part-service packing options",
      "Disassembly and reassembly of furniture",
      "Competitive fixed-price and hourly rate options"
    ],
    image: "/images/mover-trolley-action.png"
  },
  {
    title: "Interstate Removals",
    slug: "interstate",
    tagline: "Seamless relocations to every Australian capital and major city",
    description: "Whether you're moving from Sydney to Melbourne, Brisbane, Perth, Adelaide, Canberra, Darwin, or Hobart, NUSS delivers a premium interstate removals experience. Our containerised transport system ensures your belongings are protected throughout the journey, with regular scheduled departures to all Australian capitals.",
    features: [
      "Regular scheduled departures to all capitals",
      "Containerised and dedicated transport options",
      "Full and part-load pricing flexibility",
      "Door-to-door service with no double handling",
      "GPS tracking and regular updates",
      "Professional packing and unpacking",
      "Secure storage at origin and destination",
      "Pre-move survey and detailed quotation"
    ],
    image: "/images/removals-truck-highway.png"
  },
  {
    title: "International Removals",
    slug: "international",
    tagline: "FIDI FAIMPLUS accredited overseas relocations to 180+ countries",
    description: "As a FIDI FAIMPLUS accredited international mover, NUSS meets the highest global standards for overseas relocations. We manage every aspect of your international move, from professional export packing and customs documentation to secure sea or air freight and destination delivery. Our global network of accredited partners ensures quality service at both ends of your journey.",
    features: [
      "FIDI FAIMPLUS accredited — zero non-conformities",
      "Sea freight, air freight, and groupage options",
      "Full export-grade packing with quality materials",
      "Customs documentation and clearance assistance",
      "Door-to-door worldwide delivery",
      "Destination services including unpacking and setup",
      "Comprehensive transit insurance options",
      "Pre-move survey and detailed international quotation"
    ],
    image: "/images/airport-departure-sunset.png"
  },
  {
    title: "Corporate Relocations",
    slug: "corporate-relocations",
    tagline: "Panel-ready relocation management for multinational organisations",
    description: "NUSS provides comprehensive corporate relocation services for businesses of all sizes. From single employee transfers to large-scale office moves, our dedicated corporate team delivers tailored solutions that minimise downtime and maximise employee satisfaction. We are panel-ready for major multinational corporations and government agencies.",
    features: [
      "Dedicated corporate account management",
      "Panel-ready for multinational companies",
      "Employee relocation policy development",
      "Domestic and international employee transfers",
      "Office and commercial relocations",
      "IT equipment and sensitive document handling",
      "Project management and timeline coordination",
      "Reporting and cost management tools"
    ],
    image: "/images/removalist-team-portrait.png"
  },
  {
    title: "Storage Solutions",
    slug: "storage",
    tagline: "Secure containerised and warehouse storage in Lane Cove",
    description: "Our purpose-built storage facility in Lane Cove, Sydney, provides secure containerised and open warehouse storage for short-term and long-term needs. Whether you need temporary storage during a move, long-term storage while overseas, or commercial warehousing, NUSS offers flexible solutions with easy access and competitive rates.",
    features: [
      "Secure containerised storage units",
      "Open warehouse storage for larger items",
      "24/7 CCTV monitoring and alarm systems",
      "Climate-suitable facility conditions",
      "Flexible short-term and long-term options",
      "Convenient Lane Cove location",
      "Easy access for retrieval and additions",
      "Inventory management and documentation"
    ],
    image: "/images/storage-facility.png"
  },
  {
    title: "Fine Art & Antiques",
    slug: "fine-art",
    tagline: "Specialist art handling, custom crating, and climate-controlled transport",
    description: "NUSS provides specialist handling services for fine art, antiques, and high-value items. Our trained technicians use custom crating, museum-grade packing materials, and climate-controlled transport to ensure your most precious possessions arrive in perfect condition. We work with galleries, museums, collectors, and private individuals.",
    features: [
      "Custom timber crating for individual items",
      "Museum-grade packing materials and techniques",
      "Climate-controlled transport vehicles",
      "White-glove delivery and installation",
      "Gallery and museum relocation experience",
      "Insurance valuation and documentation",
      "Domestic and international art shipping",
      "Secure art storage facilities"
    ],
    image: "/images/fine-art-handling.png"
  },
  {
    title: "Office Removalists",
    slug: "office-removalists",
    tagline: "Minimise downtime with specialist commercial moving",
    description: "NUSS's commercial moving division specialises in office and business relocations across Sydney and interstate. We understand that time is money, so our team works efficiently — often outside business hours — to ensure your office move causes minimal disruption. From IT equipment to filing systems, we handle every detail.",
    features: [
      "After-hours and weekend moving available",
      "IT equipment and server room relocation",
      "Workstation disassembly and reassembly",
      "Filing and archive system transfers",
      "Building management coordination",
      "Floor plan consultation and space planning",
      "Recycling and disposal of unwanted items",
      "Multi-site and staged relocation management"
    ],
    image: "/images/movers-loading-truck.png"
  },
  {
    title: "Packing Services",
    slug: "packing-services",
    tagline: "Export-grade packing with FIDI FAIMPLUS standard materials",
    description: "Professional packing is the foundation of a successful move. NUSS's trained packers use FIDI FAIMPLUS standard materials and techniques to protect your belongings throughout transit. From fragile china to bulky furniture, we ensure everything is packed securely and efficiently.",
    features: [
      "Full-service packing and unpacking",
      "FIDI FAIMPLUS standard materials",
      "Fragile item specialists",
      "Kitchen and glassware packing",
      "Wardrobe carton service",
      "Picture and mirror protection",
      "Electronics packing and protection",
      "Labelling and inventory system"
    ],
    image: "/images/careful-wrapping-closeup.png"
  },
  {
    title: "Moving Insurance",
    slug: "insurance",
    tagline: "Comprehensive transit protection for complete peace of mind",
    description: "Protect your belongings with NUSS's comprehensive moving insurance options. We offer a range of transit insurance policies to suit different budgets and coverage needs, ensuring you have complete peace of mind throughout your move — whether local, interstate, or international.",
    features: [
      "Full replacement value coverage",
      "Accidental damage protection",
      "Loss and theft coverage",
      "International transit insurance",
      "Storage insurance options",
      "Simple claims process",
      "Competitive premium rates",
      "Third-party underwriter backed"
    ],
    image: "/images/couple-new-home-keys.png"
  },
  {
    title: "Packing Supplies",
    slug: "packing-supplies",
    tagline: "Premium cartons, wrapping materials, and moving kits",
    description: "NUSS supplies a full range of high-quality packing materials for self-packers or as part of our professional packing service. From standard book cartons to specialised wardrobe boxes, we have everything you need to pack your home or office securely.",
    features: [
      "Standard and heavy-duty cartons",
      "Book and wine cartons",
      "Wardrobe boxes with hanging rails",
      "Bubble wrap and packing paper",
      "Tape and tape dispensers",
      "Mattress and sofa covers",
      "Pre-packed moving kits (1-5 bedroom)",
      "Delivery to your door available"
    ],
    image: "/images/woman-unpacking-kitchen.png"
  },
  {
    title: "Piano Moving",
    slug: "piano-moving",
    tagline: "Specialist piano transport by trained removalists",
    description: "Moving a piano requires specialist knowledge, equipment, and experience. NUSS's piano moving team is trained in the safe handling and transport of all piano types — from uprights and baby grands to full concert grands. We use purpose-built piano trolleys, ramps, and protective covers to ensure your instrument arrives in perfect tune.",
    features: [
      "Upright, baby grand, and concert grand specialists",
      "Purpose-built piano trolleys and skid boards",
      "Quilted covers and protective wrapping",
      "Staircase and lift navigation expertise",
      "Climate-controlled transport available",
      "Tuning referrals at your new location",
      "Domestic and interstate piano moves",
      "Full transit insurance included"
    ],
    image: "/images/piano-moving-pro.png"
  },
  {
    title: "Premium Removals",
    slug: "premium-removals",
    tagline: "White-glove removals for prestige homes and high-value moves",
    description: "NUSS Premium is our bespoke service for clients who expect an elevated experience. From heritage estates to luxury apartments, our senior team handles every detail with discretion and care. Premium clients receive a dedicated Move Consultant, priority scheduling, and our finest materials and equipment.",
    features: [
      "Dedicated senior Move Consultant",
      "Priority scheduling and flexible timing",
      "Premium-grade packing materials throughout",
      "White-glove handling of all items",
      "Post-move cleaning coordination",
      "Concierge-level communication",
      "Photography documentation pre and post move",
      "Complimentary packing supply delivery"
    ],
    image: "/images/premium-home-interior.png"
  }
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return ALL_SERVICES.find(s => s.slug === slug);
}
