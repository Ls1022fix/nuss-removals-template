import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/shared/PageHero";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Shield, Award, Globe, CheckCircle, Star, Users, Truck, Lock } from "lucide-react";

const PERFORMANCE_METRICS = [
  { value: "98%", label: "On-Time Delivery Rate", description: "Across all local, interstate, and international moves — a reflection of meticulous planning and operational discipline." },
  { value: "99%", label: "Damage-Free Delivery Rate", description: "Professional packing techniques, purpose-built vehicles, and experienced crews deliver decades of refined protection." },
  { value: "97%", label: "Client Satisfaction Rate", description: "Independent post-move surveys consistently show 97% of NUSS clients rate their experience as excellent or very good." },
  { value: "100%", label: "International Compliance", description: "Every international shipment achieves full customs and regulatory compliance — a testament to our FIDI-certified processes." },
];

const DIFFERENTIATORS = [
  { icon: Users, title: "Our People", description: "Every crew member is a permanent, full-time employee of NUSS. We invest in rigorous training, ongoing development, and genuine career pathways — never subcontractors." },
  { icon: Truck, title: "Purpose-Built Fleet", description: "Our modern fleet is specifically configured for furniture removals with air-ride suspension, full GPS tracking, and clean-sheet loading for maximum protection." },
  { icon: Lock, title: "Bonded & Insured", description: "Comprehensive public liability and goods-in-transit insurance. Climate-controlled, access-controlled warehouse storage at our Lane Cove facility." },
  { icon: Shield, title: "Fixed-Price Quoting", description: "The price we quote is the price you pay. No variable hourly estimates, no surprise charges on moving day — absolute cost certainty every time." },
];

export default function WhyNuss() {
  return (
    <Layout>
      <PageHero
        title="The NUSS Difference"
        subtitle="132 years of family moving excellence. We combine four generations of expertise with modern logistics to deliver relocations you can trust."
        image="/images/family-beach-golden-hour.png"
        imageAlt="Happy family enjoying the Australian lifestyle at golden hour"
        badge="Est. 1892"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {[
              { icon: Shield, title: "FIDI FAIMPLUS Accredited", description: "Zero non-conformities. The global gold standard for international moving quality, independently audited to the most stringent international standards." },
              { icon: Award, title: "AFRA Founding Member", description: "A founding member of the Australian Furniture Removers Association since 1892, setting industry benchmarks for professional standards." },
              { icon: Globe, title: "IAM • OMNI • EURA • AIMA", description: "Connected to elite global networks ensuring reliable, compliant service across 180+ countries and every Australian state." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white border border-gray-100 rounded-xl p-10 hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <item.icon size={28} className="text-primary" />
                </div>
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <div className="w-16 h-[3px] bg-primary mb-6" />
              <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">What Sets Us Apart</h2>
              <div className="space-y-4">
                {[
                  "132 years of unbroken service since 1892",
                  "Fourth-generation family business — never corporate",
                  "Over 100,000 satisfied clients and counting",
                  "Zero FIDI non-conformities — perfect compliance",
                  "660+ Sydney suburbs • 180+ countries served",
                  "Panel-approved by multinational corporations",
                  "Specialist fine art, antiques & piano handling",
                  "Secure containerised storage in Lane Cove",
                  "Comprehensive transit insurance options",
                  "Fixed-price quoting — no hidden charges",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div className="bg-gray-50 border border-gray-100 p-8 rounded-xl text-center">
                <div className="text-5xl font-display font-bold text-primary mb-2">132</div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">Years in Business</div>
              </div>
              <div className="bg-gray-50 border border-gray-100 p-8 rounded-xl text-center">
                <div className="text-5xl font-display font-bold text-primary mb-2">100K+</div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">Moves Completed</div>
              </div>
              <div className="bg-gray-50 border border-gray-100 p-8 rounded-xl text-center">
                <div className="text-5xl font-display font-bold text-primary mb-2">660+</div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">Sydney Suburbs</div>
              </div>
              <div className="bg-gray-50 border border-gray-100 p-8 rounded-xl text-center">
                <div className="text-5xl font-display font-bold text-primary mb-2">180+</div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">Countries Served</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-16 h-[3px] bg-primary mb-6" />
          <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">The NUSS Advantage</h2>
          <p className="text-lg text-gray-500 max-w-3xl mb-12">The difference between a NUSS move and a move with a less established operator is not simply a matter of price — it is a matter of risk.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DIFFERENTIATORS.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-gray-100 rounded-xl p-8 flex gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-16 h-[3px] bg-primary mb-6" />
          <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">Performance You Can Measure</h2>
          <p className="text-lg text-gray-500 max-w-3xl mb-12">Our commitment to excellence is reflected in independently measured performance indicators.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PERFORMANCE_METRICS.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-display font-bold text-primary mb-3">{item.value}</div>
                <div className="font-semibold text-gray-900 mb-2">{item.label}</div>
                <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-1 mb-4">
              {[1,2,3,4,5].map(s => <Star key={s} size={24} className="text-yellow-400 fill-yellow-400" />)}
            </div>
            <div className="text-5xl font-display font-bold text-gray-900 mb-2">4.9</div>
            <p className="text-gray-500 mb-8">Google Rating &middot; 1,000+ Verified Reviews</p>
            <blockquote className="text-xl text-gray-600 italic leading-relaxed mb-6">
              "Had a very positive experience dealing with NUSS Removals. The quotation process was very smooth and the recommendation for packing material required was pretty spot on. The crews were very professional, moving our stuff quickly and efficiently."
            </blockquote>
            <div className="text-sm font-semibold text-gray-900">Gavin Marchio</div>
            <div className="text-sm text-gray-400 mb-12">Mosman to North Sydney</div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">Ready to Experience the NUSS Difference?</h2>
          <p className="text-gray-500 max-w-xl mx-auto mb-8">Get a free, no-obligation quote from Sydney's most trusted removalists. We respond within 2 business hours.</p>
          <Link href="/quote" className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 font-semibold hover:bg-red-700 transition-colors rounded-lg">
            Get a Quote <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
