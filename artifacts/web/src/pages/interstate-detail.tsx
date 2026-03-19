import { useParams } from "wouter";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Check, Truck, Clock, Shield } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { getDestinationBySlug, INTERSTATE_DESTINATIONS, getStateImage } from "@/data/interstate";

export default function InterstateDetail() {
  const { destination } = useParams<{ destination: string }>();
  const dest = getDestinationBySlug(destination || "");

  if (!dest) {
    return (
      <Layout>
        <div className="pt-32 pb-20 text-center">
          <h1 className="text-4xl font-display font-bold">Destination not found</h1>
          <Link href="/interstate" className="text-primary mt-4 inline-block">Browse all destinations</Link>
        </div>
      </Layout>
    );
  }

  const otherDests = INTERSTATE_DESTINATIONS.filter(d => d.slug !== dest.slug).slice(0, 6);

  return (
    <Layout>
      <section className="relative h-[50vh] min-h-[400px] w-full overflow-hidden -mt-[88px]">
        <div className="absolute inset-0">
          <img src={getStateImage(dest.state)} alt={`${dest.state} landscape`} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-end pb-16 md:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-2 text-white/70 text-sm mb-4">
                <Link href="/interstate" className="hover:text-white transition-colors">Interstate Removals</Link>
                <span>/</span>
                <span>{dest.state}</span>
              </div>
              <div className="w-20 h-[2px] bg-primary mb-6" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-4">
                Sydney to {dest.name} Removals
              </h1>
              <div className="flex items-center gap-6 text-white/70">
                <span>{dest.distance}</span>
                <span>|</span>
                <span>{dest.transitTime}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <p className="text-lg text-muted-foreground leading-relaxed mb-10">{dest.description}</p>

              <h3 className="text-2xl font-display font-bold mb-6">Service highlights</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {dest.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-3">
                    <Check size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{h}</span>
                  </div>
                ))}
              </div>

              <Link href="/quote" className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 font-semibold hover:bg-red-700 transition-colors rounded-sm group">
                Get a quote for {dest.name} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="space-y-6">
              <div className="bg-secondary p-8 rounded-sm space-y-6">
                <div className="flex items-start gap-4">
                  <Truck size={20} className="text-primary mt-1" />
                  <div>
                    <div className="font-semibold">Distance</div>
                    <div className="text-muted-foreground text-sm">{dest.distance} from Sydney</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock size={20} className="text-primary mt-1" />
                  <div>
                    <div className="font-semibold">Transit Time</div>
                    <div className="text-muted-foreground text-sm">{dest.transitTime}</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Shield size={20} className="text-primary mt-1" />
                  <div>
                    <div className="font-semibold">Fully Insured</div>
                    <div className="text-muted-foreground text-sm">Comprehensive transit insurance available</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-display font-bold mb-8">Other Interstate Destinations</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {otherDests.map((d) => (
              <Link key={d.slug} href={`/interstate/${d.slug}`} className="group text-center p-4 border border-border rounded-sm hover:border-primary hover:shadow transition-all">
                <div className="font-semibold group-hover:text-primary">{d.name}</div>
                <div className="text-xs text-muted-foreground mt-1">{d.state}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
