import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Globe } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { INTERNATIONAL_REGIONS } from "@/data/international";

export default function InternationalIndex() {
  return (
    <Layout>
      <section className="relative h-[50vh] min-h-[400px] w-full overflow-hidden -mt-[88px]">
        <div className="absolute inset-0">
          <img src="/images/airport-departure-sunset.png" alt="Business traveller at airport watching plane depart at sunset" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-end pb-16 md:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="w-20 h-[2px] bg-primary mb-6" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-4">
                International Removals
              </h1>
              <p className="text-xl text-white/80 max-w-2xl">FIDI FAIMPLUS accredited overseas relocations to 180+ countries via sea and air freight.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
              As a FIDI FAIMPLUS accredited international mover with zero non-conformities, NUSS provides the highest standard of overseas relocation services. We manage every aspect of your international move — from export packing and customs clearance to secure shipping and destination delivery worldwide.
            </p>
          </div>

          {Object.entries(INTERNATIONAL_REGIONS).map(([region, countries]) => (
            <motion.div
              key={region}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <div className="flex items-center gap-3 mb-6">
                <Globe size={20} className="text-primary" />
                <h2 className="text-2xl font-display font-bold">{region}</h2>
                <span className="text-sm text-muted-foreground">({countries.length} destinations)</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                {countries.map((country) => (
                  <Link
                    key={country.slug}
                    href={`/international/${country.slug}`}
                    className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-primary hover:bg-primary/5 px-3 py-2 rounded transition-all border border-transparent hover:border-primary/20"
                  >
                    {country.name}
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Moving overseas?</h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">Get a free international moving quote from our FIDI accredited team.</p>
          <Link href="/quote" className="inline-flex items-center gap-3 bg-white text-foreground px-8 py-4 font-semibold hover:bg-gray-100 transition-colors rounded-sm group">
            Get a Quote <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
