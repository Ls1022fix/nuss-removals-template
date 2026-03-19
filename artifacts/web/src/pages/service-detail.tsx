import { useParams, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { getServiceBySlug, ALL_SERVICES } from "@/data/services";

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [location] = useLocation();
  const resolvedSlug = slug || location.replace(/^\//, "").split("/").pop() || "";
  const service = getServiceBySlug(resolvedSlug);

  if (!service) {
    return (
      <Layout>
        <div className="pt-32 pb-20 text-center">
          <h1 className="text-4xl font-display font-bold">Service not found</h1>
          <Link href="/" className="text-primary mt-4 inline-block">Return home</Link>
        </div>
      </Layout>
    );
  }

  const otherServices = ALL_SERVICES.filter(s => s.slug !== service.slug).slice(0, 3);

  return (
    <Layout>
      <section className="relative h-[50vh] min-h-[400px] w-full overflow-hidden -mt-[88px]">
        <div className="absolute inset-0">
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
        </div>
        <div className="relative z-10 h-full flex items-end pb-16 md:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="w-20 h-[2px] bg-primary mb-6" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-4">
                {service.title}
              </h1>
              <p className="text-xl text-white/80 max-w-2xl">{service.tagline}</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <p className="text-lg text-muted-foreground leading-relaxed mb-10">
                {service.description}
              </p>
              <Link href="/quote" className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 font-semibold hover:bg-red-700 transition-colors rounded-sm group">
                Get a free quote <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold mb-6">What's included</h3>
              <ul className="space-y-4">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-16 h-[1px] bg-primary mb-6" />
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-12">Other Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {otherServices.map((s) => (
              <Link key={s.slug} href={`/${s.slug}`} className="group block">
                <div className="relative overflow-hidden aspect-[3/2] mb-4 rounded-sm">
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <h4 className="text-xl font-display font-bold group-hover:text-primary transition-colors">{s.title}</h4>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
