import React, { useState, useEffect } from "react";
import { ArrowRight, Search, Menu, X } from "lucide-react";
import "./_group.css";

const IDEAS = [
  {
    id: 1,
    title: "How do we tackle decarbonization across industries?",
    description: "Discover the pathways and technologies that can accelerate the transition to a net-zero future in the most challenging sectors.",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1200&h=800&fit=crop"
  },
  {
    id: 2,
    title: "How can we convert hospitals to a clean energy future?",
    description: "Exploring sustainable strategies for healthcare facilities to reduce emissions without compromising patient care.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&h=800&fit=crop"
  },
  {
    id: 3,
    title: "Can virtual design transform the efficiency of building?",
    description: "Digital twins and advanced modeling are reshaping how we plan, construct, and manage our built environment.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop"
  },
  {
    id: 4,
    title: "Decarbonizing shipping: why it matters",
    description: "The maritime industry is essential to global trade. Here is how we can navigate towards zero-emission shipping.",
    image: "https://images.unsplash.com/photo-1494412519320-aa3da3e144a8?w=1200&h=800&fit=crop"
  }
];

const WORK = [
  {
    id: 1,
    title: "Olympic Winter Games: sustainable design",
    category: "Sports Architecture",
    image: "https://images.unsplash.com/photo-1516565158223-956dfa2072f2?w=1200&h=800&fit=crop"
  },
  {
    id: 2,
    title: "Transforming Melbourne's transport experience",
    category: "Infrastructure",
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1200&h=800&fit=crop"
  },
  {
    id: 3,
    title: "A more resilient Providence Riverwalk",
    category: "Urban Design",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1200&h=800&fit=crop"
  },
  {
    id: 4,
    title: "Preserving railways for future generations",
    category: "Transport",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1200&h=800&fit=crop"
  }
];

const PEOPLE = [
  { name: "Corey Wong", role: "Transport Consultant", bio: "Corey specializes in integrated transport planning and future mobility solutions for growing cities.", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop" },
  { name: "Alison Kilby", role: "Mechanical Engineer", bio: "Alison leads sustainable building systems design with a focus on high-performance healthcare facilities.", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop" },
  { name: "Alex Price", role: "Project Manager", bio: "Alex delivers complex infrastructure projects, navigating multi-stakeholder environments to achieve resilient outcomes.", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop" },
  { name: "Chandan Joshi", role: "Structural Engineer", bio: "Chandan's expertise lies in computational design and optimizing structural forms for minimal embodied carbon.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" },
  { name: "Geffen Oren", role: "Sustainability Consultant", bio: "Geffen advises clients on circular economy strategies and science-based decarbonization targets.", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop" },
  { name: "Brittany Moffett", role: "Resilience Engineer", bio: "Brittany works at the intersection of climate science and engineering to fortify coastal communities.", img: "https://images.unsplash.com/photo-1598550874175-4d0ef43ee90d?w=400&h=400&fit=crop" }
];

const MAIN_NAV = [
  { label: "Markets", href: "/services" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Insights", href: "/" },
];

const SECONDARY_NAV = [
  { label: "About", href: "/about" },
  { label: "Careers", href: "/" },
  { label: "News", href: "/" },
  { label: "Contact", href: "/contact" },
];

const FOOTER_LINKS = {
  "Services": [
    { label: "Advisory", href: "/services" },
    { label: "Buildings", href: "/services" },
    { label: "Climate & Sustainability", href: "/services" },
    { label: "Digital", href: "/services" },
    { label: "Infrastructure", href: "/services" },
  ],
  "Information": [
    { label: "About Arup", href: "/about" },
    { label: "Careers", href: "/" },
    { label: "News", href: "/" },
    { label: "Publications", href: "/" },
  ],
  "Legal": [
    { label: "Accessibility", href: "/" },
    { label: "Privacy policy", href: "/" },
    { label: "Terms of use", href: "/" },
    { label: "Cookie policy", href: "/" },
  ]
};

export function VariantB() {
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
    <div className="min-h-screen bg-white text-[#1a1a1a] font-sans">
      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || mobileMenuOpen
            ? "bg-white/95 backdrop-blur-md border-b border-gray-200 py-4 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a
              href="/"
              className={`text-3xl font-['Spectral'] font-bold tracking-tight transition-colors ${
                isScrolled || mobileMenuOpen ? "text-[#E2001A]" : "text-[#E2001A]"
              }`}
            >
              ARUP
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex flex-col items-end gap-3">
              {/* Secondary Nav */}
              <nav className="flex items-center gap-6 text-sm font-medium">
                {SECONDARY_NAV.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`transition-colors hover:text-[#E2001A] ${
                      isScrolled ? "text-gray-500" : "text-gray-700"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* Main Nav */}
              <nav className="flex items-center gap-8 text-base font-semibold">
                {MAIN_NAV.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`transition-colors hover:text-[#E2001A] ${
                      isScrolled ? "text-gray-900" : "text-black"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  className={`ml-2 transition-colors hover:text-[#E2001A] ${
                    isScrolled ? "text-gray-900" : "text-black"
                  }`}
                  aria-label="Search"
                >
                  <Search size={20} />
                </button>
              </nav>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden flex items-center gap-4">
              <button
                className={`transition-colors hover:text-[#E2001A] ${
                  isScrolled || mobileMenuOpen ? "text-gray-900" : "text-black"
                }`}
                aria-label="Search"
              >
                <Search size={24} />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`transition-colors p-2 -mr-2 hover:text-[#E2001A] ${
                  isScrolled || mobileMenuOpen ? "text-gray-900" : "text-black"
                }`}
              >
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-24 pb-8 px-6 overflow-y-auto">
          <nav className="flex flex-col gap-6 mt-8">
            <div className="flex flex-col gap-4 pb-6 border-b border-gray-200">
              {MAIN_NAV.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-3xl font-['Spectral'] font-bold text-gray-900 hover:text-[#E2001A] transition-colors"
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
                  className="text-lg font-medium text-gray-500 hover:text-[#E2001A] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}

      {/* HERO SECTION - Full width video with semi-transparent panel */}
      <section className="relative h-screen min-h-[600px] w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="https://www.arup.com/globalassets/video/homepage/resilience-homepage-video.mp4" type="video/mp4" />
          </video>
        </div>
        
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl bg-white/90 backdrop-blur-sm p-8 md:p-16 rounded-sm shadow-2xl">
              <div className="w-20 h-[2px] bg-[#E2001A] mb-8" />
              <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-['Spectral'] font-bold text-black leading-[1.05] tracking-tight mb-8">
                Designing a more resilient future
              </h1>
              <p className="text-xl md:text-2xl text-gray-700 font-light mb-12 leading-relaxed">
                Partnering with clients to shape a better world through innovative engineering and sustainable design.
              </p>
              <a
                href="/projects"
                className="inline-flex items-center gap-3 bg-[#E2001A] text-white px-10 py-5 text-lg font-medium hover:bg-black transition-colors duration-300 rounded-sm"
              >
                Explore our projects
                <ArrowRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* IDEAS SECTION - 2 column layout with excerpts */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <div className="w-16 h-[1px] bg-[#E2001A] mb-6" />
            <div className="flex justify-between items-end">
              <h2 className="text-4xl md:text-5xl font-['Spectral'] font-bold text-black">Ideas</h2>
              <a href="/" className="hidden md:flex items-center gap-2 font-semibold text-[#E2001A] hover:text-black transition-colors group">
                View all insights <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {IDEAS.map((idea) => (
              <a href="#" key={idea.id} className="group flex flex-col">
                <div className="relative overflow-hidden aspect-[16/10] mb-8">
                  <img 
                    src={idea.image} 
                    alt={idea.title}
                    className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-3xl font-['Spectral'] font-bold leading-tight group-hover:text-[#E2001A] transition-colors mb-4">
                  {idea.title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {idea.description}
                </p>
              </a>
            ))}
          </div>
          
          <div className="mt-12 md:hidden">
            <a href="/" className="flex items-center gap-2 font-semibold text-[#E2001A] hover:text-black transition-colors">
              View all insights <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* OUR WORK SECTION - 2x2 Grid with overlays */}
      <section className="py-32 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <div className="w-16 h-[1px] bg-[#E2001A] mb-6" />
            <div className="flex justify-between items-end">
              <h2 className="text-4xl md:text-5xl font-['Spectral'] font-bold text-black">Our work</h2>
              <a href="/projects" className="hidden md:flex items-center gap-2 font-semibold text-[#E2001A] hover:text-black transition-colors group">
                See our projects <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WORK.map((work) => (
              <a href="#" key={work.id} className="group relative overflow-hidden aspect-[4/3] block">
                <img 
                  src={work.image} 
                  alt={work.title}
                  className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end text-white">
                  <div className="text-sm font-bold uppercase tracking-widest mb-4 text-[#E2001A]">
                    {work.category}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-['Spectral'] font-bold leading-tight">
                    {work.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
          
          <div className="mt-12 md:hidden">
            <a href="/projects" className="flex items-center gap-2 font-semibold text-[#E2001A] hover:text-black transition-colors">
              See our projects <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* OUR PEOPLE SECTION - Horizontal Cards */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-20">
            <div className="w-16 h-[1px] bg-[#E2001A] mb-6" />
            <div className="flex justify-between items-end">
              <h2 className="text-4xl md:text-5xl font-['Spectral'] font-bold text-black">Our people</h2>
              <a href="/" className="hidden md:flex items-center gap-2 font-semibold text-[#E2001A] hover:text-black transition-colors group">
                Careers at Arup <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-16">
            {PEOPLE.map((person) => (
              <a href="#" key={person.name} className="flex flex-col sm:flex-row gap-8 group items-start">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden flex-shrink-0 border-2 border-transparent group-hover:border-[#E2001A] transition-colors duration-300">
                  <img 
                    src={person.img} 
                    alt={person.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="text-2xl font-['Spectral'] font-bold text-black group-hover:text-[#E2001A] transition-colors mb-2">
                    {person.name}
                  </h4>
                  <p className="text-[#E2001A] font-semibold tracking-wide uppercase text-sm mb-4">{person.role}</p>
                  <p className="text-gray-600 leading-relaxed line-clamp-3">
                    {person.bio}
                  </p>
                </div>
              </a>
            ))}
          </div>
          
          <div className="mt-16 md:hidden">
            <a href="/" className="flex items-center gap-2 font-semibold text-[#E2001A] hover:text-black transition-colors">
              Careers at Arup <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* ISSUES SECTION - Large cards with red gradient */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <div className="w-16 h-[1px] bg-[#E2001A] mb-6" />
            <div className="flex justify-between items-end">
              <h2 className="text-4xl md:text-5xl font-['Spectral'] font-bold text-black">Issues</h2>
              <a href="/" className="hidden md:flex items-center gap-2 font-semibold text-[#E2001A] hover:text-black transition-colors group">
                View more issues <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <a 
              href="#"
              className="relative overflow-hidden border border-gray-200 p-10 md:p-16 hover:border-transparent transition-all duration-300 group rounded-sm shadow-sm hover:shadow-xl bg-white"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#E2001A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-12 h-[2px] bg-[#E2001A] mb-8 group-hover:w-24 transition-all duration-500" />
                <h3 className="text-3xl md:text-4xl font-['Spectral'] font-bold leading-tight text-black group-hover:text-[#E2001A] transition-colors">
                  How do we protect our cities from rising temperatures?
                </h3>
              </div>
            </a>
            
            <a 
              href="#"
              className="relative overflow-hidden border border-gray-200 p-10 md:p-16 hover:border-transparent transition-all duration-300 group rounded-sm shadow-sm hover:shadow-xl bg-white"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#E2001A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-12 h-[2px] bg-[#E2001A] mb-8 group-hover:w-24 transition-all duration-500" />
                <h3 className="text-3xl md:text-4xl font-['Spectral'] font-bold leading-tight text-black group-hover:text-[#E2001A] transition-colors">
                  How can coastal cities prepare for climate change?
                </h3>
              </div>
            </a>
          </div>
          
          <div className="mt-12 md:hidden">
            <a href="/" className="flex items-center gap-2 font-semibold text-[#E2001A] hover:text-black transition-colors">
              View more issues <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#111111] text-white pt-24 pb-12 border-t-[6px] border-[#E2001A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 lg:gap-12 mb-20">
            {/* Brand Col */}
            <div className="lg:col-span-2 space-y-8">
              <a href="/" className="text-5xl font-['Spectral'] font-bold text-white tracking-tight">
                ARUP
              </a>
              <p className="text-gray-400 max-w-sm text-lg leading-relaxed font-light">
                Dedicated to sustainable development, Arup is a collective of designers, consultants and experts working globally.
              </p>
            </div>

            {/* Links Cols */}
            {Object.entries(FOOTER_LINKS).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-xl font-['Spectral'] font-bold mb-8">{title}</h3>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a 
                        href={link.href}
                        className="text-gray-400 hover:text-white hover:pl-2 transition-all duration-300 text-base block"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Arup Group Limited. All rights reserved.
            </p>
            <div className="flex items-center gap-8">
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">LinkedIn</a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">Twitter</a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">Instagram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
