import React, { useState, useEffect } from 'react';
import { Search, Menu, X, ArrowRight } from 'lucide-react';
import './_group.css';

// --- Data Models ---
const MAIN_NAV = [
  { label: "Markets", href: "#" },
  { label: "Services", href: "#" },
  { label: "Projects", href: "#" },
  { label: "Insights", href: "#" },
];

const SECONDARY_NAV = [
  { label: "About", href: "#" },
  { label: "Careers", href: "#" },
  { label: "News", href: "#" },
  { label: "Contact", href: "#" },
];

const IDEAS = [
  {
    id: 1,
    title: "How do we tackle decarbonization across industries?",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop"
  },
  {
    id: 2,
    title: "How can we convert hospitals to a clean energy future?",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop"
  },
  {
    id: 3,
    title: "Can virtual design transform the efficiency of building?",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop"
  },
  {
    id: 4,
    title: "Decarbonizing shipping: why it matters",
    image: "https://images.unsplash.com/photo-1494412519320-aa3da3e144a8?w=800&h=600&fit=crop"
  }
];

const WORK = [
  {
    id: 1,
    title: "Olympic Winter Games: sustainable design",
    category: "Sports Architecture",
    image: "https://images.unsplash.com/photo-1516565158223-956dfa2072f2?w=800&h=600&fit=crop"
  },
  {
    id: 2,
    title: "Transforming Melbourne's transport experience",
    category: "Infrastructure",
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&h=600&fit=crop"
  },
  {
    id: 3,
    title: "A more resilient Providence Riverwalk",
    category: "Urban Design",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&h=600&fit=crop"
  },
  {
    id: 4,
    title: "Preserving railways for future generations",
    category: "Transport",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800&h=600&fit=crop"
  }
];

const PEOPLE = [
  { name: "Corey Wong", role: "Transport Consultant", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop" },
  { name: "Alison Kilby", role: "Mechanical Engineer", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop" },
  { name: "Alex Price", role: "Project Manager", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop" },
  { name: "Chandan Joshi", role: "Structural Engineer", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" },
  { name: "Geffen Oren", role: "Sustainability Consultant", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop" },
  { name: "Brittany Moffett", role: "Resilience Engineer", img: "https://images.unsplash.com/photo-1598550874175-4d0ef43ee90d?w=400&h=400&fit=crop" }
];

const FOOTER_LINKS = {
  "Services": [
    { label: "Advisory", href: "#" },
    { label: "Buildings", href: "#" },
    { label: "Climate & Sustainability", href: "#" },
    { label: "Digital", href: "#" },
    { label: "Infrastructure", href: "#" },
  ],
  "Information": [
    { label: "About Arup", href: "#" },
    { label: "Careers", href: "#" },
    { label: "News", href: "#" },
    { label: "Publications", href: "#" },
  ],
  "Legal": [
    { label: "Accessibility", href: "#" },
    { label: "Privacy policy", href: "#" },
    { label: "Terms of use", href: "#" },
    { label: "Cookie policy", href: "#" },
  ]
};

export function VariantA() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-foreground font-sans selection:bg-primary/20 selection:text-primary">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || mobileMenuOpen
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border py-3"
            : "bg-white py-5"
        }`}
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-primary" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a 
              href="#" 
              className="text-3xl font-['Spectral'] font-bold tracking-tighter text-primary hover:opacity-80 transition-opacity"
            >
              ARUP
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex flex-col items-end gap-2">
              {/* Secondary Nav */}
              <nav className="flex items-center gap-5 text-[13px] font-medium text-muted-foreground">
                {SECONDARY_NAV.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="hover:text-primary transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* Main Nav */}
              <nav className="flex items-center gap-7 text-[15px] font-semibold text-foreground">
                {MAIN_NAV.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="hover:text-primary transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <button 
                  className="ml-2 text-foreground hover:text-primary transition-colors"
                  aria-label="Search"
                >
                  <Search size={18} />
                </button>
              </nav>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden flex items-center gap-4">
              <button
                className="text-foreground hover:text-primary transition-colors"
                aria-label="Search"
              >
                <Search size={22} />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-foreground hover:text-primary transition-colors p-1"
              >
                {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-24 pb-8 px-6 overflow-y-auto">
          <nav className="flex flex-col gap-6 mt-4">
            <div className="flex flex-col gap-5 pb-6 border-b border-border">
              {MAIN_NAV.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-2xl font-['Spectral'] font-semibold text-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-4">
              {SECONDARY_NAV.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-base font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}

      <main className="pt-28 md:pt-36">
        {/* HERO SECTION */}
        <section className="pb-16 md:pb-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div>
                <div className="w-12 h-[3px] bg-primary mb-6 md:mb-8" />
                <h1 className="text-[2.75rem] md:text-6xl lg:text-[4.5rem] font-['Spectral'] font-bold text-foreground leading-[1.05] tracking-tight mb-6">
                  We are designing a more resilient future
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground font-light mb-8 max-w-xl leading-relaxed">
                  Partnering with clients to shape a better world through innovative engineering and sustainable design.
                </p>
                <a 
                  href="#"
                  className="inline-flex items-center gap-2 bg-primary text-white px-7 py-3.5 text-[15px] font-semibold hover:bg-[#C00015] transition-colors duration-200"
                >
                  Explore our projects
                  <ArrowRight size={18} />
                </a>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden shadow-sm bg-secondary">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                >
                  <source src="https://www.arup.com/globalassets/video/homepage/resilience-homepage-video.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <hr className="border-t border-border" />
        </div>

        {/* IDEAS SECTION */}
        <section className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex justify-between items-end mb-10">
              <h2 className="text-3xl md:text-4xl font-['Spectral'] font-bold text-foreground tracking-tight">Ideas</h2>
              <a href="#" className="hidden md:flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:text-[#C00015] transition-colors">
                View all insights <ArrowRight size={16} />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {IDEAS.map((idea) => (
                <a 
                  key={idea.id}
                  href="#"
                  className="group flex flex-col bg-white border border-transparent hover:border-border hover:shadow-sm transition-all duration-300 relative overflow-hidden"
                >
                  {/* Subtle red left border on hover */}
                  <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-300 z-10" />
                  
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={idea.image} 
                      alt={idea.title}
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <h3 className="text-xl font-['Spectral'] font-semibold leading-snug group-hover:text-primary transition-colors">
                      {idea.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <hr className="border-t border-border" />
        </div>

        {/* OUR WORK SECTION */}
        <section className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex justify-between items-end mb-10">
              <h2 className="text-3xl md:text-4xl font-['Spectral'] font-bold text-foreground tracking-tight">Our work</h2>
              <a href="#" className="flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:text-[#C00015] transition-colors">
                See our projects <ArrowRight size={16} />
              </a>
            </div>

            <div className="flex gap-6 overflow-x-auto pb-6 snap-x no-scrollbar">
              {WORK.map((work) => (
                <a 
                  key={work.id}
                  href="#"
                  className="group min-w-[280px] md:min-w-[360px] lg:min-w-[420px] snap-start bg-white border border-transparent hover:border-border hover:shadow-sm transition-all duration-300 relative flex flex-col"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-300 z-10" />
                  
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img 
                      src={work.image} 
                      alt={work.title}
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 flex-grow">
                    <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 group-hover:text-primary transition-colors">
                      {work.category}
                    </div>
                    <h3 className="text-2xl font-['Spectral'] font-semibold leading-tight group-hover:text-primary transition-colors">
                      {work.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <hr className="border-t border-border" />
        </div>

        {/* OUR PEOPLE SECTION */}
        <section className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <h2 className="text-3xl md:text-4xl font-['Spectral'] font-bold text-foreground tracking-tight">Our people</h2>
              <a href="#" className="hidden md:flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:text-[#C00015] transition-colors">
                Careers at Arup <ArrowRight size={16} />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {PEOPLE.map((person) => (
                <a 
                  key={person.name}
                  href="#"
                  className="flex items-center gap-5 group"
                >
                  <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden flex-shrink-0 bg-secondary">
                    <img 
                      src={person.img} 
                      alt={person.name}
                      className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <div>
                    <h4 className="text-xl md:text-2xl font-['Spectral'] font-bold group-hover:text-primary transition-colors">
                      {person.name}
                    </h4>
                    <p className="text-[15px] text-muted-foreground mt-1 font-medium">{person.role}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <hr className="border-t border-border" />
        </div>

        {/* ISSUES SECTION */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex justify-between items-end mb-10">
              <h2 className="text-3xl md:text-4xl font-['Spectral'] font-bold text-foreground tracking-tight">Issues</h2>
              <a href="#" className="flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:text-[#C00015] transition-colors">
                View more issues <ArrowRight size={16} />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <a 
                href="#"
                className="bg-white border border-border p-8 md:p-10 hover:shadow-md transition-all duration-300 group relative overflow-hidden flex flex-col justify-between min-h-[240px]"
              >
                <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-300 z-10" />
                <div className="w-8 h-[2px] bg-primary mb-6" />
                <h3 className="text-2xl md:text-3xl font-['Spectral'] font-semibold leading-tight text-foreground group-hover:text-primary transition-colors">
                  How do we protect our cities from rising temperatures?
                </h3>
                <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-primary font-semibold text-sm">
                  Read more <ArrowRight size={16} />
                </div>
              </a>
              
              <a 
                href="#"
                className="bg-white border border-border p-8 md:p-10 hover:shadow-md transition-all duration-300 group relative overflow-hidden flex flex-col justify-between min-h-[240px]"
              >
                <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-300 z-10" />
                <div className="w-8 h-[2px] bg-primary mb-6" />
                <h3 className="text-2xl md:text-3xl font-['Spectral'] font-semibold leading-tight text-foreground group-hover:text-primary transition-colors">
                  How can coastal cities prepare for climate change?
                </h3>
                <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-primary font-semibold text-sm">
                  Read more <ArrowRight size={16} />
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-foreground text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {/* Brand Col */}
            <div className="space-y-6">
              <a href="#" className="text-4xl font-['Spectral'] font-bold text-primary block hover:opacity-80 transition-opacity">
                ARUP
              </a>
              <p className="text-white/70 max-w-[280px] text-sm leading-relaxed">
                Dedicated to sustainable development, Arup is a collective of designers, consultants and experts working globally.
              </p>
            </div>

            {/* Links Cols */}
            {Object.entries(FOOTER_LINKS).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-[17px] font-semibold mb-6 text-white tracking-tight">{title}</h3>
                <ul className="space-y-3.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a 
                        href={link.href}
                        className="text-white/60 hover:text-white hover:underline transition-colors text-[14.5px]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/40 text-[13px]">
              © {new Date().getFullYear()} Arup Group Limited. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/40 hover:text-white transition-colors text-[13px] uppercase tracking-wider font-semibold">LinkedIn</a>
              <a href="#" className="text-white/40 hover:text-white transition-colors text-[13px] uppercase tracking-wider font-semibold">Twitter</a>
              <a href="#" className="text-white/40 hover:text-white transition-colors text-[13px] uppercase tracking-wider font-semibold">Instagram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
