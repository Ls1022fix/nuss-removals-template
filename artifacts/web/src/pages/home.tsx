import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Shield, Globe, Award, Clock, CheckCircle, Phone, Star, Users, ClipboardList, Truck, Package } from "lucide-react";
import { Layout } from "@/components/layout/Layout";

const SERVICES = [
  {
    title: "Sydney Local Removals",
    description: "Premier moving services across 660+ Sydney suburbs. Flexible scheduling, professional packing, and transparent fixed-price quotes.",
    image: "/images/mover-trolley-action.png",
    href: "/local"
  },
  {
    title: "Interstate Relocations",
    description: "Reliable interstate moving across Australia with door-to-door logistics, dedicated containers and real-time tracking.",
    image: "/images/removals-truck-highway.png",
    href: "/interstate"
  },
  {
    title: "International Moving",
    description: "FIDI-accredited experts in international removals. We manage customs clearance, freight and delivery across 180+ countries.",
    image: "/images/airport-departure-sunset.png",
    href: "/international"
  },
  {
    title: "Corporate Relocations",
    description: "Customised mobility programs for corporate HR and global operations. Dedicated account management and consolidated billing.",
    image: "/images/removalist-team-portrait.png",
    href: "/corporate-relocations"
  },
  {
    title: "Secure Storage",
    description: "Climate-controlled, high-security warehouse facilities in Lane Cove. Flexible short-term and long-term containerised storage.",
    image: "/images/storage-facility.png",
    href: "/storage"
  },
  {
    title: "Fine Art & Antiques",
    description: "Museum-grade care with custom crating, climate-controlled transport and specialist handling for your most precious pieces.",
    image: "/images/fine-art-handling.png",
    href: "/fine-art"
  }
];

const WHATS_INCLUDED = [
  { icon: Users, title: "Trained Crew & Truck", description: "Uniformed, experienced personnel with purpose-built vehicles ensuring the highest standards of safety." },
  { icon: Shield, title: "Furniture Protection", description: "Professional-grade wrapping, high-density padding, and stabilization to keep your valuables pristine." },
  { icon: ClipboardList, title: "Dedicated Coordinator", description: "A single, qualified point of contact oversees your move from start to finish." },
  { icon: Truck, title: "Loading & Unloading", description: "Meticulous loading and precise placement, ensuring every item is handled with professional care." },
  { icon: Package, title: "Digital Inventory", description: "Comprehensive digital inventory and documentation for security and insurance accountability." },
  { icon: Award, title: "AFRA & FIDI Certified", description: "Every relocation performed in adherence to rigorous international accreditation standards." },
];

const PROCESS_STEPS = [
  { step: "01", title: "Tell Us About Your Move", description: "Contact us via phone, online enquiry, or visit our Lane Cove headquarters. We conduct a comprehensive assessment of your move requirements." },
  { step: "02", title: "Receive Your Fixed-Price Quote", description: "We provide a transparent, fixed-price quotation. No variable hourly estimates — absolute cost certainty with all labour and equipment included." },
  { step: "03", title: "We Plan Every Detail", description: "Your dedicated Move Coordinator orchestrates all logistics including permits, building access, and parking. Every aspect meticulously scheduled." },
  { step: "04", title: "Move Day — Stress Free", description: "Our professional, uniformed team arrives punctually and fully equipped. Every asset is protected using premium materials from pickup to placement." },
];

const EXPERTISE = [
  {
    title: "Packing Services",
    description: "Professional packing using sustainable, plastic-free materials and museum-grade protection for your most cherished items.",
    image: "/images/careful-wrapping-closeup.png"
  },
  {
    title: "Office Removalists",
    description: "Specialist commercial moving with weekend and after-hours scheduling to minimise operational downtime for your business.",
    image: "/images/removalist-team-portrait.png"
  },
  {
    title: "Moving Insurance",
    description: "Comprehensive transit insurance options covering all-inclusive protection for packing, transit, and final delivery.",
    image: "/images/woman-unpacking-kitchen.png"
  },
  {
    title: "Packing Supplies",
    description: "Premium twin-cushioned boxes, acid-free tissue, and eco-friendly materials. Available for purchase with box return recycling.",
    image: "/images/mover-trolley-action.png"
  }
];

const ACCREDITATIONS = [
  {
    icon: Shield,
    title: "FIDI FAIMPLUS",
    description: "Internationally accredited with zero non-conformities — the highest standard in global removals."
  },
  {
    icon: Award,
    title: "AFRA Founding Member",
    description: "A founding member of the Australian Furniture Removers Association, setting industry benchmarks since inception."
  },
  {
    icon: Globe,
    title: "IAM Member",
    description: "Part of the International Association of Movers, connecting you to a trusted global network of relocation professionals."
  }
];

const MOVE_TYPES = [
  { value: "local", label: "Local (Sydney)" },
  { value: "interstate", label: "Interstate" },
  { value: "international", label: "International" },
  { value: "office", label: "Office / Commercial" },
  { value: "storage", label: "Storage Only" },
];

function InlineQuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "", phone: "", email: "", moveType: "", from: "", to: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={32} className="text-green-500" />
        </div>
        <h3 className="text-2xl font-display font-bold text-foreground mb-2">Quote request received!</h3>
        <p className="text-gray-500">We'll call you back within 2 business hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Name *</label>
        <input
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
          placeholder="Full name"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone *</label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
            placeholder="04XX XXX XXX"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
            placeholder="you@email.com"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Move Type</label>
        <select
          value={formData.moveType}
          onChange={(e) => setFormData(prev => ({ ...prev, moveType: e.target.value }))}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-white"
        >
          <option value="">Select move type</option>
          {MOVE_TYPES.map(t => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Moving From</label>
          <input
            type="text"
            value={formData.from}
            onChange={(e) => setFormData(prev => ({ ...prev, from: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
            placeholder="Suburb or city"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Moving To</label>
          <input
            type="text"
            value={formData.to}
            onChange={(e) => setFormData(prev => ({ ...prev, to: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
            placeholder="Suburb or city"
          />
        </div>
      </div>
      <button
        type="submit"
        className="w-full bg-primary text-white font-semibold px-6 py-4 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
      >
        Request Free Quote
        <ArrowRight size={18} />
      </button>
      <p className="text-xs text-gray-400 text-center">Your information is secure and will never be shared.</p>
    </form>
  );
}

export default function Home() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      <AnimatePresence>
        {!entered && (
          <motion.div
            key="landing"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -60 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-gray-100"
          >
            <div className="absolute inset-0">
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover opacity-60"
              >
                <source src="/images/hero-video.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="relative z-10 h-full flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="max-w-2xl bg-white p-8 md:p-16 rounded-lg shadow-2xl"
                >
                  <div className="w-20 h-[3px] bg-primary mb-8" />
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gray-900 leading-[1.1] tracking-tight mb-6">
                    Your move, perfected.
                  </h1>
                  <p className="text-lg text-gray-500 mb-10 leading-relaxed">
                    Sydney's most loved removalists since 1892. Moving families, businesses and treasured belongings with care — locally, interstate and worldwide.
                  </p>
                  <button
                    onClick={() => setEntered(true)}
                    className="inline-flex items-center gap-3 bg-primary text-white px-10 py-5 text-lg font-medium hover:bg-red-700 transition-colors duration-300 rounded-lg cursor-pointer"
                  >
                    Hello Mover
                    <ArrowRight size={20} />
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Layout aria-hidden={!entered ? true : undefined}>
        <section className="relative h-[75vh] min-h-[500px] w-full overflow-hidden -mt-[88px]">
          <div className="absolute inset-0 z-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
            >
              <source src="/images/hero-video.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
          </div>
          <div className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="w-20 h-[3px] bg-primary mb-6" />
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white leading-[1.1] tracking-tight max-w-2xl mb-10">
                  Sydney's most trusted removalists since 1892.
                </h2>
              </motion.div>

              <motion.form
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-end gap-4 sm:gap-0 max-w-3xl"
                onSubmit={(e) => { e.preventDefault(); }}
                aria-label="Get a moving quote"
              >
                <div className="flex flex-col sm:flex-row flex-1 gap-4 sm:gap-0">
                  <div className="flex-1">
                    <label htmlFor="quote-from" className="block text-white/80 text-sm font-medium mb-2 tracking-wide">Moving from</label>
                    <input
                      id="quote-from"
                      type="text"
                      placeholder="City or postcode"
                      className="w-full bg-white text-gray-900 placeholder-gray-400 px-4 py-3.5 sm:rounded-l-lg sm:rounded-r-none rounded-lg focus:outline-none focus:ring-2 focus:ring-primary border-0 transition-all"
                    />
                  </div>
                  <div className="flex-1">
                    <label htmlFor="quote-to" className="block text-white/80 text-sm font-medium mb-2 tracking-wide">Moving to</label>
                    <input
                      id="quote-to"
                      type="text"
                      placeholder="City or postcode"
                      className="w-full bg-white text-gray-900 placeholder-gray-400 px-4 py-3.5 sm:rounded-none rounded-lg focus:outline-none focus:ring-2 focus:ring-primary border-0 transition-all"
                    />
                  </div>
                </div>
                <button type="submit" className="bg-primary hover:bg-red-700 text-white font-semibold px-8 py-3.5 sm:rounded-r-lg sm:rounded-l-none rounded-lg flex items-center justify-center gap-2 transition-colors whitespace-nowrap self-end sm:self-auto">
                  Get a Quote <ArrowRight size={18} />
                </button>
              </motion.form>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <div className="w-16 h-[3px] bg-primary mb-6" />
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">Our Services</h2>
                  <p className="text-lg text-gray-500 max-w-2xl">Comprehensive relocation solutions for residential, corporate, and international moves.</p>
                </div>
                <Link href="/services" className="hidden md:flex items-center gap-2 font-semibold text-primary hover:text-red-700 transition-colors group">
                  View all services <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES.map((service, i) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <Link href={service.href} className="group block overflow-hidden rounded-lg">
                    <div className="relative overflow-hidden aspect-[3/2] rounded-lg">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="pt-5">
                      <h4 className="text-xl font-display font-bold text-gray-900 group-hover:text-primary transition-colors mb-2">
                        {service.title}
                      </h4>
                      <p className="text-gray-500 leading-relaxed text-[15px]">
                        {service.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="mt-12 md:hidden">
              <Link href="/services" className="flex items-center gap-2 font-semibold text-primary hover:text-red-700 transition-colors">
                View all services <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <div className="w-16 h-[3px] bg-primary mb-6" />
              <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">How Our Moving Process Works</h2>
              <p className="text-lg text-gray-500 max-w-3xl">Our systematic four-phase methodology ensures every relocation is planned, managed, and executed with precision.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROCESS_STEPS.map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="relative"
                >
                  <div className="text-6xl font-display font-bold text-primary/10 mb-4">{item.step}</div>
                  <h3 className="text-xl font-display font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed text-[15px]">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <div className="w-16 h-[3px] bg-primary mb-6" />
              <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">What's Included in Every Move</h2>
              <p className="text-lg text-gray-500 max-w-3xl">Every relocation — regardless of scale or distance — is executed with an uncompromising commitment to excellence.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {WHATS_INCLUDED.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex gap-5"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-500 leading-relaxed text-[15px]">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <div className="flex items-center justify-center gap-1 mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} size={24} className="text-yellow-400 fill-yellow-400" />)}
              </div>
              <div className="text-5xl font-display font-bold text-gray-900 mb-2">4.9</div>
              <p className="text-gray-500">Google Rating &middot; 1,000+ Verified Reviews</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white border border-gray-100 rounded-xl p-8"
              >
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(s => <Star key={s} size={16} className="text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 italic">
                  "Had a very positive experience dealing with NUSS Removals. The quotation process was very smooth and the recommendation for packing material required was pretty spot on. The crews were very professional, moving our stuff quickly and efficiently."
                </p>
                <div className="text-sm font-semibold text-gray-900">Gavin Marchio</div>
                <div className="text-sm text-gray-400">Mosman to North Sydney</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white border border-gray-100 rounded-xl p-8"
              >
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(s => <Star key={s} size={16} className="text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 italic">
                  "Their level of professionalism, courteous nature and speed with which they approached a pretty tough job, is second to none. We could not let the moment pass by without thanking your team — they were truly incredible!"
                </p>
                <div className="text-sm font-semibold text-gray-900">David Burke</div>
                <div className="text-sm text-gray-400">Sydney to Melbourne Interstate Move</div>
              </motion.div>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-8 max-w-3xl mx-auto text-center">
              <div>
                <div className="text-4xl font-display font-bold text-primary mb-1">98%</div>
                <div className="text-sm text-gray-400">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-primary mb-1">95%</div>
                <div className="text-sm text-gray-400">On-Time Delivery</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-primary mb-1">92%</div>
                <div className="text-sm text-gray-400">Repeat & Referral</div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-primary/[0.03]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Free Quote</div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
                  Get a personalised quote in minutes
                </h2>
                <p className="text-gray-500 text-lg leading-relaxed mb-8">
                  Tell us a little about your move and we'll call you back within 2 business hours with a tailored quote. No obligation.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-primary flex-shrink-0" />
                    <span className="text-gray-600">No obligation — free quote, no strings attached</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={20} className="text-primary flex-shrink-0" />
                    <span className="text-gray-600">We respond within 2 business hours</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield size={20} className="text-primary flex-shrink-0" />
                    <span className="text-gray-600">Trusted since 1892 — fourth generation family business</span>
                  </div>
                </div>
                <div className="mt-8 flex items-center gap-3">
                  <span className="text-gray-500 text-sm">Or call us now:</span>
                  <a href="tel:+61294254600" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
                    <Phone size={16} />
                    (02) 9425 4600
                  </a>
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
              >
                <InlineQuoteForm />
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <div className="w-16 h-[3px] bg-primary mb-6" />
              <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">Why NUSS</h2>
              <p className="text-lg text-gray-500 max-w-2xl">Accredited. Experienced. Trusted by individuals and corporations across Australia and worldwide.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {ACCREDITATIONS.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="bg-white border border-gray-100 p-10 md:p-12 hover:border-primary/20 transition-all duration-300 cursor-pointer group rounded-xl shadow-sm hover:shadow-lg"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <item.icon size={28} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-gray-900 group-hover:text-primary transition-colors mb-4">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <div className="w-16 h-[3px] bg-primary mb-6" />
              <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900">More Expertise</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {EXPERTISE.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative overflow-hidden aspect-[2/1]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-display font-bold text-gray-900 group-hover:text-primary transition-colors mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="w-20 h-[3px] bg-primary mb-8" />
                <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 leading-tight mb-8">
                  Four Generations. One Family. 132 Years.
                </h2>
                <p className="text-gray-500 text-lg leading-relaxed mb-6">
                  Established by August Nuss in 1892, our family-owned legacy has evolved from humble beginnings using horse-drawn transport on the North Shore into a premier, FIDI FAIMPLUS accredited international relocation company.
                </p>
                <p className="text-gray-500 text-lg leading-relaxed mb-10">
                  Each generation has expanded our fleet and technical infrastructure while maintaining our reputation as Sydney's most trusted removalists. We've served over 100,000 families and businesses — the price quoted is the price guaranteed.
                </p>
                <Link href="/why-nuss" className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 font-medium hover:bg-red-700 transition-all duration-300 rounded-lg group">
                  Discover our story
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid grid-cols-2 gap-5"
              >
                <div className="bg-white border border-gray-100 p-8 rounded-xl text-center shadow-sm">
                  <div className="text-5xl font-display font-bold text-primary mb-2">132</div>
                  <div className="text-gray-400 text-sm uppercase tracking-wider">Years in Business</div>
                </div>
                <div className="bg-white border border-gray-100 p-8 rounded-xl text-center shadow-sm">
                  <div className="text-5xl font-display font-bold text-primary mb-2">100K+</div>
                  <div className="text-gray-400 text-sm uppercase tracking-wider">Moves Completed</div>
                </div>
                <div className="bg-white border border-gray-100 p-8 rounded-xl text-center shadow-sm">
                  <div className="text-5xl font-display font-bold text-primary mb-2">660+</div>
                  <div className="text-gray-400 text-sm uppercase tracking-wider">Sydney Suburbs</div>
                </div>
                <div className="bg-white border border-gray-100 p-8 rounded-xl text-center shadow-sm">
                  <div className="text-5xl font-display font-bold text-primary mb-2">180+</div>
                  <div className="text-gray-400 text-sm uppercase tracking-wider">Countries Served</div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}
