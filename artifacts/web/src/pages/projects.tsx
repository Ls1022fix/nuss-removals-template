import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PROJECTS = [
  { id: 1, title: "Sydney Harbour Move", location: "Sydney, Australia", img: "/images/premium-home-interior.png" },
  { id: 2, title: "International Relocation", location: "Worldwide", img: "/images/airport-departure-sunset.png" },
  { id: 3, title: "Corporate Office Move", location: "Sydney CBD", img: "/images/sydney-laneway-lifestyle.png" },
  { id: 4, title: "Interstate Removals", location: "Melbourne, Australia", img: "/images/removals-truck-highway.png" },
  { id: 5, title: "Storage Solutions", location: "Lane Cove, Sydney", img: "/images/storage-facility.png" },
  { id: 6, title: "Premium Packing", location: "Sydney, Australia", img: "/images/careful-wrapping-closeup.png" },
];

export default function Projects() {
  return (
    <Layout>
      <section className="pt-40 pb-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">Projects</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Explore our portfolio of iconic, transformative work shaping the built environment worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, i) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer flex flex-col hover-lift"
              >
                <div className="relative overflow-hidden aspect-[4/3] mb-6 rounded-sm">
                  <img 
                    src={project.img} 
                    alt={project.title}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
                </div>
                <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                  {project.location}
                </p>
                <h3 className="text-2xl font-display font-bold group-hover:text-primary transition-colors flex items-center justify-between">
                  {project.title}
                  <ArrowRight className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" size={20} />
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
