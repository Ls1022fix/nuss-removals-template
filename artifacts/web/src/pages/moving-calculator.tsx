import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Home, Building2, Warehouse, Package, ArrowRight, Info } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/shared/PageHero";

const ROOM_ITEMS = [
  { label: "Bedrooms", icon: Home, volumes: [8, 12, 16, 20, 24] },
  { label: "Living Areas", icon: Building2, volumes: [6, 10, 14, 18] },
  { label: "Kitchen & Dining", icon: Warehouse, volumes: [4, 6, 8] },
  { label: "Garage / Shed", icon: Package, volumes: [5, 10, 15, 20] },
];

const SIZE_GUIDE = [
  { label: "Studio / 1 Bedroom", volume: "10–15 m³", truck: "Small van", team: "2 men", time: "2–3 hrs" },
  { label: "2 Bedroom Apartment", volume: "15–25 m³", truck: "Medium truck", team: "2–3 men", time: "3–5 hrs" },
  { label: "3 Bedroom House", volume: "30–45 m³", truck: "Large truck", team: "3–4 men", time: "5–7 hrs" },
  { label: "4 Bedroom House", volume: "45–65 m³", truck: "Extra-large truck", team: "4–5 men", time: "6–8 hrs" },
  { label: "5+ Bedroom House", volume: "65–90+ m³", truck: "Multiple trucks", team: "5+ men", time: "Full day" },
];

export default function MovingCalculator() {
  const [bedrooms, setBedrooms] = useState(3);
  const [living, setLiving] = useState(1);
  const [kitchen, setKitchen] = useState(1);
  const [garage, setGarage] = useState(0);
  const [extras, setExtras] = useState({ piano: false, pool: false, gym: false, garden: false });

  const estimate = useMemo(() => {
    let vol = bedrooms * 8 + living * 8 + kitchen * 5 + garage * 8;
    if (extras.piano) vol += 3;
    if (extras.pool) vol += 4;
    if (extras.gym) vol += 5;
    if (extras.garden) vol += 4;

    let team = "2 men";
    let truck = "Small van";
    let time = "2–3 hours";
    if (vol > 60) { team = "5+ men"; truck = "Multiple trucks"; time = "Full day"; }
    else if (vol > 40) { team = "4 men"; truck = "Large truck"; time = "6–8 hours"; }
    else if (vol > 25) { team = "3 men"; truck = "Medium truck"; time = "4–6 hours"; }
    else if (vol > 15) { team = "2–3 men"; truck = "Small truck"; time = "3–5 hours"; }

    return { volume: vol, team, truck, time };
  }, [bedrooms, living, kitchen, garage, extras]);

  return (
    <Layout>
      <PageHero
        title="Moving Calculator"
        subtitle="Get a rough estimate of your move size. Adjust the rooms below and we'll suggest the right truck and team for you."
        image="/images/movers-loading-truck.png"
        imageAlt="Professional movers loading furniture into a removals truck"
      />

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <h2 className="text-2xl font-display font-bold text-foreground">Your Home</h2>

              {[
                { label: "Bedrooms", value: bedrooms, set: setBedrooms, max: 6 },
                { label: "Living / Lounge Areas", value: living, set: setLiving, max: 4 },
                { label: "Kitchen & Dining", value: kitchen, set: setKitchen, max: 3 },
                { label: "Garage / Shed / Storage", value: garage, set: setGarage, max: 4 },
              ].map(({ label, value, set, max }) => (
                <div key={label}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-foreground font-medium">{label}</span>
                    <span className="text-primary font-bold text-lg">{value}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={max}
                    value={value}
                    onChange={(e) => set(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>0</span>
                    <span>{max}</span>
                  </div>
                </div>
              ))}

              <div>
                <h3 className="text-lg font-medium text-foreground mb-4">Extra Items</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { key: "piano" as const, label: "Piano" },
                    { key: "pool" as const, label: "Pool Table" },
                    { key: "gym" as const, label: "Gym Equipment" },
                    { key: "garden" as const, label: "Garden / Outdoor" },
                  ].map(({ key, label }) => (
                    <button
                      key={key}
                      onClick={() => setExtras(prev => ({ ...prev, [key]: !prev[key] }))}
                      className={`px-4 py-3 rounded border text-sm font-medium transition-colors ${
                        extras[key]
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-gray-200 text-gray-500 hover:border-gray-300"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <motion.div
                key={estimate.volume}
                initial={{ opacity: 0.8, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gray-50 rounded-2xl p-8 sticky top-24"
              >
                <h2 className="text-2xl font-display font-bold text-foreground mb-6">Your Estimate</h2>

                <div className="space-y-5">
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-500">Estimated Volume</span>
                    <span className="text-2xl font-bold text-primary">{estimate.volume} m³</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-500">Recommended Truck</span>
                    <span className="font-medium text-foreground">{estimate.truck}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-500">Team Size</span>
                    <span className="font-medium text-foreground">{estimate.team}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-500">Estimated Time</span>
                    <span className="font-medium text-foreground">{estimate.time}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2 mt-6 p-4 bg-white rounded-lg border border-gray-200">
                  <Info size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-500">
                    This is a rough guide only. For an accurate quote, our team will assess your specific requirements during a free survey.
                  </p>
                </div>

                <Link
                  href="/quote"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-6 py-4 rounded hover:bg-red-700 transition-colors"
                >
                  Get Your Free Quote
                  <ArrowRight size={18} />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-foreground mb-8">Move Size Guide</h2>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="text-left px-6 py-4 font-semibold text-foreground">Home Size</th>
                    <th className="text-left px-6 py-4 font-semibold text-foreground">Volume</th>
                    <th className="text-left px-6 py-4 font-semibold text-foreground">Truck</th>
                    <th className="text-left px-6 py-4 font-semibold text-foreground">Team</th>
                    <th className="text-left px-6 py-4 font-semibold text-foreground">Est. Time</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZE_GUIDE.map((row, idx) => (
                    <tr key={row.label} className={idx < SIZE_GUIDE.length - 1 ? "border-b border-gray-100" : ""}>
                      <td className="px-6 py-4 font-medium text-foreground">{row.label}</td>
                      <td className="px-6 py-4 text-gray-500">{row.volume}</td>
                      <td className="px-6 py-4 text-gray-500">{row.truck}</td>
                      <td className="px-6 py-4 text-gray-500">{row.team}</td>
                      <td className="px-6 py-4 text-gray-500">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
