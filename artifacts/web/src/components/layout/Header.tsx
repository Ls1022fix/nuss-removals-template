import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, ChevronDown, LayoutGrid, MapPin, Truck, Globe, Star, Warehouse, Calendar, Clock, Thermometer, Building2, FileText, Car, Users, Heart, Award, DollarSign, Building, Sofa, Package, Home, Briefcase, Map, BoxIcon, Tape } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface DropdownItem {
  label: string;
  href: string;
  description?: string;
  flag?: string;
  iconColor?: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
}

interface DropdownGroup {
  heading: string;
  items: DropdownItem[];
}

interface NavItem {
  label: string;
  href: string;
  dropdown?: DropdownItem[];
  megaDropdown?: DropdownGroup[];
  megaViewAllText?: string;
  megaPrefix?: string;
}

const COUNTRY_CODES: Record<string, string> = {
  "United Kingdom": "gb", "England": "gb-eng", "Scotland": "gb-sct", "Wales": "gb-wls",
  "Northern Ireland": "gb-nir", "Ireland": "ie",
  "France": "fr", "Germany": "de", "Netherlands": "nl", "Belgium": "be", "Spain": "es",
  "Italy": "it", "Portugal": "pt", "Switzerland": "ch", "Austria": "at", "Sweden": "se",
  "Norway": "no", "Denmark": "dk", "Finland": "fi", "Greece": "gr", "Poland": "pl",
  "Czech Republic": "cz", "Hungary": "hu", "Romania": "ro", "Croatia": "hr",
  "Luxembourg": "lu", "Malta": "mt", "Cyprus": "cy", "Iceland": "is",
  "Estonia": "ee", "Latvia": "lv", "Lithuania": "lt", "Slovakia": "sk",
  "Slovenia": "si", "Bulgaria": "bg", "Serbia": "rs", "Monaco": "mc", "Turkey": "tr",
  "United States": "us", "Canada": "ca", "Mexico": "mx",
  "Singapore": "sg", "Hong Kong": "hk", "Japan": "jp", "South Korea": "kr",
  "China": "cn", "Taiwan": "tw", "Thailand": "th", "Malaysia": "my",
  "Indonesia": "id", "Philippines": "ph", "Vietnam": "vn", "India": "in",
  "Sri Lanka": "lk", "Pakistan": "pk", "Bangladesh": "bd", "Myanmar": "mm",
  "Cambodia": "kh", "Laos": "la", "Nepal": "np", "Mongolia": "mn",
  "Brunei": "bn", "Macau": "mo",
  "United Arab Emirates": "ae", "Saudi Arabia": "sa", "Qatar": "qa",
  "Kuwait": "kw", "Bahrain": "bh", "Oman": "om", "Jordan": "jo",
  "Lebanon": "lb", "Israel": "il", "Iraq": "iq", "Iran": "ir",
  "New Zealand": "nz", "Fiji": "fj", "Papua New Guinea": "pg",
  "New Caledonia": "nc", "Samoa": "ws", "Tonga": "to", "Vanuatu": "vu",
  "Solomon Islands": "sb", "Guam": "gu", "Tahiti": "pf",
  "South Africa": "za", "Kenya": "ke", "Nigeria": "ng", "Ghana": "gh",
  "Egypt": "eg", "Morocco": "ma", "Tanzania": "tz", "Ethiopia": "et",
  "Mauritius": "mu", "Mozambique": "mz", "Uganda": "ug", "Zimbabwe": "zw",
  "Botswana": "bw", "Namibia": "na", "Zambia": "zm", "Senegal": "sn",
  "Tunisia": "tn", "Rwanda": "rw",
  "Brazil": "br", "Argentina": "ar", "Chile": "cl", "Colombia": "co",
  "Peru": "pe", "Ecuador": "ec", "Uruguay": "uy", "Venezuela": "ve",
  "Paraguay": "py", "Bolivia": "bo",
  "Costa Rica": "cr", "Panama": "pa", "Jamaica": "jm",
  "Trinidad and Tobago": "tt", "Bahamas": "bs", "Barbados": "bb",
  "Guatemala": "gt", "Honduras": "hn", "Dominican Republic": "do", "Cuba": "cu",
  "Bermuda": "bm", "Cayman Islands": "ky", "El Salvador": "sv",
  "Haiti": "ht", "Nicaragua": "ni", "Puerto Rico": "pr",
  "Yemen": "ye", "Syria": "sy",
};

function getFlagUrl(countryName: string): string {
  const code = COUNTRY_CODES[countryName];
  if (code) return `https://flagcdn.com/w40/${code}.png`;
  return "";
}

function getFlag(countryName: string): string {
  return getFlagUrl(countryName);
}

const MAIN_NAV: NavItem[] = [
  {
    label: "Why NUSS",
    href: "/why-nuss",
    dropdown: [
      { label: "About Us", href: "/why-nuss", description: "Our story since 1892" },
      { label: "Our History", href: "/history", description: "132+ years of moving" },
      { label: "Accreditations", href: "/accreditations", description: "Industry certifications" },
      { label: "Customer Reviews", href: "/reviews", description: "What our clients say" },
    ],
  },
  {
    label: "Solutions",
    href: "/services",
    dropdown: [
      { label: "Overview", href: "/services", description: "Complete moving solutions overview", iconColor: "#3B82F6", icon: LayoutGrid },
      { label: "Local Solutions", href: "/local", description: "Sydney metropolitan & suburbs", iconColor: "#EF4444", icon: MapPin },
      { label: "Interstate Solutions", href: "/interstate", description: "Cross-state relocations Australia-wide", iconColor: "#EF4444", icon: Truck },
      { label: "International Solutions", href: "/international", description: "Overseas moving to any destination", iconColor: "#EF4444", icon: Globe },
      { label: "Premium Removals", href: "/services", description: "White-glove service for luxury homes", iconColor: "#F59E0B", icon: Star },
      { label: "Storage Solutions", href: "/storage", description: "Secure short & long-term storage", iconColor: "#10B981", icon: Warehouse },
      { label: "Short Term Storage", href: "/storage", description: "Flexible 1 day to 3 months", iconColor: "#6B7280", icon: Calendar },
      { label: "Long Term Storage", href: "/storage", description: "3+ months secure storage", iconColor: "#6B7280", icon: Clock },
      { label: "Climate Controlled", href: "/storage", description: "Temperature & humidity regulated", iconColor: "#6B7280", icon: Thermometer },
      { label: "Bonded Warehouses", href: "/storage", description: "Customs-bonded secure facilities", iconColor: "#6B7280", icon: Warehouse },
      { label: "Commercial Storage", href: "/storage", description: "Business & commercial solutions", iconColor: "#6B7280", icon: Building2 },
      { label: "Document Storage", href: "/storage", description: "Secure document archiving", iconColor: "#6B7280", icon: FileText },
      { label: "Car Storage", href: "/storage", description: "Vehicle storage solutions", iconColor: "#6B7280", icon: Car },
      { label: "Staff Relocation", href: "/corporate-relocations", description: "Employee relocation services", iconColor: "#8B5CF6", icon: Users },
      { label: "Deceased Estates", href: "/services", description: "Sensitive estate removals", iconColor: "#8B5CF6", icon: Heart },
    ],
  },
  {
    label: "Moving Services",
    href: "/services",
    dropdown: [
      { label: "Moving Company Sydney", href: "/services", description: "Professional moving company since 1892", iconColor: "#3B82F6", icon: Truck },
      { label: "Best Removalists Sydney", href: "/services", description: "How to choose the best removalist", iconColor: "#EF4444", icon: Award },
      { label: "Affordable Removalists", href: "/services", description: "Transparent fixed-price quotes", iconColor: "#EF4444", icon: DollarSign },
      { label: "Apartment Movers Sydney", href: "/local", description: "High-rise & strata specialists", iconColor: "#EF4444", icon: Building },
      { label: "Same Day Removalists", href: "/services", description: "Urgent & last-minute moving services", iconColor: "#EF4444", icon: Clock },
      { label: "Furniture Movers Sydney", href: "/local", description: "Single items to full furniture loads", iconColor: "#EF4444", icon: Sofa },
      { label: "Small Movers Sydney", href: "/local", description: "Studios, 1-bed units & partial loads", iconColor: "#EF4444", icon: BoxIcon },
      { label: "House Movers Sydney", href: "/premium-removals", description: "Terraces, family homes & prestige properties", iconColor: "#EF4444", icon: Home },
      { label: "Movers Sydney", href: "/services", description: "Find professional movers near you", iconColor: "#EF4444", icon: Users },
      { label: "Home Moving", href: "/services", description: "Complete house moving guide & services", iconColor: "#10B981", icon: Home },
      { label: "Office Moving", href: "/office-removalists", description: "Business & office relocations", iconColor: "#10B981", icon: Briefcase },
      { label: "Interstate Moving", href: "/interstate", description: "Moving to Melbourne, Brisbane, Perth & more", iconColor: "#10B981", icon: Map },
      { label: "International Moving", href: "/international", description: "FIDI-accredited overseas moves", iconColor: "#10B981", icon: Globe },
      { label: "Packing Services Sydney", href: "/packing-services", description: "Let our crew pack your home for you", iconColor: "#F59E0B", icon: Package },
      { label: "Packing Supplies", href: "/packing-supplies", description: "Buy professional packing materials", iconColor: "#F59E0B", icon: BoxIcon },
      { label: "Storage During Moving", href: "/storage", description: "Short-term secure moving storage", iconColor: "#F59E0B", icon: Warehouse },
    ],
  },
  {
    label: "Services",
    href: "/services",
    dropdown: [
      { label: "Overview", href: "/services", description: "Complete moving solutions overview" },
      { label: "Local Solutions", href: "/local", description: "Sydney metropolitan & suburbs" },
      { label: "Interstate Solutions", href: "/interstate", description: "Cross-state relocations Australia-wide" },
      { label: "International Solutions", href: "/international", description: "Overseas moving to any destination" },
      { label: "Storage Solutions", href: "/storage", description: "Secure short & long-term storage" },
      { label: "Corporate Relocations", href: "/corporate-relocations", description: "Employee relocation services" },
    ],
  },
  {
    label: "Local",
    href: "/local",
    megaViewAllText: "View All Sydney Suburbs →",
    megaDropdown: [
      {
        heading: "LOWER NORTH SHORE",
        items: [
          { label: "Lane Cove", href: "/removalists/lane-cove" },
          { label: "Chatswood", href: "/removalists/chatswood" },
          { label: "Mosman", href: "/removalists/mosman" },
          { label: "Neutral Bay", href: "/removalists/neutral-bay" },
          { label: "Cremorne", href: "/removalists/cremorne" },
          { label: "Kirribilli", href: "/removalists/kirribilli" },
          { label: "Willoughby", href: "/removalists/willoughby" },
          { label: "St Leonards", href: "/removalists/st-leonards" },
          { label: "Crows Nest", href: "/removalists/crows-nest" },
          { label: "Cammeray", href: "/removalists/cammeray" },
          { label: "North Sydney", href: "/removalists/north-sydney" },
          { label: "Milsons Point", href: "/removalists/milsons-point" },
          { label: "McMahons Point", href: "/removalists/mcmahons-point" },
          { label: "Lavender Bay", href: "/removalists/lavender-bay" },
          { label: "Waverton", href: "/removalists/waverton" },
          { label: "Wollstonecraft", href: "/removalists/wollstonecraft" },
          { label: "Artarmon", href: "/removalists/artarmon" },
          { label: "Greenwich", href: "/removalists/greenwich" },
          { label: "Longueville", href: "/removalists/longueville" },
          { label: "Naremburn", href: "/removalists/naremburn" },
          { label: "Northbridge", href: "/removalists/northbridge" },
          { label: "Castlecrag", href: "/removalists/castlecrag" },
        ],
      },
      {
        heading: "UPPER NORTH SHORE",
        items: [
          { label: "Roseville", href: "/removalists/roseville" },
          { label: "Lindfield", href: "/removalists/lindfield" },
          { label: "Killara", href: "/removalists/killara" },
          { label: "Gordon", href: "/removalists/gordon" },
          { label: "Pymble", href: "/removalists/pymble" },
          { label: "Turramurra", href: "/removalists/turramurra" },
          { label: "Wahroonga", href: "/removalists/wahroonga" },
          { label: "Hornsby", href: "/removalists/hornsby" },
          { label: "Pennant Hills", href: "/removalists/pennant-hills" },
          { label: "St Ives", href: "/removalists/st-ives" },
          { label: "Warrawee", href: "/removalists/warrawee" },
          { label: "Waitara", href: "/removalists/waitara" },
          { label: "Normanhurst", href: "/removalists/normanhurst" },
          { label: "Thornleigh", href: "/removalists/thornleigh" },
          { label: "Westleigh", href: "/removalists/westleigh" },
          { label: "Beecroft", href: "/removalists/beecroft" },
          { label: "Cheltenham", href: "/removalists/cheltenham" },
          { label: "West Pennant Hills", href: "/removalists/west-pennant-hills" },
          { label: "North Turramurra", href: "/removalists/north-turramurra" },
        ],
      },
      {
        heading: "EASTERN SUBURBS",
        items: [
          { label: "Bondi", href: "/removalists/bondi" },
          { label: "Double Bay", href: "/removalists/double-bay" },
          { label: "Paddington", href: "/removalists/paddington" },
          { label: "Randwick", href: "/removalists/randwick" },
          { label: "Coogee", href: "/removalists/coogee" },
          { label: "Maroubra", href: "/removalists/maroubra" },
          { label: "Surry Hills", href: "/removalists/surry-hills" },
          { label: "Darlinghurst", href: "/removalists/darlinghurst" },
          { label: "Bellevue Hill", href: "/removalists/bellevue-hill" },
          { label: "Bondi Beach", href: "/removalists/bondi-beach" },
          { label: "Bondi Junction", href: "/removalists/bondi-junction" },
          { label: "Bronte", href: "/removalists/bronte" },
          { label: "Vaucluse", href: "/removalists/vaucluse" },
          { label: "Rose Bay", href: "/removalists/rose-bay" },
          { label: "Woollahra", href: "/removalists/woollahra" },
          { label: "Elizabeth Bay", href: "/removalists/elizabeth-bay" },
          { label: "Potts Point", href: "/removalists/potts-point" },
          { label: "Darling Point", href: "/removalists/darling-point" },
          { label: "Centennial Park", href: "/removalists/centennial-park" },
        ],
      },
      {
        heading: "NORTHERN BEACHES",
        items: [
          { label: "Manly", href: "/removalists/manly" },
          { label: "Dee Why", href: "/removalists/dee-why" },
          { label: "Mona Vale", href: "/removalists/mona-vale" },
          { label: "Brookvale", href: "/removalists/brookvale" },
          { label: "Freshwater", href: "/removalists/freshwater" },
          { label: "Narrabeen", href: "/removalists/narrabeen" },
          { label: "Collaroy", href: "/removalists/collaroy" },
          { label: "Avalon Beach", href: "/removalists/avalon-beach" },
          { label: "North Manly", href: "/removalists/north-manly" },
          { label: "Balgowlah", href: "/removalists/balgowlah" },
          { label: "Newport Beach", href: "/removalists/newport-beach" },
          { label: "Palm Beach", href: "/removalists/palm-beach" },
          { label: "Warriewood", href: "/removalists/warriewood" },
          { label: "Curl Curl", href: "/removalists/curl-curl" },
          { label: "Queenscliff", href: "/removalists/queenscliff" },
          { label: "Harbord", href: "/removalists/fairlight" },
          { label: "Beacon Hill", href: "/removalists/beacon-hill" },
          { label: "Allambie Heights", href: "/removalists/allambie-heights" },
          { label: "Frenchs Forest", href: "/removalists/frenchs-forest" },
        ],
      },
    ],
  },
  {
    label: "Interstate",
    href: "/interstate",
    megaViewAllText: "View All 35+ Interstate Routes →",
    megaPrefix: "Sydney to ",
    megaDropdown: [
      {
        heading: "VIC",
        items: [
          { label: "Melbourne", href: "/interstate/melbourne" },
          { label: "Geelong", href: "/interstate/geelong" },
          { label: "Ballarat", href: "/interstate/ballarat" },
          { label: "Bendigo", href: "/interstate/bendigo" },
          { label: "Shepparton", href: "/interstate/shepparton" },
          { label: "Mildura", href: "/interstate/mildura" },
          { label: "Warrnambool", href: "/interstate/warrnambool" },
        ],
      },
      {
        heading: "QLD",
        items: [
          { label: "Brisbane", href: "/interstate/brisbane" },
          { label: "Gold Coast", href: "/interstate/gold-coast" },
          { label: "Sunshine Coast", href: "/interstate/sunshine-coast" },
          { label: "Cairns", href: "/interstate/cairns" },
          { label: "Townsville", href: "/interstate/townsville" },
          { label: "Toowoomba", href: "/interstate/toowoomba" },
          { label: "Rockhampton", href: "/interstate/rockhampton" },
          { label: "Mackay", href: "/interstate/mackay" },
        ],
      },
      {
        heading: "SA",
        items: [
          { label: "Adelaide", href: "/interstate/adelaide" },
          { label: "Mount Gambier", href: "/interstate/mount-gambier" },
          { label: "Port Lincoln", href: "/interstate/port-lincoln" },
          { label: "Whyalla", href: "/interstate/whyalla" },
          { label: "Murray Bridge", href: "/interstate/murray-bridge" },
        ],
      },
      {
        heading: "WA",
        items: [
          { label: "Perth", href: "/interstate/perth" },
          { label: "Fremantle", href: "/interstate/fremantle" },
          { label: "Bunbury", href: "/interstate/bunbury" },
          { label: "Geraldton", href: "/interstate/geraldton" },
          { label: "Kalgoorlie", href: "/interstate/kalgoorlie" },
          { label: "Broome", href: "/interstate/broome" },
        ],
      },
      {
        heading: "TAS",
        items: [
          { label: "Hobart", href: "/interstate/hobart" },
          { label: "Launceston", href: "/interstate/launceston" },
          { label: "Devonport", href: "/interstate/devonport" },
          { label: "Burnie", href: "/interstate/burnie" },
        ],
      },
      {
        heading: "NT",
        items: [
          { label: "Darwin", href: "/interstate/darwin" },
          { label: "Alice Springs", href: "/interstate/alice-springs" },
          { label: "Katherine", href: "/interstate/katherine" },
        ],
      },
    ],
  },
  {
    label: "International",
    href: "/international",
    megaViewAllText: "View All 160+ International Destinations →",
    megaPrefix: "Sydney to ",
    megaDropdown: [
      {
        heading: "ASIA PACIFIC",
        items: [
          { label: "New Zealand", href: "/international/new-zealand", flag: getFlag("New Zealand") },
          { label: "Singapore", href: "/international/singapore", flag: getFlag("Singapore") },
          { label: "Hong Kong", href: "/international/hong-kong", flag: getFlag("Hong Kong") },
          { label: "Japan", href: "/international/japan", flag: getFlag("Japan") },
          { label: "China", href: "/international/china", flag: getFlag("China") },
          { label: "South Korea", href: "/international/south-korea", flag: getFlag("South Korea") },
          { label: "Malaysia", href: "/international/malaysia", flag: getFlag("Malaysia") },
          { label: "Thailand", href: "/international/thailand", flag: getFlag("Thailand") },
          { label: "Indonesia", href: "/international/indonesia", flag: getFlag("Indonesia") },
          { label: "Philippines", href: "/international/philippines", flag: getFlag("Philippines") },
          { label: "Vietnam", href: "/international/vietnam", flag: getFlag("Vietnam") },
          { label: "India", href: "/international/india", flag: getFlag("India") },
          { label: "Taiwan", href: "/international/taiwan", flag: getFlag("Taiwan") },
          { label: "Papua New Guinea", href: "/international/papua-new-guinea", flag: getFlag("Papua New Guinea") },
          { label: "Fiji", href: "/international/fiji", flag: getFlag("Fiji") },
          { label: "Sri Lanka", href: "/international/sri-lanka", flag: getFlag("Sri Lanka") },
          { label: "Myanmar", href: "/international/myanmar", flag: getFlag("Myanmar") },
          { label: "Bangladesh", href: "/international/bangladesh", flag: getFlag("Bangladesh") },
          { label: "Cambodia", href: "/international/cambodia", flag: getFlag("Cambodia") },
          { label: "Pakistan", href: "/international/pakistan", flag: getFlag("Pakistan") },
          { label: "Nepal", href: "/international/nepal", flag: getFlag("Nepal") },
          { label: "Laos", href: "/international/laos", flag: getFlag("Laos") },
          { label: "Mongolia", href: "/international/mongolia", flag: getFlag("Mongolia") },
          { label: "Brunei", href: "/international/brunei", flag: getFlag("Brunei") },
          { label: "Macau", href: "/international/macau", flag: getFlag("Macau") },
          { label: "Samoa", href: "/international/samoa", flag: getFlag("Samoa") },
          { label: "Tonga", href: "/international/tonga", flag: getFlag("Tonga") },
          { label: "Vanuatu", href: "/international/vanuatu", flag: getFlag("Vanuatu") },
          { label: "Solomon Islands", href: "/international/solomon-islands", flag: getFlag("Solomon Islands") },
          { label: "Guam", href: "/international/guam", flag: getFlag("Guam") },
          { label: "Tahiti", href: "/international/tahiti", flag: getFlag("Tahiti") },
          { label: "New Caledonia", href: "/international/new-caledonia", flag: getFlag("New Caledonia") },
        ],
      },
      {
        heading: "EUROPE",
        items: [
          { label: "United Kingdom", href: "/international/united-kingdom", flag: getFlag("United Kingdom") },
          { label: "Ireland", href: "/international/ireland", flag: getFlag("Ireland") },
          { label: "Germany", href: "/international/germany", flag: getFlag("Germany") },
          { label: "France", href: "/international/france", flag: getFlag("France") },
          { label: "Netherlands", href: "/international/netherlands", flag: getFlag("Netherlands") },
          { label: "Italy", href: "/international/italy", flag: getFlag("Italy") },
          { label: "Spain", href: "/international/spain", flag: getFlag("Spain") },
          { label: "Belgium", href: "/international/belgium", flag: getFlag("Belgium") },
          { label: "Switzerland", href: "/international/switzerland", flag: getFlag("Switzerland") },
          { label: "Sweden", href: "/international/sweden", flag: getFlag("Sweden") },
          { label: "Norway", href: "/international/norway", flag: getFlag("Norway") },
          { label: "Denmark", href: "/international/denmark", flag: getFlag("Denmark") },
          { label: "Austria", href: "/international/austria", flag: getFlag("Austria") },
          { label: "Portugal", href: "/international/portugal", flag: getFlag("Portugal") },
          { label: "Greece", href: "/international/greece", flag: getFlag("Greece") },
          { label: "Poland", href: "/international/poland", flag: getFlag("Poland") },
          { label: "Finland", href: "/international/finland", flag: getFlag("Finland") },
          { label: "Czech Republic", href: "/international/czech-republic", flag: getFlag("Czech Republic") },
          { label: "Hungary", href: "/international/hungary", flag: getFlag("Hungary") },
          { label: "Romania", href: "/international/romania", flag: getFlag("Romania") },
          { label: "Croatia", href: "/international/croatia", flag: getFlag("Croatia") },
          { label: "Turkey", href: "/international/turkey", flag: getFlag("Turkey") },
          { label: "Cyprus", href: "/international/cyprus", flag: getFlag("Cyprus") },
          { label: "Malta", href: "/international/malta", flag: getFlag("Malta") },
          { label: "Luxembourg", href: "/international/luxembourg", flag: getFlag("Luxembourg") },
          { label: "Iceland", href: "/international/iceland", flag: getFlag("Iceland") },
          { label: "Estonia", href: "/international/estonia", flag: getFlag("Estonia") },
          { label: "Latvia", href: "/international/latvia", flag: getFlag("Latvia") },
          { label: "Lithuania", href: "/international/lithuania", flag: getFlag("Lithuania") },
          { label: "Slovakia", href: "/international/slovakia", flag: getFlag("Slovakia") },
          { label: "Slovenia", href: "/international/slovenia", flag: getFlag("Slovenia") },
          { label: "Bulgaria", href: "/international/bulgaria", flag: getFlag("Bulgaria") },
          { label: "Serbia", href: "/international/serbia", flag: getFlag("Serbia") },
          { label: "Monaco", href: "/international/monaco", flag: getFlag("Monaco") },
        ],
      },
      {
        heading: "NORTH AMERICA & CARIBBEAN",
        items: [
          { label: "United States", href: "/international/united-states", flag: getFlag("United States") },
          { label: "Canada", href: "/international/canada", flag: getFlag("Canada") },
          { label: "Mexico", href: "/international/mexico", flag: getFlag("Mexico") },
          { label: "Costa Rica", href: "/international/costa-rica", flag: getFlag("Costa Rica") },
          { label: "Panama", href: "/international/panama", flag: getFlag("Panama") },
          { label: "Jamaica", href: "/international/jamaica", flag: getFlag("Jamaica") },
          { label: "Trinidad & Tobago", href: "/international/trinidad-and-tobago", flag: getFlag("Trinidad and Tobago") },
          { label: "Bermuda", href: "/international/bermuda", flag: getFlag("Bermuda") },
          { label: "Cayman Islands", href: "/international/cayman-islands", flag: getFlag("Cayman Islands") },
          { label: "Guatemala", href: "/international/guatemala", flag: getFlag("Guatemala") },
          { label: "Honduras", href: "/international/honduras", flag: getFlag("Honduras") },
          { label: "El Salvador", href: "/international/el-salvador", flag: getFlag("El Salvador") },
          { label: "Nicaragua", href: "/international/nicaragua", flag: getFlag("Nicaragua") },
          { label: "Dominican Republic", href: "/international/dominican-republic", flag: getFlag("Dominican Republic") },
          { label: "Haiti", href: "/international/haiti", flag: getFlag("Haiti") },
          { label: "Bahamas", href: "/international/bahamas", flag: getFlag("Bahamas") },
          { label: "Barbados", href: "/international/barbados", flag: getFlag("Barbados") },
          { label: "Cuba", href: "/international/cuba", flag: getFlag("Cuba") },
          { label: "Puerto Rico", href: "/international/puerto-rico", flag: getFlag("Puerto Rico") },
          { label: "Brazil", href: "/international/brazil", flag: getFlag("Brazil") },
          { label: "Argentina", href: "/international/argentina", flag: getFlag("Argentina") },
          { label: "Chile", href: "/international/chile", flag: getFlag("Chile") },
          { label: "Colombia", href: "/international/colombia", flag: getFlag("Colombia") },
          { label: "Peru", href: "/international/peru", flag: getFlag("Peru") },
          { label: "Ecuador", href: "/international/ecuador", flag: getFlag("Ecuador") },
          { label: "Uruguay", href: "/international/uruguay", flag: getFlag("Uruguay") },
          { label: "Venezuela", href: "/international/venezuela", flag: getFlag("Venezuela") },
          { label: "Paraguay", href: "/international/paraguay", flag: getFlag("Paraguay") },
          { label: "Bolivia", href: "/international/bolivia", flag: getFlag("Bolivia") },
        ],
      },
      {
        heading: "MIDDLE EAST",
        items: [
          { label: "UAE", href: "/international/united-arab-emirates", flag: getFlag("United Arab Emirates") },
          { label: "Qatar", href: "/international/qatar", flag: getFlag("Qatar") },
          { label: "Saudi Arabia", href: "/international/saudi-arabia", flag: getFlag("Saudi Arabia") },
          { label: "Israel", href: "/international/israel", flag: getFlag("Israel") },
          { label: "Kuwait", href: "/international/kuwait", flag: getFlag("Kuwait") },
          { label: "Bahrain", href: "/international/bahrain", flag: getFlag("Bahrain") },
          { label: "Oman", href: "/international/oman", flag: getFlag("Oman") },
          { label: "Jordan", href: "/international/jordan", flag: getFlag("Jordan") },
          { label: "Lebanon", href: "/international/lebanon", flag: getFlag("Lebanon") },
          { label: "Iraq", href: "/international/iraq", flag: getFlag("Iraq") },
          { label: "Iran", href: "/international/iran", flag: getFlag("Iran") },
          { label: "Yemen", href: "/international/yemen", flag: getFlag("Yemen") },
          { label: "Syria", href: "/international/syria", flag: getFlag("Syria") },
          { label: "South Africa", href: "/international/south-africa", flag: getFlag("South Africa") },
          { label: "Kenya", href: "/international/kenya", flag: getFlag("Kenya") },
          { label: "Nigeria", href: "/international/nigeria", flag: getFlag("Nigeria") },
          { label: "Ghana", href: "/international/ghana", flag: getFlag("Ghana") },
          { label: "Egypt", href: "/international/egypt", flag: getFlag("Egypt") },
          { label: "Morocco", href: "/international/morocco", flag: getFlag("Morocco") },
          { label: "Tanzania", href: "/international/tanzania", flag: getFlag("Tanzania") },
          { label: "Ethiopia", href: "/international/ethiopia", flag: getFlag("Ethiopia") },
          { label: "Mauritius", href: "/international/mauritius", flag: getFlag("Mauritius") },
          { label: "Mozambique", href: "/international/mozambique", flag: getFlag("Mozambique") },
          { label: "Uganda", href: "/international/uganda", flag: getFlag("Uganda") },
          { label: "Zimbabwe", href: "/international/zimbabwe", flag: getFlag("Zimbabwe") },
          { label: "Botswana", href: "/international/botswana", flag: getFlag("Botswana") },
          { label: "Namibia", href: "/international/namibia", flag: getFlag("Namibia") },
          { label: "Zambia", href: "/international/zambia", flag: getFlag("Zambia") },
          { label: "Senegal", href: "/international/senegal", flag: getFlag("Senegal") },
          { label: "Tunisia", href: "/international/tunisia", flag: getFlag("Tunisia") },
          { label: "Rwanda", href: "/international/rwanda", flag: getFlag("Rwanda") },
        ],
      },
    ],
  },
  { label: "Storage", href: "/storage" },
  { label: "Business", href: "/corporate-relocations" },
];

const UTILITY_NAV = [
  { label: "Blog", href: "/blog" },
  { label: "Online Payments", href: "/payments" },
  { label: "Guides & Resources", href: "/resources" },
  { label: "Media", href: "/media" },
  { label: "Contact", href: "/contact" },
];

function DropdownMenu({ items, isOpen }: { items: DropdownItem[]; isOpen: boolean }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.15 }}
          className="absolute top-full left-0 pt-2 z-[60]"
        >
          <div className="bg-white rounded-lg shadow-xl border border-gray-100 py-2 min-w-[280px]">
            {items.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                className="flex items-start gap-3 px-5 py-3 hover:bg-gray-50 transition-colors group"
              >
                {item.iconColor && (
                  <span
                    className="w-7 h-7 rounded-full flex-shrink-0 mt-0.5 flex items-center justify-center"
                    style={{ backgroundColor: item.iconColor }}
                  >
                    {item.icon && <item.icon size={14} className="text-white" />}
                  </span>
                )}
                <div className="flex-1">
                  <div className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors flex items-center gap-2">
                    {item.flag && <img src={item.flag} alt="" className="w-5 h-3.5 object-cover rounded-[1px]" loading="lazy" />}
                    {item.label}
                  </div>
                  {item.description && (
                    <div className="text-xs text-gray-500 mt-0.5">{item.description}</div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MegaDropdownMenu({ groups, isOpen, viewAllLink, viewAllText, prefix }: { groups: DropdownGroup[]; isOpen: boolean; viewAllLink: string; viewAllText: string; prefix?: string }) {
  const colCount = groups.length <= 4 ? groups.length : (groups.length <= 6 ? groups.length : 4);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.15 }}
          className="absolute left-0 right-0 top-full z-[60]"
        >
          <div className="bg-white shadow-2xl border-t border-gray-200 max-h-[80vh] overflow-y-auto">
            <div className="max-w-7xl mx-auto px-6 py-5">
              <div className="mb-4">
                <Link
                  href={viewAllLink}
                  className="text-sm font-semibold text-primary hover:text-red-700 transition-colors"
                >
                  {viewAllText}
                </Link>
              </div>
              <div
                className="grid gap-x-8"
                style={{ gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))` }}
              >
                {groups.map((group) => (
                  <div key={group.heading}>
                    <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-3">
                      {group.heading}
                    </h4>
                    <div className="space-y-0">
                      {group.items.map((item) => (
                        <Link
                          key={item.href + item.label}
                          href={item.href}
                          className="flex items-center gap-2 py-[3px] hover:text-primary transition-colors group"
                        >
                          {item.flag && <img src={item.flag} alt="" className="w-5 h-3.5 object-cover rounded-[1px] flex-shrink-0" loading="lazy" />}
                          <span className="text-[13px] text-gray-600 group-hover:text-primary transition-colors whitespace-nowrap">
                            {prefix}{item.label}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function NavItemWithDropdown({ item }: { item: NavItem }) {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const handleEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setIsOpen(false), 200);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  if (!item.dropdown && !item.megaDropdown) {
    return (
      <Link
        href={item.href}
        className="text-[13px] font-medium text-gray-700 hover:text-primary transition-colors whitespace-nowrap"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div
      className={item.megaDropdown ? "static" : "relative"}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        className="flex items-center gap-0.5 text-[13px] font-medium text-gray-700 hover:text-primary transition-colors whitespace-nowrap"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {item.label}
        <ChevronDown
          size={12}
          className={cn("transition-transform", isOpen && "rotate-180")}
        />
      </button>
      {item.megaDropdown ? (
        <MegaDropdownMenu
          groups={item.megaDropdown}
          isOpen={isOpen}
          viewAllLink={item.href}
          viewAllText={item.megaViewAllText || `View All ${item.label} →`}
          prefix={item.megaPrefix}
        />
      ) : (
        <DropdownMenu items={item.dropdown!} isOpen={isOpen} />
      )}
    </div>
  );
}

function MobileDropdown({ item }: { item: NavItem }) {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  if (!item.dropdown && !item.megaDropdown) {
    return (
      <Link
        href={item.href}
        className="text-xl font-display font-semibold text-foreground hover:text-primary py-1"
      >
        {item.label}
      </Link>
    );
  }

  if (item.megaDropdown) {
    return (
      <div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full text-xl font-display font-semibold text-foreground hover:text-primary py-1"
          aria-expanded={isOpen}
        >
          {item.label}
          <ChevronDown
            size={18}
            className={cn("transition-transform", isOpen && "rotate-180")}
          />
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pl-4 pt-2 pb-3">
                <Link
                  href={item.href}
                  className="text-base font-semibold text-primary hover:text-red-700 transition-colors py-1 block mb-2"
                >
                  {item.megaViewAllText || `View All ${item.label} →`}
                </Link>
                {item.megaDropdown.map((group) => (
                  <div key={group.heading} className="mb-1">
                    <button
                      onClick={() => setExpandedGroup(expandedGroup === group.heading ? null : group.heading)}
                      className="flex items-center justify-between w-full text-sm font-bold text-gray-800 hover:text-primary py-1.5"
                    >
                      {group.heading}
                      <ChevronDown
                        size={14}
                        className={cn("transition-transform text-gray-400", expandedGroup === group.heading && "rotate-180")}
                      />
                    </button>
                    <AnimatePresence>
                      {expandedGroup === group.heading && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-2 pb-2 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5">
                            {group.items.map((sub) => (
                              <Link
                                key={sub.href + sub.label}
                                href={sub.href}
                                className="text-sm text-muted-foreground hover:text-primary transition-colors py-1 flex items-center gap-1.5"
                              >
                                {sub.flag && <img src={sub.flag} alt="" className="w-5 h-3.5 object-cover rounded-[1px] flex-shrink-0" loading="lazy" />}
                                {item.megaPrefix}{sub.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-xl font-display font-semibold text-foreground hover:text-primary py-1"
        aria-expanded={isOpen}
      >
        {item.label}
        <ChevronDown
          size={18}
          className={cn("transition-transform", isOpen && "rotate-180")}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pl-4 pt-2 pb-3 flex flex-col gap-2">
              {item.dropdown!.map((sub) => (
                <Link
                  key={sub.href + sub.label}
                  href={sub.href}
                  className="text-base text-muted-foreground hover:text-primary transition-colors py-1 flex items-center gap-2"
                >
                  {sub.iconColor && (
                    <span
                      className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: sub.iconColor }}
                    >
                      {sub.icon && <sub.icon size={11} className="text-white" />}
                    </span>
                  )}
                  {sub.flag && <img src={sub.flag} alt="" className="w-4 h-3 object-cover rounded-[1px] flex-shrink-0" loading="lazy" />}
                  {sub.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [promoBannerVisible, setPromoBannerVisible] = useState(() => {
    return sessionStorage.getItem("nuss-promo-dismissed") !== "true";
  });
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50">
        <AnimatePresence>
          {promoBannerVisible && (
            <motion.div
              initial={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-primary text-white text-center text-sm py-2 px-4 relative overflow-hidden"
            >
              <div className="max-w-7xl mx-auto flex items-center justify-center gap-4 flex-wrap">
                <span>
                  <span className="font-semibold">10% off your first move</span>
                  {" "}— automatically applied to your quote
                </span>
                <Link
                  href="/quote"
                  className="bg-white text-primary text-xs font-bold px-4 py-1.5 rounded-sm uppercase tracking-wide hover:bg-gray-100 transition-colors"
                >
                  Get a Free Quote
                </Link>
              </div>
              <button
                onClick={() => {
                  setPromoBannerVisible(false);
                  sessionStorage.setItem("nuss-promo-dismissed", "true");
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
                aria-label="Dismiss promotional banner"
              >
                <X size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div
          className={cn(
            "bg-white transition-all duration-300 border-b relative",
            isScrolled ? "shadow-sm border-gray-200" : "border-gray-100"
          )}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-14">
              <Link
                href="/"
                className="text-2xl font-display font-bold tracking-tighter text-primary flex-shrink-0 mr-6"
              >
                NUSS
              </Link>

              <nav className="hidden xl:flex items-center gap-4 flex-1" aria-label="Main navigation">
                {MAIN_NAV.map((item) => (
                  <NavItemWithDropdown key={item.label} item={item} />
                ))}
              </nav>

              <div className="hidden xl:flex items-center gap-3 flex-shrink-0 ml-4">
                <a
                  href="tel:+61294254600"
                  className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 hover:text-primary transition-colors whitespace-nowrap"
                >
                  <Phone size={14} className="text-primary" />
                  (02) 9425 4600
                </a>
                <Link
                  href="/contact"
                  className="text-xs font-semibold px-4 py-1.5 border border-gray-300 text-gray-700 rounded-full hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
                >
                  Contact
                </Link>
                <Link
                  href="/quote"
                  className="bg-primary text-white text-xs font-semibold px-5 py-1.5 rounded-full hover:bg-red-700 transition-colors whitespace-nowrap"
                >
                  Get a Quote
                </Link>
              </div>

              <div className="xl:hidden flex items-center gap-3">
                <a
                  href="tel:+61294254600"
                  className="text-primary"
                  aria-label="Call NUSS"
                >
                  <Phone size={20} />
                </a>
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="text-gray-700 transition-colors p-1"
                  aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                >
                  {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
                </button>
              </div>
            </div>
          </div>

          <div className="hidden xl:block border-t border-gray-100 bg-gray-50/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <nav className="flex items-center justify-end gap-6 h-8" aria-label="Utility navigation">
                {UTILITY_NAV.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-[11px] font-medium text-gray-400 hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 bottom-0 z-40 bg-white overflow-y-auto"
            style={{ top: promoBannerVisible ? "calc(36px + 56px)" : "56px" }}
          >
            <nav className="flex flex-col gap-1 p-6 pt-4">
              <div className="flex flex-col gap-1 pb-4 border-b border-gray-100">
                {MAIN_NAV.map((item) => (
                  <MobileDropdown key={item.label} item={item} />
                ))}
              </div>
              <div className="flex flex-col gap-2 py-4 border-b border-gray-100">
                {UTILITY_NAV.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-base text-gray-500 hover:text-primary"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="pt-4 flex flex-col gap-3">
                <a
                  href="tel:+61294254600"
                  className="flex items-center gap-2 text-foreground font-semibold"
                >
                  <Phone size={18} className="text-primary" />
                  (02) 9425 4600
                </a>
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center bg-primary text-white px-8 py-3 text-base font-semibold hover:bg-red-700 transition-colors rounded-full"
                >
                  Get a Quote
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
