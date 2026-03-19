import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/shared/PageHero";
import { motion } from "framer-motion";
import { Shield, Award, Globe, Clock, Star } from "lucide-react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const TIMELINE = [
  { year: "1892", title: "Founded in Lane Cove", description: "August Nuss establishes the business with horse-drawn furniture vans, serving local Sydney families on the North Shore." },
  { year: "1920s–40s", title: "Second Generation", description: "Transition from traditional carriages to a motorised fleet, dramatically increasing capacity across Greater Sydney through both World Wars." },
  { year: "1960s–80s", title: "Third Generation", description: "International expansion and AFRA founding membership established. NUSS helps set professional standards for the Australian removals industry." },
  { year: "1990s–2000s", title: "Going Global", description: "International moving division established. FIDI accreditation achieved, placing NUSS among the global elite. Digital systems introduced." },
  { year: "Today", title: "Fourth Generation", description: "FAIM Plus certification achieved. Digital customer portal launched. 100,000th satisfied client milestone reached. Serving 660+ suburbs and 180+ countries." },
];

const ACCREDITATIONS = [
  { icon: Shield, title: "FIDI FAIMPLUS", desc: "The global benchmark for international moving quality. Zero Non-Conformities. Independently audited to verify adherence to the most stringent international standards." },
  { icon: Award, title: "AFRA", desc: "Australian Furniture Removers Association — Founding Member Since 1892. The preeminent regulatory body establishing benchmarks for professional moving in Australia." },
  { icon: Globe, title: "IAM", desc: "International Association of Movers — facilitating access to an elite global network of verified partners, ensuring reliable service worldwide." },
  { icon: Clock, title: "OMNI", desc: "Overseas Moving Network International — delivering seamless, integrated international relocation solutions through a vetted alliance of high-performance global agents." },
  { icon: Shield, title: "EURA", desc: "European Relocation Association — ensuring compliant, expert-led delivery for corporate clientele with the highest standards throughout the European region." },
  { icon: Award, title: "AIMA", desc: "Australian Institute of Moving Agents — advancing professional best practices and meeting rigorous requirements for corporate and personnel relocation management." },
];

export default function About() {
  return (
    <Layout>
      <PageHero
        title="Sydney's Most Trusted Removalists Since 1892"
        subtitle="Four generations of the Nuss family have been moving families, businesses and treasured belongings with care — locally, interstate and worldwide."
        image="/images/premium-home-interior.png"
        imageAlt="Luxury Sydney home with harbour views"
        badge="About NUSS"
      />

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square overflow-hidden rounded-sm shadow-xl"
            >
              <img 
                src="/images/removalist-team-portrait.png" 
                alt="Professional removalist team standing proudly by their truck" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-display font-bold">Our Story</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Lane Cove, Sydney — 1892. A young entrepreneur with a horse-drawn van and an unwavering commitment to treating every client's belongings as if they were his own. That is where the NUSS story begins.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                In the more than 130 years since that first move, what began as a one-man operation serving a small Sydney suburb has grown into one of Australia's most respected and comprehensive moving companies. But the values remain the same: honesty, care, professionalism, and a genuine commitment to the people we serve.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Four generations of family ownership have shaped NUSS into a company with a distinctly human character. We are not a faceless corporation — we are a family business whose reputation is our most precious asset, built over more than a century and guarded with corresponding care.
              </p>
              
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-border">
                <div>
                  <div className="text-4xl font-display font-bold text-primary mb-2">132</div>
                  <div className="font-medium text-foreground">Years in Business</div>
                </div>
                <div>
                  <div className="text-4xl font-display font-bold text-primary mb-2">100K+</div>
                  <div className="font-medium text-foreground">Moves Completed</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-16 h-1 bg-primary mb-8" />
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">A Legacy Built Over 132 Years</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mb-16">The story of NUSS is, in many ways, the story of Sydney itself — a city that has grown from a colonial settlement to one of the world's great metropolitan centres.</p>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-primary/20 hidden md:block" />
            <div className="space-y-12">
              {TIMELINE.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-8 items-start"
                >
                  <div className="hidden md:flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-primary flex-shrink-0 relative z-10" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-1">{item.year}</div>
                    <h3 className="text-xl font-display font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-16 h-1 bg-primary mb-8" />
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Our People</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mb-12">Our people are our greatest strength. The NUSS team includes some of the most experienced removalists in Australia — professionals who have dedicated their careers to the craft of moving.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-8">
              <div className="text-4xl font-display font-bold text-primary mb-3">98%</div>
              <div className="font-semibold text-gray-900 mb-2">On-Time Delivery Rate</div>
              <p className="text-sm text-muted-foreground">Across all local, interstate, and international moves — a reflection of meticulous planning and operational discipline.</p>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-8">
              <div className="text-4xl font-display font-bold text-primary mb-3">99%</div>
              <div className="font-semibold text-gray-900 mb-2">Damage-Free Delivery</div>
              <p className="text-sm text-muted-foreground">Professional packing, purpose-built vehicles, and experienced crews deliver decades of refined processes.</p>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-8">
              <div className="text-4xl font-display font-bold text-primary mb-3">100%</div>
              <div className="font-semibold text-gray-900 mb-2">International Compliance</div>
              <p className="text-sm text-muted-foreground">Every international shipment achieves full customs and regulatory compliance — a testament to our FIDI-certified processes.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-16 h-1 bg-primary mb-8" />
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Recognised by Australia's Leading Industry Bodies</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mb-12">Our formal recognition with premier national and international authorities underscores our commitment to professional moving standards.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ACCREDITATIONS.map((item) => (
              <div key={item.title} className="bg-background p-8 rounded-xl border border-border">
                <item.icon size={28} className="text-primary mb-4" />
                <h3 className="text-lg font-display font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-16 h-[3px] bg-primary mb-6" />
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">What Our Clients Say</h2>
              <div className="flex items-center gap-2 mb-8">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(s => <Star key={s} size={20} className="text-yellow-400 fill-yellow-400" />)}
                </div>
                <span className="font-bold text-lg">4.9</span>
                <span className="text-muted-foreground">Google Rating &middot; 1,000+ Reviews</span>
              </div>
              <blockquote className="border-l-4 border-primary pl-6 mb-8">
                <p className="text-lg text-gray-600 italic leading-relaxed mb-4">
                  "Their level of professionalism, courteous nature and speed with which they approached a pretty tough job, is second to none. We could not let the moment pass by without thanking your team — they were truly incredible!"
                </p>
                <footer className="text-sm">
                  <span className="font-semibold text-gray-900">David Burke</span>
                  <span className="text-gray-400"> — Sydney to Melbourne Interstate Move</span>
                </footer>
              </blockquote>
            </div>
            <div className="text-center">
              <Link href="/quote" className="inline-flex items-center gap-3 bg-primary text-white px-10 py-5 text-lg font-semibold hover:bg-red-700 transition-colors rounded-lg group">
                Get a Free Quote <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <p className="text-sm text-muted-foreground mt-4">No obligation. We respond within 2 business hours.</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
