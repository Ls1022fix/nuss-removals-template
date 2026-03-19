export interface InterstateDestination {
  name: string;
  slug: string;
  state: string;
  type: "capital" | "regional";
  description: string;
  distance: string;
  transitTime: string;
  highlights: string[];
}

export const INTERSTATE_DESTINATIONS: InterstateDestination[] = [
  {
    name: "Melbourne",
    slug: "melbourne",
    state: "Victoria",
    type: "capital",
    description: "NUSS provides premium removalist services from Sydney to Melbourne, Australia's second-largest city. With decades of experience on this route, we ensure your household or office move is managed with precision and care. Our containerised transport system protects your belongings throughout the 900km journey.",
    distance: "~900 km",
    transitTime: "2-3 business days",
    highlights: ["Direct road freight", "Containerised transport", "Door-to-door service", "Regular weekly departures", "Full or part-load options"]
  },
  {
    name: "Brisbane",
    slug: "brisbane",
    state: "Queensland",
    type: "capital",
    description: "Relocating from Sydney to Brisbane? NUSS offers comprehensive interstate moving services to Queensland's capital. Our experienced team handles everything from packing and loading to transport and unpacking at your new home. Regular departures ensure minimal waiting time.",
    distance: "~920 km",
    transitTime: "2-3 business days",
    highlights: ["Climate-aware packing", "Regular weekly services", "Door-to-door delivery", "Secure containerised loads", "Full inventory management"]
  },
  {
    name: "Canberra",
    slug: "canberra",
    state: "Australian Capital Territory",
    type: "capital",
    description: "Moving from Sydney to Canberra is one of our most frequent routes. Whether you're relocating for government work, education, or personal reasons, NUSS delivers a smooth, stress-free move to the nation's capital. Same-day and next-day options available.",
    distance: "~280 km",
    transitTime: "1-2 business days",
    highlights: ["Same-day delivery available", "Government relocation specialists", "Short transit times", "Flexible scheduling", "Full packing services"]
  },
  {
    name: "Perth",
    slug: "perth",
    state: "Western Australia",
    type: "capital",
    description: "NUSS manages long-distance relocations from Sydney to Perth with the same attention to detail as a local move. Our cross-country service includes full packing, containerised road or rail freight, and complete unpacking at your new Western Australian home.",
    distance: "~3,930 km",
    transitTime: "7-10 business days",
    highlights: ["Road and rail freight options", "Full containerised protection", "Comprehensive insurance available", "Pre-move survey included", "Unpacking and setup service"]
  },
  {
    name: "Adelaide",
    slug: "adelaide",
    state: "South Australia",
    type: "capital",
    description: "Our Sydney to Adelaide removals service provides a reliable, professional relocation experience. NUSS handles your entire move from start to finish, including expert packing, secure transport, and careful delivery to your new South Australian address.",
    distance: "~1,380 km",
    transitTime: "3-5 business days",
    highlights: ["Regular scheduled departures", "Full and part-load services", "Professional packing included", "Door-to-door delivery", "Storage options available"]
  },
  {
    name: "Hobart",
    slug: "hobart",
    state: "Tasmania",
    type: "capital",
    description: "Moving to Tasmania? NUSS coordinates seamless Sydney to Hobart relocations including mainland transport, Bass Strait shipping, and local delivery. Our team manages the logistics so you can focus on settling into your new island home.",
    distance: "~1,040 km (incl. sea)",
    transitTime: "5-7 business days",
    highlights: ["Bass Strait shipping coordination", "Full customs-ready documentation", "Door-to-door service", "Secure container shipping", "Island delivery specialists"]
  },
  {
    name: "Darwin",
    slug: "darwin",
    state: "Northern Territory",
    type: "capital",
    description: "NUSS provides expert long-distance removals from Sydney to Darwin. Our tropical-ready packing solutions and experienced logistics team ensure your belongings arrive safely in the Top End, protected from heat and humidity throughout the journey.",
    distance: "~3,950 km",
    transitTime: "7-10 business days",
    highlights: ["Climate-appropriate packing", "Road and rail options", "Full containerised service", "Remote area delivery", "Comprehensive transit protection"]
  },
  {
    name: "Gold Coast",
    slug: "gold-coast",
    state: "Queensland",
    type: "regional",
    description: "Dreaming of the Gold Coast lifestyle? NUSS makes your Sydney to Gold Coast move effortless. Our team handles every detail of your relocation to one of Australia's most popular destinations.",
    distance: "~840 km",
    transitTime: "2-3 business days",
    highlights: ["High-rise apartment specialists", "Beach-side delivery expertise", "Regular weekly service", "Full packing available", "Storage solutions"]
  },
  {
    name: "Sunshine Coast",
    slug: "sunshine-coast",
    state: "Queensland",
    type: "regional",
    description: "Relocating to the Sunshine Coast from Sydney? NUSS provides door-to-door removals with expert packing, secure transport, and professional delivery to your new Queensland address.",
    distance: "~1,000 km",
    transitTime: "3-4 business days",
    highlights: ["Door-to-door service", "Full packing and unpacking", "Flexible scheduling", "Part-load options", "Regular departures"]
  },
  {
    name: "Newcastle",
    slug: "newcastle",
    state: "New South Wales",
    type: "regional",
    description: "Moving from Sydney to Newcastle is a straightforward process with NUSS. As a short-distance interstate move, we offer same-day and next-day delivery options for this popular relocation corridor.",
    distance: "~160 km",
    transitTime: "Same day - 1 day",
    highlights: ["Same-day delivery", "Cost-effective short haul", "Full service or labour-only", "Flexible timing", "Weekend moves available"]
  },
  {
    name: "Wollongong",
    slug: "wollongong",
    state: "New South Wales",
    type: "regional",
    description: "NUSS provides efficient and affordable removalist services from Sydney to Wollongong and the wider Illawarra region. Same-day moves available for this popular south coast destination.",
    distance: "~80 km",
    transitTime: "Same day",
    highlights: ["Same-day delivery", "Affordable local rates", "Full or part service", "Weekend availability", "Illawarra region coverage"]
  },
  {
    name: "Cairns",
    slug: "cairns",
    state: "Queensland",
    type: "regional",
    description: "Moving to Far North Queensland? NUSS coordinates full-service relocations from Sydney to Cairns, managing the long-distance logistics with the same care we bring to every move.",
    distance: "~2,500 km",
    transitTime: "5-7 business days",
    highlights: ["Tropical packing solutions", "Full door-to-door service", "Containerised transport", "Regional delivery network", "Insurance options"]
  },
  {
    name: "Townsville",
    slug: "townsville",
    state: "Queensland",
    type: "regional",
    description: "NUSS provides reliable removalist services from Sydney to Townsville. Our experienced team manages this long-distance route with expert care, ensuring your belongings arrive in perfect condition.",
    distance: "~2,200 km",
    transitTime: "5-7 business days",
    highlights: ["Long-distance specialists", "Full packing service", "Climate-protected transport", "Military relocation experience", "Regular scheduled services"]
  },
  {
    name: "Geelong",
    slug: "geelong",
    state: "Victoria",
    type: "regional",
    description: "Relocating from Sydney to Geelong? NUSS handles moves to Victoria's second city with the same professionalism and care as our Melbourne corridor services.",
    distance: "~970 km",
    transitTime: "3-4 business days",
    highlights: ["Combined Melbourne-Geelong runs", "Cost-effective routing", "Full service available", "Flexible scheduling", "Door-to-door delivery"]
  },
  {
    name: "Ballarat",
    slug: "ballarat",
    state: "Victoria",
    type: "regional",
    description: "Moving from Sydney to Ballarat? NUSS provides comprehensive removals to this historic Victorian city. Our team ensures a seamless transition to regional Victoria.",
    distance: "~1,010 km",
    transitTime: "3-4 business days",
    highlights: ["Regional Victoria expertise", "Full packing service", "Door-to-door delivery", "Heritage home specialists", "Competitive pricing"]
  },
  {
    name: "Bendigo",
    slug: "bendigo",
    state: "Victoria",
    type: "regional",
    description: "NUSS provides reliable Sydney to Bendigo removals. Whether you're moving for work, study, or lifestyle, our professional team makes your relocation to central Victoria stress-free.",
    distance: "~960 km",
    transitTime: "3-4 business days",
    highlights: ["Regular Victorian services", "Full and part-load", "Professional packing", "Storage options", "Competitive rates"]
  },
  {
    name: "Toowoomba",
    slug: "toowoomba",
    state: "Queensland",
    type: "regional",
    description: "Moving from Sydney to Toowoomba? NUSS offers complete removalist services to Queensland's Garden City, including expert packing, secure transport, and delivery.",
    distance: "~950 km",
    transitTime: "3-4 business days",
    highlights: ["Queensland corridor expertise", "Elevation-ready logistics", "Full service options", "Regular departures", "Part-load pricing"]
  },
  {
    name: "Launceston",
    slug: "launceston",
    state: "Tasmania",
    type: "regional",
    description: "NUSS manages complete Sydney to Launceston relocations, coordinating mainland transport, Bass Strait shipping, and delivery to northern Tasmania.",
    distance: "~1,000 km (incl. sea)",
    transitTime: "5-7 business days",
    highlights: ["Bass Strait coordination", "Full Tasmanian coverage", "Containerised shipping", "Door-to-door service", "Insurance included"]
  },
  {
    name: "Alice Springs",
    slug: "alice-springs",
    state: "Northern Territory",
    type: "regional",
    description: "Moving to Central Australia? NUSS provides specialist long-distance removals from Sydney to Alice Springs, managing remote logistics with expertise.",
    distance: "~2,700 km",
    transitTime: "7-10 business days",
    highlights: ["Remote area specialists", "Climate-protected transport", "Full containerised service", "Experienced outback logistics", "Comprehensive insurance"]
  },
  {
    name: "Byron Bay",
    slug: "byron-bay",
    state: "New South Wales",
    type: "regional",
    description: "Relocating to Byron Bay? NUSS provides premium removalist services to this iconic NSW coastal town, with door-to-door service from Sydney.",
    distance: "~770 km",
    transitTime: "2-3 business days",
    highlights: ["Coastal delivery expertise", "Full packing service", "Regular departures", "Part-load options", "Eco-friendly materials available"]
  },
  {
    name: "Central Coast",
    slug: "central-coast",
    state: "New South Wales",
    type: "regional",
    description: "Moving to the Central Coast from Sydney? NUSS provides efficient, same-day removals to Gosford, Wyong, and surrounding areas.",
    distance: "~80 km",
    transitTime: "Same day",
    highlights: ["Same-day delivery", "Affordable rates", "Full or part service", "Weekend moves", "Local area knowledge"]
  },
  {
    name: "Port Macquarie",
    slug: "port-macquarie",
    state: "New South Wales",
    type: "regional",
    description: "NUSS provides reliable removalist services from Sydney to Port Macquarie and the Mid North Coast. Our team delivers your belongings safely to this popular coastal destination.",
    distance: "~390 km",
    transitTime: "1-2 business days",
    highlights: ["Mid North Coast coverage", "Regular departures", "Full packing available", "Part-load pricing", "Door-to-door service"]
  },
  {
    name: "Coffs Harbour",
    slug: "coffs-harbour",
    state: "New South Wales",
    type: "regional",
    description: "Moving from Sydney to Coffs Harbour? NUSS handles your relocation to the NSW North Coast with professional care and reliable scheduling.",
    distance: "~530 km",
    transitTime: "2-3 business days",
    highlights: ["North Coast specialists", "Regular scheduled services", "Full packing options", "Competitive pricing", "Door-to-door delivery"]
  },
  {
    name: "Tamworth",
    slug: "tamworth",
    state: "New South Wales",
    type: "regional",
    description: "NUSS provides professional removalist services from Sydney to Tamworth and the New England region. Regional NSW moves handled with city-level professionalism.",
    distance: "~410 km",
    transitTime: "1-2 business days",
    highlights: ["Regional NSW coverage", "Full service options", "Competitive rates", "Flexible scheduling", "Professional packing"]
  },
  {
    name: "Wagga Wagga",
    slug: "wagga-wagga",
    state: "New South Wales",
    type: "regional",
    description: "Moving to Wagga Wagga from Sydney? NUSS delivers reliable removalist services to the Riverina region with full door-to-door coverage.",
    distance: "~460 km",
    transitTime: "2-3 business days",
    highlights: ["Riverina region expertise", "Military relocation experience", "Full packing service", "Regular departures", "Storage options"]
  },
  {
    name: "Orange",
    slug: "orange",
    state: "New South Wales",
    type: "regional",
    description: "NUSS provides efficient removals from Sydney to Orange in the Central West. Our team manages your move to this growing regional city with professional care.",
    distance: "~260 km",
    transitTime: "1-2 business days",
    highlights: ["Central West coverage", "Same-day options", "Full or part service", "Affordable rates", "Professional team"]
  },
  {
    name: "Bathurst",
    slug: "bathurst",
    state: "New South Wales",
    type: "regional",
    description: "Moving from Sydney to Bathurst? NUSS provides reliable, professional removals to this historic Central West city.",
    distance: "~200 km",
    transitTime: "1 business day",
    highlights: ["Short transit time", "Same-day available", "Full packing service", "Competitive pricing", "Heritage home experience"]
  },
  {
    name: "Dubbo",
    slug: "dubbo",
    state: "New South Wales",
    type: "regional",
    description: "NUSS handles removals from Sydney to Dubbo and the Western Plains region. Professional service and reliable delivery to regional NSW.",
    distance: "~400 km",
    transitTime: "2-3 business days",
    highlights: ["Western NSW specialists", "Regular departures", "Full service options", "Competitive rates", "Remote area coverage"]
  },
  {
    name: "Shepparton",
    slug: "shepparton",
    state: "Victoria",
    type: "regional",
    description: "NUSS provides professional removals from Sydney to Shepparton in the Goulburn Valley. Our team ensures reliable delivery to regional Victoria.",
    distance: "~850 km",
    transitTime: "3-4 business days",
    highlights: ["Goulburn Valley delivery", "Regular Victorian services", "Full packing service", "Competitive rates", "Door-to-door delivery"]
  },
  {
    name: "Mildura",
    slug: "mildura",
    state: "Victoria",
    type: "regional",
    description: "Moving from Sydney to Mildura? NUSS offers complete removalist services to this Sunraysia region city on the Murray River.",
    distance: "~1,050 km",
    transitTime: "3-5 business days",
    highlights: ["Murray River region", "Full service options", "Containerised transport", "Regular departures", "Door-to-door delivery"]
  },
  {
    name: "Warrnambool",
    slug: "warrnambool",
    state: "Victoria",
    type: "regional",
    description: "NUSS provides reliable removals from Sydney to Warrnambool on Victoria's southwest coast. Professional service for your regional move.",
    distance: "~1,100 km",
    transitTime: "3-5 business days",
    highlights: ["Great Ocean Road region", "Full packing available", "Regular departures", "Part-load options", "Door-to-door service"]
  },
  {
    name: "Rockhampton",
    slug: "rockhampton",
    state: "Queensland",
    type: "regional",
    description: "NUSS handles removals from Sydney to Rockhampton in Central Queensland. Expert long-distance moving services to the Beef Capital.",
    distance: "~1,700 km",
    transitTime: "4-6 business days",
    highlights: ["Central QLD coverage", "Full containerised service", "Regular departures", "Climate-appropriate packing", "Door-to-door delivery"]
  },
  {
    name: "Mackay",
    slug: "mackay",
    state: "Queensland",
    type: "regional",
    description: "Moving from Sydney to Mackay? NUSS provides comprehensive long-distance removals to this North Queensland sugar city.",
    distance: "~1,900 km",
    transitTime: "5-7 business days",
    highlights: ["North QLD specialists", "Full packing service", "Containerised transport", "Regular scheduled services", "Climate-protected delivery"]
  },
  {
    name: "Mount Gambier",
    slug: "mount-gambier",
    state: "South Australia",
    type: "regional",
    description: "NUSS provides reliable removals from Sydney to Mount Gambier in South Australia's Limestone Coast region.",
    distance: "~1,100 km",
    transitTime: "3-5 business days",
    highlights: ["Limestone Coast delivery", "Full service options", "Regular departures", "Competitive pricing", "Door-to-door service"]
  },
  {
    name: "Port Lincoln",
    slug: "port-lincoln",
    state: "South Australia",
    type: "regional",
    description: "Moving to Port Lincoln? NUSS handles relocations to the Eyre Peninsula with professional care and reliable scheduling.",
    distance: "~1,700 km",
    transitTime: "5-7 business days",
    highlights: ["Eyre Peninsula delivery", "Full containerised service", "Professional packing", "Remote area expertise", "Door-to-door service"]
  },
  {
    name: "Whyalla",
    slug: "whyalla",
    state: "South Australia",
    type: "regional",
    description: "NUSS provides removalist services from Sydney to Whyalla on the Spencer Gulf. Professional long-distance moving to regional South Australia.",
    distance: "~1,600 km",
    transitTime: "4-6 business days",
    highlights: ["Spencer Gulf region", "Full service available", "Containerised transport", "Regular departures", "Remote area delivery"]
  },
  {
    name: "Murray Bridge",
    slug: "murray-bridge",
    state: "South Australia",
    type: "regional",
    description: "Moving from Sydney to Murray Bridge? NUSS offers professional removals to this Murray River city in South Australia.",
    distance: "~1,200 km",
    transitTime: "3-5 business days",
    highlights: ["Murray River region", "Combined Adelaide services", "Full packing available", "Competitive rates", "Door-to-door delivery"]
  },
  {
    name: "Fremantle",
    slug: "fremantle",
    state: "Western Australia",
    type: "regional",
    description: "NUSS provides premium removals from Sydney to Fremantle, Perth's historic port city. Combined with our Perth services for efficient delivery.",
    distance: "~3,950 km",
    transitTime: "7-10 business days",
    highlights: ["Combined Perth-Fremantle service", "Full containerised transport", "Heritage home specialists", "Door-to-door delivery", "Insurance available"]
  },
  {
    name: "Bunbury",
    slug: "bunbury",
    state: "Western Australia",
    type: "regional",
    description: "Moving to Bunbury? NUSS handles long-distance relocations from Sydney to Western Australia's second city in the South West region.",
    distance: "~4,100 km",
    transitTime: "8-12 business days",
    highlights: ["South West WA delivery", "Full containerised service", "Professional packing", "Regular departures", "Door-to-door service"]
  },
  {
    name: "Geraldton",
    slug: "geraldton",
    state: "Western Australia",
    type: "regional",
    description: "NUSS provides reliable removals from Sydney to Geraldton on WA's Mid West coast. Expert long-distance logistics for remote relocations.",
    distance: "~4,350 km",
    transitTime: "8-12 business days",
    highlights: ["Mid West WA delivery", "Remote area specialists", "Full containerised service", "Climate-protected transport", "Door-to-door delivery"]
  },
  {
    name: "Kalgoorlie",
    slug: "kalgoorlie",
    state: "Western Australia",
    type: "regional",
    description: "Moving to Kalgoorlie? NUSS handles relocations to Western Australia's Goldfields region with expert long-distance moving services.",
    distance: "~3,400 km",
    transitTime: "7-10 business days",
    highlights: ["Goldfields region delivery", "Mining town expertise", "Full containerised service", "Remote area logistics", "Professional packing"]
  },
  {
    name: "Broome",
    slug: "broome",
    state: "Western Australia",
    type: "regional",
    description: "NUSS provides specialist removals from Sydney to Broome in WA's Kimberley region. Expert tropical and remote area logistics.",
    distance: "~5,500 km",
    transitTime: "10-14 business days",
    highlights: ["Kimberley region delivery", "Tropical packing solutions", "Remote area specialists", "Full containerised service", "Climate-protected transport"]
  },
  {
    name: "Devonport",
    slug: "devonport",
    state: "Tasmania",
    type: "regional",
    description: "NUSS manages complete Sydney to Devonport relocations, coordinating mainland transport and Bass Strait shipping to northwest Tasmania.",
    distance: "~950 km (incl. sea)",
    transitTime: "5-7 business days",
    highlights: ["Bass Strait coordination", "NW Tasmania delivery", "Containerised shipping", "Door-to-door service", "Full packing available"]
  },
  {
    name: "Burnie",
    slug: "burnie",
    state: "Tasmania",
    type: "regional",
    description: "Moving to Burnie? NUSS provides seamless relocations from Sydney to Tasmania's north-west coast, including Bass Strait shipping.",
    distance: "~1,000 km (incl. sea)",
    transitTime: "5-7 business days",
    highlights: ["NW Tasmania specialists", "Bass Strait shipping", "Full containerised service", "Door-to-door delivery", "Professional packing"]
  },
  {
    name: "Katherine",
    slug: "katherine",
    state: "Northern Territory",
    type: "regional",
    description: "NUSS provides specialist removals from Sydney to Katherine in the Northern Territory. Expert remote area logistics and tropical packing.",
    distance: "~3,650 km",
    transitTime: "7-10 business days",
    highlights: ["Top End delivery", "Remote area specialists", "Climate-appropriate packing", "Full containerised service", "Door-to-door delivery"]
  }
];

const STATE_IMAGES: Record<string, string> = {
  "Victoria": "/images/states/vic.jpg",
  "Queensland": "/images/states/qld.jpg",
  "Australian Capital Territory": "/images/states/act.jpg",
  "Western Australia": "/images/states/wa.jpg",
  "South Australia": "/images/states/sa.jpg",
  "Tasmania": "/images/states/tas.jpg",
  "Northern Territory": "/images/states/nt.jpg",
  "New South Wales": "/images/states/nsw.jpg",
};

export function getStateImage(state: string): string {
  return STATE_IMAGES[state] || "/images/states/nsw.jpg";
}

export function getDestinationBySlug(slug: string): InterstateDestination | undefined {
  return INTERSTATE_DESTINATIONS.find(d => d.slug === slug);
}

export function getCapitalCities(): InterstateDestination[] {
  return INTERSTATE_DESTINATIONS.filter(d => d.type === "capital");
}

export function getRegionalCities(): InterstateDestination[] {
  return INTERSTATE_DESTINATIONS.filter(d => d.type === "regional");
}
