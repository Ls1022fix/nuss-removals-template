import { Leaf, Recycle, Truck, Package, TreePine, Droplets } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/shared/PageHero";

const INITIATIVES = [
  {
    icon: Truck,
    title: "Fleet Efficiency",
    description: "Our modern fleet meets Euro 6 emission standards. We optimise routes using GPS logistics software to minimise fuel consumption and carbon output on every move."
  },
  {
    icon: Recycle,
    title: "Reusable Packing Materials",
    description: "We prioritise reusable packing crates, blankets, and porta-robes over single-use cardboard. Where cartons are used, they are recycled-content and collected for reuse after your move."
  },
  {
    icon: Package,
    title: "Waste Reduction",
    description: "We sort and recycle all packing waste from every move — cardboard, plastic wrap, timber, and foam. Our Lane Cove facility has dedicated recycling stations for all material types."
  },
  {
    icon: TreePine,
    title: "Paperless Operations",
    description: "From digital surveys and electronic quotes to e-invoicing and online documentation, we've eliminated paper from nearly every step of the moving process."
  },
  {
    icon: Droplets,
    title: "Water & Energy",
    description: "Our warehouse facilities use energy-efficient LED lighting and motion sensors. Water-saving fixtures and rainwater collection support our commitment to resource conservation."
  },
  {
    icon: Leaf,
    title: "Community & Industry",
    description: "As an AFRA founding member, we advocate for sustainability standards across the removals industry. We support local Lane Cove environmental initiatives and community clean-up days."
  },
];

export default function Sustainability() {
  return (
    <Layout>
      <PageHero
        title="Sustainability"
        subtitle="Since 1892, NUSS has been part of the Sydney community. We're committed to protecting the environment for the next generation — reducing waste, cutting emissions, and operating responsibly."
        image="/images/sydney-coastline-aerial.png"
        imageAlt="Aerial view of beautiful Australian coastline at golden hour"
        badge="Our Commitment"
      />

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INITIATIVES.map((item) => (
              <div key={item.title} className="p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-lg transition-all duration-300 group">
                <item.icon size={32} className="text-green-600 mb-4" />
                <h3 className="text-xl font-display font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-foreground mb-6">Our Goals</h2>
          <div className="space-y-6">
            {[
              { year: "Ongoing", goal: "100% of packing waste recycled from every local, interstate, and international move" },
              { year: "Ongoing", goal: "Route optimisation across all metropolitan moves, reducing fleet kilometres by 15%" },
              { year: "Ongoing", goal: "Transition to recycled-content packing materials for all standard carton orders" },
              { year: "Future", goal: "Trial electric and hybrid vehicles in our metropolitan fleet" },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6 items-start">
                <span className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full flex-shrink-0 mt-0.5">
                  {item.year}
                </span>
                <p className="text-gray-600 text-lg">{item.goal}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
