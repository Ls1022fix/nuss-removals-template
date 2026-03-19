import { useState } from "react";
import { useParams } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowRight, Check, MapPin, Phone, Clock, Shield,
  Home, Building2, Truck, Package, Star, Navigation, Mail,
  Users, DollarSign, GraduationCap, Globe, Train, ExternalLink,
  ChevronDown, Search, Landmark, School, FileText, Plane
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { getSuburbBySlug, getSuburbsByRegion } from "@/data/suburbs";

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between py-4 text-left group">
        <span className="text-base font-medium text-foreground group-hover:text-primary transition-colors pr-4">{question}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0">
          <ChevronDown size={18} className="text-gray-400" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
            <p className="pb-4 text-gray-600 leading-relaxed text-sm">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function SuburbProfile() {
  const { suburb } = useParams<{ suburb: string }>();
  const data = getSuburbBySlug(suburb || "");

  if (!data) {
    return (
      <Layout>
        <div className="pt-32 pb-20 text-center">
          <h1 className="text-4xl font-display font-bold">Suburb not found</h1>
          <p className="text-muted-foreground mt-4 mb-6">We couldn't find that suburb. Browse our full list below.</p>
          <Link href="/local" className="text-primary font-semibold hover:underline">Browse all Sydney suburbs</Link>
        </div>
      </Layout>
    );
  }

  const nearby = getSuburbsByRegion(data.region).filter(s => s.slug !== data.slug).slice(0, 12);
  const encodedName = encodeURIComponent(data.name);

  return (
    <Layout>
      <section className="relative h-[55vh] min-h-[420px] w-full overflow-hidden -mt-[88px]">
        <div className="absolute inset-0">
          <img src={data.heroImage} alt={`${data.name}, Sydney`} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-end pb-12 md:pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <nav className="flex items-center gap-2 text-white/60 text-sm mb-4">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                <span>/</span>
                <Link href="/local" className="hover:text-white transition-colors">Local</Link>
                <span>/</span>
                <span className="text-white/80">{data.name}</span>
              </nav>
              <div className="text-sm text-white/70 font-medium uppercase tracking-wider mb-3">
                Professional Removalists — {data.name} {data.postcode}
              </div>
              <div className="w-20 h-[2px] bg-primary mb-5" />
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-3">
                Removalists {data.name}
              </h1>
              <p className="text-white/80 max-w-2xl text-base md:text-lg leading-relaxed">
                Trusted removalists & moving company in {data.name}. NUSS Removals has been moving families and businesses in {data.name} since 1892. Fixed-price quotes, AFRA accredited, 4.9★ Google rated.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-4 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <span className="flex items-center gap-2"><Shield size={14} className="text-primary" /> FIDI Accredited</span>
              <span className="hidden md:flex items-center gap-2"><Clock size={14} className="text-primary" /> 132 years experience</span>
              <span className="hidden lg:flex items-center gap-2"><Star size={14} className="text-primary" /> 4.9★ Google rated</span>
            </div>
            <Link href="/quote" className="text-sm font-semibold text-primary hover:text-red-700 transition-colors flex items-center gap-1">
              Get a free quote <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-6 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Population</div>
              <div className="text-lg font-bold text-foreground">{data.population}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Median Price</div>
              <div className="text-lg font-bold text-foreground">{data.medianPrice}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">From Sydney CBD</div>
              <div className="text-lg font-bold text-foreground">{data.distanceFromCBD}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Local Council</div>
              <a href={data.councilDetails.website} target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-primary hover:underline">
                {data.councilDetails.name}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <div className="lg:col-span-2 space-y-14">

              <div>
                <h2 className="text-3xl font-display font-bold mb-6">About {data.name}</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">{data.overview}</p>
                <p className="text-muted-foreground leading-relaxed">
                  The {data.region} area is characterised by {data.character}. Our team of experienced removalists knows {data.name} and the surrounding streets inside out — from parking restrictions to building access requirements — ensuring a smooth moving day every time.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-display font-bold mb-4">Property types in {data.name}</h3>
                <div className="grid grid-cols-2 gap-3">
                  {data.propertyTypes.map((type) => (
                    <div key={type} className="flex items-start gap-3">
                      <Home size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{type}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-display font-bold mb-3">Local attractions & resources in {data.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">Discover what makes {data.name} a great place to live — parks, shopping, community services and more:</p>
                <div className="grid grid-cols-1 gap-3">
                  {data.localLinks.map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors group">
                      <ExternalLink size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{link.name}</span>
                        <p className="text-xs text-muted-foreground mt-0.5">{link.description}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-display font-bold mb-3">Transport options</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Plan your commute from {data.name} using{" "}
                  <a href="https://transportnsw.info/trip#/trip" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Transport NSW trip planner</a>:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {data.transport.map((t) => (
                    <div key={t} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Train size={16} className="text-primary" />
                      </div>
                      <span className="text-muted-foreground text-sm">{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-display font-bold mb-3">Research {data.name} properties</h3>
                <p className="text-sm text-muted-foreground mb-4">Explore property listings, market data, and suburb insights for {data.name}:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a href={`https://www.domain.com.au/suburb-profile/${data.slug}-nsw-${data.postcode}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors group">
                    <Search size={16} className="text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">Domain.com.au</span>
                      <p className="text-xs text-muted-foreground mt-0.5">Suburb profile, prices & demographics</p>
                    </div>
                  </a>
                  <a href={`https://www.realestate.com.au/neighbourhoods/${data.slug}-${data.postcode}-nsw`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors group">
                    <Search size={16} className="text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">RealEstate.com.au</span>
                      <p className="text-xs text-muted-foreground mt-0.5">Listings, sold prices & market trends</p>
                    </div>
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-display font-bold mb-3">Find schools in {data.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">Moving to {data.name}? Find local primary and secondary schools, compare NAPLAN results and explore school profiles:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { name: "NSW School Finder", url: "https://education.nsw.gov.au/school-finder", desc: "Find your local government school by address" },
                    { name: "My School", url: "https://www.myschool.edu.au", desc: "NAPLAN results, profiles & attendance data" },
                    { name: "Australian Schools Directory", url: "https://www.australianschoolsdirectory.com.au", desc: "All government & private schools listed" },
                    { name: "Private Schools Guide", url: "https://www.privateschoolsguide.com", desc: "Independent & Catholic school finder" },
                  ].map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors group">
                      <School size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{link.name}</span>
                        <p className="text-xs text-muted-foreground mt-0.5">{link.desc}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-display font-bold mb-3">Local services & government</h3>
                <p className="text-sm text-muted-foreground mb-4">Essential services and government contacts for {data.name} residents:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { name: "NSW Government", url: "https://www.nsw.gov.au", desc: "Services, licences, permits & government info" },
                    { name: "NSW Police Station Search", url: "https://www.police.nsw.gov.au/about_us/regions_background", desc: "Find your nearest police station" },
                    { name: "Service NSW", url: "https://www.service.nsw.gov.au", desc: "Driver licence, registration, rebates & more" },
                    { name: "Moving to NSW Guide", url: "https://www.nsw.gov.au/topics/moving-to-nsw", desc: "Official NSW Government relocation guide" },
                  ].map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors group">
                      <Landmark size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{link.name}</span>
                        <p className="text-xs text-muted-foreground mt-0.5">{link.desc}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-display font-bold mb-4">Council profile</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Council:</span>
                    <a href={data.councilDetails.website} target="_blank" rel="noopener noreferrer" className="ml-2 font-semibold text-primary hover:underline">{data.councilDetails.name}</a>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Phone:</span>
                    <a href={`tel:${data.councilDetails.phone.replace(/[^0-9+]/g, "")}`} className="ml-2 font-semibold hover:text-primary transition-colors">{data.councilDetails.phone}</a>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Address:</span>
                    <span className="ml-2 font-semibold">{data.councilDetails.address}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Website:</span>
                    <a href={data.councilDetails.website} target="_blank" rel="noopener noreferrer" className="ml-2 font-semibold text-primary hover:underline break-all">{data.councilDetails.website.replace('https://', '')}</a>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Area:</span>
                    <span className="ml-2 font-semibold">{data.councilDetails.area}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Residents:</span>
                    <span className="ml-2 font-semibold">{data.councilDetails.residents}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-display font-bold mb-5">{data.name} demographics</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { icon: Users, label: "Median Age", value: `${data.demographics.medianAge} years` },
                    { icon: Home, label: "Avg Household", value: `${data.demographics.householdSize} people` },
                    { icon: DollarSign, label: "Weekly Income", value: data.demographics.medianWeeklyIncome },
                    { icon: GraduationCap, label: "Uni Educated", value: data.demographics.universityEducated },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon size={14} className="text-primary" />
                        <span className="text-xs text-muted-foreground uppercase tracking-wide">{label}</span>
                      </div>
                      <span className="text-lg font-bold text-gray-900">{value}</span>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <span className="text-xs text-muted-foreground uppercase tracking-wide">Owner Occupied</span>
                    <div className="text-sm font-bold mt-1">{data.demographics.ownerOccupied}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <span className="text-xs text-muted-foreground uppercase tracking-wide">Renting</span>
                    <div className="text-sm font-bold mt-1">{data.demographics.renting}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <span className="text-xs text-muted-foreground uppercase tracking-wide">Families</span>
                    <div className="text-sm font-bold mt-1">{data.demographics.familyHouseholds}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <span className="text-xs text-muted-foreground uppercase tracking-wide">Singles</span>
                    <div className="text-sm font-bold mt-1">{data.demographics.singleHouseholds}</div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Globe size={14} className="text-primary" />
                      <span className="text-xs text-muted-foreground uppercase tracking-wide">Top ancestries</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {data.demographics.topAncestries.map(a => (
                        <span key={a} className="text-xs bg-white border border-gray-200 rounded px-2 py-1 text-gray-700">{a}</span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Globe size={14} className="text-primary" />
                      <span className="text-xs text-muted-foreground uppercase tracking-wide">Languages spoken</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {data.demographics.languagesSpoken.map(l => (
                        <span key={l} className="text-xs bg-white border border-gray-200 rounded px-2 py-1 text-gray-700">{l}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3">Source: Australian Bureau of Statistics Census</p>
              </div>

              <div className="bg-secondary rounded-lg p-8">
                <h3 className="text-2xl font-display font-bold mb-4">Moving tips for {data.name}</h3>
                <p className="text-muted-foreground leading-relaxed">{data.movingTips}</p>
                <p className="text-xs text-muted-foreground mt-4 italic">Based on 132+ years of moving experience in this area.</p>
              </div>

              <div className="bg-primary/[0.03] rounded-xl p-8">
                <h3 className="text-2xl font-display font-bold mb-3">Moving from {data.name}?</h3>
                <p className="text-muted-foreground mb-6">Get your free estimate from our {data.name} specialists. AFRA-certified. FIDI FAIMPLUS accredited.</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href={`mailto:hello@nuss.com.au?subject=Quote%20Request%20-%20Moving%20from%20${encodedName}`} className="inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 font-semibold rounded hover:bg-red-700 transition-colors">
                    <Mail size={16} />
                    Email for a Free Quote
                  </a>
                  <a href="tel:+61294254600" className="inline-flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 px-6 py-3 font-semibold rounded hover:border-primary hover:text-primary transition-colors">
                    <Phone size={16} />
                    (02) 9425 4600
                  </a>
                </div>
              </div>

              <div>
                <div className="w-16 h-[1px] bg-primary mb-6" />
                <h3 className="text-2xl font-display font-bold mb-6">Removalist services in {data.name}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8">
                  {[
                    { icon: Truck, text: "Professional furniture disassembly & reassembly" },
                    { icon: Package, text: "Protective wrapping of all items" },
                    { icon: Building2, text: "Apartment & unit moves with lift coordination" },
                    { icon: Package, text: "Export-grade packing & unpacking" },
                    { icon: Home, text: "Full-service home removals" },
                    { icon: Star, text: "Piano, art & specialty item moving" },
                    { icon: Package, text: "Short & long-term secure storage" },
                    { icon: Truck, text: "Interstate & international moves" },
                    { icon: Shield, text: "Comprehensive transit protection" },
                    { icon: Package, text: "Packing materials & supplies delivered" },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon size={16} className="text-primary" />
                      </div>
                      <span className="text-muted-foreground">{text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-display font-bold mb-4">
                  Frequently asked questions — {data.name} removalists
                </h3>
                <div className="border-t border-gray-200">
                  {data.faqs.map((faq) => (
                    <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-display font-bold mb-3">Moving to {data.name} from overseas?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  NUSS Removals has helped thousands of families relocate to Australia since 1892. Here are essential resources for your international move to {data.name}:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    { name: "Visa & Immigration", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-finder", desc: "Complete list of Australian visas", icon: FileText },
                    { name: "Healthcare & Medicare", url: "https://www.servicesaustralia.gov.au/medicare", desc: "Public Medicare and private insurance options", icon: Shield },
                    { name: "Education Options", url: "https://www.studyinaustralia.gov.au", desc: "Schools, TAFE and world-class universities", icon: School },
                    { name: "Getting Around Sydney", url: "https://transportnsw.info", desc: "Integrated public transport network", icon: Train },
                    { name: "Banking & Finance", url: "https://www.ato.gov.au/individuals/international-tax-for-individuals/coming-to-australia/", desc: "Tax and finance info for new arrivals", icon: DollarSign },
                    { name: "Australian Customs", url: "https://www.abf.gov.au/entering-and-leaving-australia/can-you-bring-it-in", desc: "Importing personal effects & household goods", icon: Package },
                    { name: "Service NSW", url: "https://www.service.nsw.gov.au", desc: "One-stop shop for NSW services", icon: Landmark },
                    { name: "NSW Government", url: "https://www.nsw.gov.au", desc: "Official NSW Government portal", icon: Globe },
                    { name: "Our International Services", url: "/international", desc: "Learn about our door-to-door international moving", icon: Plane },
                  ].map((link) => (
                    <a key={link.url} href={link.url} target={link.url.startsWith('/') ? undefined : "_blank"} rel={link.url.startsWith('/') ? undefined : "noopener noreferrer"} className="flex items-start gap-3 bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors group">
                      <link.icon size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{link.name}</span>
                        <p className="text-xs text-muted-foreground mt-0.5">{link.desc}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="inline-flex items-center justify-center gap-3 bg-primary text-white px-8 py-4 font-semibold hover:bg-red-700 transition-colors rounded-sm group">
                  Get a free quote <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <a href="tel:+61294254600" className="inline-flex items-center justify-center gap-3 border-2 border-gray-300 text-gray-700 px-8 py-4 font-semibold hover:border-primary hover:text-primary transition-colors rounded-lg">
                  <Phone size={18} />
                  (02) 9425 4600
                </a>
              </div>
            </div>

            <aside className="space-y-6">
              <div className="bg-secondary rounded-lg p-6 sticky top-[100px]">
                <h4 className="text-lg font-display font-bold mb-5">Suburb snapshot</h4>
                <dl className="space-y-4 text-sm">
                  <div className="flex justify-between items-start border-b border-border pb-3">
                    <dt className="text-muted-foreground">Suburb</dt>
                    <dd className="font-semibold text-right">{data.name}</dd>
                  </div>
                  <div className="flex justify-between items-start border-b border-border pb-3">
                    <dt className="text-muted-foreground">Postcode</dt>
                    <dd className="font-semibold">{data.postcode}</dd>
                  </div>
                  <div className="flex justify-between items-start border-b border-border pb-3">
                    <dt className="text-muted-foreground">Region</dt>
                    <dd className="font-semibold text-right">{data.region}</dd>
                  </div>
                  <div className="flex justify-between items-start border-b border-border pb-3">
                    <dt className="text-muted-foreground">Distance from CBD</dt>
                    <dd className="font-semibold">{data.distanceFromCBD}</dd>
                  </div>
                  <div className="flex justify-between items-start border-b border-border pb-3">
                    <dt className="text-muted-foreground">Population</dt>
                    <dd className="font-semibold">{data.population}</dd>
                  </div>
                  <div className="flex justify-between items-start border-b border-border pb-3">
                    <dt className="text-muted-foreground">Median price</dt>
                    <dd className="font-semibold text-right max-w-[160px]">{data.medianPrice}</dd>
                  </div>
                  <div className="flex justify-between items-start">
                    <dt className="text-muted-foreground">Local council</dt>
                    <dd className="font-semibold text-right max-w-[160px]">{data.council}</dd>
                  </div>
                </dl>

                <div className="mt-6 pt-6 border-t border-border space-y-4">
                  <h4 className="text-lg font-display font-bold">Why NUSS</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <Check size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">FIDI FAIMPLUS accredited — 0 non-conformities</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">Trusted since 1892 — 132 years</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">Local {data.region} expertise</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">Based in Lane Cove — {data.region === "Northern Suburbs" ? "your neighbours" : "servicing all Sydney"}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-border">
                  <h4 className="text-sm font-bold mb-3 uppercase tracking-wider text-muted-foreground">Contact us</h4>
                  <div className="space-y-3">
                    <a href="tel:+61294254600" className="flex items-center gap-2 text-sm font-semibold hover:text-primary transition-colors">
                      <Phone size={14} className="text-primary" />
                      (02) 9425 4600
                    </a>
                    <a href="mailto:hello@nuss.com.au" className="flex items-center gap-2 text-sm font-semibold hover:text-primary transition-colors">
                      <Mail size={14} className="text-primary" />
                      hello@nuss.com.au
                    </a>
                  </div>
                  <Link href="/quote" className="flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 text-sm font-semibold rounded-sm hover:bg-red-700 transition-colors mt-4 w-full">
                    Request a Quote
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {nearby.length > 0 && (
        <section className="py-14 bg-secondary border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-display font-bold">Other {data.region} suburbs we service</h2>
              <Link href="/local" className="text-sm text-primary font-semibold hover:underline flex items-center gap-1">
                View all suburbs <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {nearby.map((s) => (
                <Link key={s.slug} href={`/removalists/${s.slug}`} className="group text-center p-3 bg-white rounded border border-border hover:border-primary hover:shadow-md transition-all">
                  <div className="font-semibold text-sm group-hover:text-primary transition-colors">{s.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{s.postcode}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-14 bg-primary/[0.03] border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-3">Moving from {data.name}?</h2>
          <p className="text-gray-500 max-w-xl mx-auto mb-6">
            Get your free estimate from Sydney's most trusted family removalist. Four generations of expertise in {data.name} and across {data.region}.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`mailto:hello@nuss.com.au?subject=Quote%20Request%20-%20Moving%20from%20${encodedName}`} className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 font-semibold rounded hover:bg-red-700 transition-colors">
              <Mail size={18} />
              EMAIL FOR A QUOTE
            </a>
            <a href="tel:+61294254600" className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-8 py-4 font-semibold rounded hover:bg-primary hover:text-white transition-colors">
              <Phone size={18} />
              (02) 9425 4600
            </a>
          </div>
          <p className="text-sm text-gray-400 mt-4">hello@nuss.com.au · AFRA Certified · FIDI FAIMPLUS Accredited</p>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-display font-bold text-gray-900 mb-6">Removalists & moving services in {data.name}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            <div>
              <h4 className="text-lg font-display font-bold text-gray-900 mb-4">Our Services</h4>
              <ul className="space-y-3">
                {[
                  { label: "Local Sydney Removals — 660+ Suburbs", href: "/local" },
                  { label: "Interstate Removals — All Capitals", href: "/interstate" },
                  { label: "International Removals — 180+ Countries", href: "/international" },
                  { label: "Storage Solutions", href: "/storage" },
                  { label: "Packing Supplies", href: "/packing-supplies" },
                  { label: "Moving Insurance", href: "/insurance" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-gray-500 hover:text-primary transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-display font-bold text-gray-900 mb-4">About NUSS</h4>
              <ul className="space-y-3">
                {[
                  { label: "Why Choose NUSS", href: "/why-nuss" },
                  { label: "Our 132 Year History", href: "/history" },
                  { label: "Accreditations — FIDI, AFRA, IAM", href: "/accreditations" },
                  { label: "Customer Reviews", href: "/reviews" },
                  { label: "FAQs", href: "/faq" },
                  { label: "Sustainability", href: "/sustainability" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-gray-500 hover:text-primary transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-display font-bold text-gray-900 mb-4">Contact</h4>
              <div className="space-y-4 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Phone size={14} className="text-primary flex-shrink-0" />
                  <a href="tel:+61294254600" className="hover:text-primary transition-colors">(02) 9425 4600</a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={14} className="text-primary flex-shrink-0" />
                  <a href="mailto:hello@nuss.com.au" className="hover:text-primary transition-colors">hello@nuss.com.au</a>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin size={14} className="text-primary flex-shrink-0 mt-0.5" />
                  <span>708b Mowbray Road West,<br />Lane Cove NSW 2066</span>
                </div>
              </div>
              <div className="flex flex-col gap-3 mt-6">
                <Link href="/quote" className="inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 text-sm font-semibold rounded-lg hover:bg-red-700 transition-colors">
                  Get a Free Quote <ArrowRight size={14} />
                </Link>
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 border border-gray-200 text-gray-700 px-6 py-3 text-sm font-semibold rounded-lg hover:border-primary hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
