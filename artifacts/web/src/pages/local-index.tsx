import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { REGIONS, POSTCODES, ALL_SUBURBS } from "@/data/suburbs";

function toSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function LocalIndex() {
  const totalSuburbs = ALL_SUBURBS.length;

  return (
    <Layout>
      <section className="relative h-[50vh] min-h-[400px] w-full overflow-hidden -mt-[88px]">
        <div className="absolute inset-0">
          <img src="/images/sydney-coastline-aerial.png" alt="Aerial view of Sydney's golden coastline" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/25 to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-end pb-16 md:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="w-20 h-[2px] bg-primary mb-6" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-4">
                Local Sydney Removals
              </h1>
              <p className="text-xl text-white/80 max-w-2xl">Professional removalist services across {totalSuburbs}+ Sydney suburbs. Find your suburb below.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
              NUSS has been providing trusted local removals across Sydney since 1892. Whether you're moving within your suburb or across the city, our experienced team delivers a professional, stress-free experience. Select your suburb below for a detailed profile and information about our services in your area.
            </p>
          </div>

          {Object.entries(REGIONS).map(([region, suburbs]) => (
            <motion.div
              key={region}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-14"
            >
              <div className="flex items-center gap-3 mb-5 border-b border-border pb-4">
                <MapPin size={20} className="text-primary" />
                <h2 className="text-2xl font-display font-bold">{region}</h2>
                <span className="text-sm text-muted-foreground bg-secondary px-2 py-0.5 rounded">{suburbs.length} suburbs</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2">
                {suburbs.map((suburb) => (
                  <Link
                    key={suburb}
                    href={`/removalists/${toSlug(suburb)}`}
                    className="group flex items-baseline gap-1.5 text-sm text-muted-foreground hover:text-primary px-3 py-2 rounded hover:bg-primary/5 transition-all"
                  >
                    <span className="group-hover:underline">{suburb}</span>
                    <span className="text-xs text-muted-foreground/50">{POSTCODES[suburb] || ""}</span>
                  </Link>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Ready to move?</h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">Get a free, no-obligation quote for your local Sydney move.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="inline-flex items-center justify-center gap-3 bg-white text-foreground px-8 py-4 font-semibold hover:bg-gray-100 transition-colors rounded-sm group">
              Get a Quote <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="tel:+61294254600" className="inline-flex items-center justify-center gap-3 border border-white/30 text-white px-8 py-4 font-semibold hover:bg-white/10 transition-colors rounded-sm">
              <Phone size={18} />
              (02) 9425 4600
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
