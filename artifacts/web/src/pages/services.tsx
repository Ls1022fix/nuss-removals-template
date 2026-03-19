import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/shared/PageHero";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const SERVICES = [
  {
    title: "Sydney Local Removals",
    description: "Premier moving services across 660+ Sydney suburbs with fixed-price quoting and flexible scheduling.",
    href: "/local"
  },
  {
    title: "Interstate Relocations",
    description: "Door-to-door interstate moving to every Australian capital with dedicated containers and real-time tracking.",
    href: "/interstate"
  },
  {
    title: "International Moving",
    description: "FIDI FAIMPLUS accredited overseas relocations to 180+ countries. Customs clearance and documentation included.",
    href: "/international"
  },
  {
    title: "Corporate Relocations",
    description: "Customised mobility programs for corporate HR and global operations with dedicated account management.",
    href: "/corporate-relocations"
  },
  {
    title: "Secure Storage",
    description: "Climate-controlled, high-security containerised and warehouse storage at our Lane Cove facility.",
    href: "/storage"
  },
  {
    title: "Fine Art & Antiques",
    description: "Museum-grade care with custom crating, climate-controlled transport and specialist handling.",
    href: "/fine-art"
  },
  {
    title: "Packing Services",
    description: "Export-grade professional packing using sustainable, plastic-free materials and FIDI FAIMPLUS standards.",
    href: "/packing-services"
  },
  {
    title: "Office Removalists",
    description: "Specialist commercial moving with weekend and after-hours scheduling to minimise business downtime.",
    href: "/office-removalists"
  },
  {
    title: "Moving Insurance",
    description: "Comprehensive transit insurance covering packing, transit, and final delivery for complete peace of mind.",
    href: "/insurance"
  },
  {
    title: "Car & Vehicle Transport",
    description: "Enclosed and open vehicle transport across Australia. Fully insured door-to-door car relocation service.",
    href: "/services"
  },
  {
    title: "Pet Relocation",
    description: "AQIS-compliant domestic and international pet relocation. Quarantine coordination and veterinary documentation.",
    href: "/services"
  },
  {
    title: "End-of-Lease Cleaning",
    description: "Bond-back guaranteed professional cleaning. Coordinated with your move for a seamless handover.",
    href: "/services"
  },
  {
    title: "Packing Supplies",
    description: "Premium twin-cushioned boxes, acid-free tissue, and eco-friendly materials with box return recycling.",
    href: "/packing-supplies"
  }
];

export default function Services() {
  return (
    <Layout>
      <PageHero
        title="Our Services"
        subtitle="Comprehensive relocation solutions for residential, corporate, and international moves — trusted since 1892."
        image="/images/movers-loading-truck.png"
        imageAlt="Professional movers loading wrapped furniture into truck"
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 6) * 0.05 }}
              >
                <Link
                  href={service.href}
                  className="group flex items-center justify-between py-6 border-b border-gray-100 hover:border-primary transition-colors"
                >
                  <div>
                    <span className="text-xl font-display font-bold text-gray-900 group-hover:text-primary transition-colors block">
                      {service.title}
                    </span>
                    <span className="text-sm text-gray-500 mt-1 block">{service.description}</span>
                  </div>
                  <ArrowRight className="text-gray-300 group-hover:text-primary transform group-hover:translate-x-2 transition-all flex-shrink-0 ml-4" size={20} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
