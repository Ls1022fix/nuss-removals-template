import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { getCapitalCities, getRegionalCities, getStateImage } from "@/data/interstate";

export default function InterstateIndex() {
  const capitals = getCapitalCities();
  const regionals = getRegionalCities();

  return (
    <Layout>
      <section className="relative h-[50vh] min-h-[400px] w-full overflow-hidden -mt-[88px]">
        <div className="absolute inset-0">
          <img src="/images/removals-truck-highway.png" alt="Removals truck driving on Australian highway at golden hour" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-end pb-16 md:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="w-20 h-[2px] bg-primary mb-6" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-4">
                Interstate Removals
              </h1>
              <p className="text-xl text-white/80 max-w-2xl">Seamless relocations to every Australian capital and major regional centre.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
              NUSS provides premium interstate removals from Sydney to all Australian capitals and major regional cities. Our containerised transport system ensures your belongings are fully protected throughout the journey, with regular scheduled departures and door-to-door service.
            </p>
          </div>

          <div className="mb-20">
            <div className="w-16 h-[1px] bg-primary mb-6" />
            <h2 className="text-3xl font-display font-bold mb-10">Capital Cities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {capitals.map((dest, i) => (
                <motion.div
                  key={dest.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <Link href={`/interstate/${dest.slug}`} className="group block border border-border rounded-sm overflow-hidden hover:border-primary hover:shadow-lg transition-all">
                    <div className="h-48 overflow-hidden">
                      <img src={getStateImage(dest.state)} alt={`${dest.state} landscape`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-8">
                      <div className="text-sm text-primary font-semibold uppercase tracking-wider mb-2">{dest.state}</div>
                      <h3 className="text-2xl font-display font-bold group-hover:text-primary transition-colors mb-3">{dest.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <span>{dest.distance}</span>
                        <span>|</span>
                        <span>{dest.transitTime}</span>
                      </div>
                      <span className="text-primary text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                        Learn more <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <div className="w-16 h-[1px] bg-primary mb-6" />
            <h2 className="text-3xl font-display font-bold mb-10">Regional Cities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regionals.map((dest, i) => (
                <motion.div
                  key={dest.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.03 }}
                >
                  <Link href={`/interstate/${dest.slug}`} className="group block border border-border rounded-sm overflow-hidden hover:border-primary hover:shadow-lg transition-all">
                    <div className="h-36 overflow-hidden">
                      <img src={getStateImage(dest.state)} alt={`${dest.state} landscape`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-6">
                      <div className="text-xs text-primary font-semibold uppercase tracking-wider mb-1">{dest.state}</div>
                      <h3 className="text-xl font-display font-bold group-hover:text-primary transition-colors mb-2">{dest.name}</h3>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span>{dest.distance}</span>
                        <span>|</span>
                        <span>{dest.transitTime}</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
