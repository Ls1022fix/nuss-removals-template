import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/shared/PageHero";
import { motion } from "framer-motion";
import { Phone, ArrowRight, CheckCircle } from "lucide-react";

export default function Quote() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    movingFrom: "",
    movingTo: "",
    moveDate: "",
    moveType: "local",
    details: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Layout>
      <PageHero
        title="Get a Free Quote"
        subtitle="Tell us about your move and we'll provide a detailed, no-obligation quote. Most quotes are returned within 24 hours."
        image="/images/couple-new-home-keys.png"
        imageAlt="Happy couple with keys to their new home"
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>

              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Prefer to call?</h3>
                  <a href="tel:+61294254600" className="flex items-center gap-2 text-primary font-semibold text-lg hover:text-red-700 transition-colors">
                    <Phone size={20} />
                    (02) 9425 4600
                  </a>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Our office</h3>
                  <p className="text-gray-500">
                    708b Mowbray Road West<br />
                    Lane Cove, NSW 2066
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Email us</h3>
                  <a href="mailto:hello@nuss.com.au" className="text-primary hover:text-red-700 transition-colors">
                    hello@nuss.com.au
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gray-50 p-8 md:p-12 rounded-xl border border-gray-100"
            >
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-green-500" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">Quote request received!</h3>
                  <p className="text-gray-500 mb-6">We'll get back to you within 24 hours with a detailed quote.</p>
                  <button onClick={() => setSubmitted(false)} className="text-primary font-semibold hover:text-red-700 transition-colors">
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full name</label>
                      <input
                        id="name"
                        required
                        type="text"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input
                        id="email"
                        required
                        type="email"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="movingFrom" className="block text-sm font-medium text-gray-700 mb-2">Moving from</label>
                      <input
                        id="movingFrom"
                        required
                        type="text"
                        placeholder="Suburb or city"
                        value={formData.movingFrom}
                        onChange={e => setFormData({ ...formData, movingFrom: e.target.value })}
                        className="w-full bg-white border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="movingTo" className="block text-sm font-medium text-gray-700 mb-2">Moving to</label>
                      <input
                        id="movingTo"
                        required
                        type="text"
                        placeholder="Suburb or city"
                        value={formData.movingTo}
                        onChange={e => setFormData({ ...formData, movingTo: e.target.value })}
                        className="w-full bg-white border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="moveDate" className="block text-sm font-medium text-gray-700 mb-2">Preferred date</label>
                      <input
                        id="moveDate"
                        type="date"
                        value={formData.moveDate}
                        onChange={e => setFormData({ ...formData, moveDate: e.target.value })}
                        className="w-full bg-white border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="moveType" className="block text-sm font-medium text-gray-700 mb-2">Move type</label>
                      <select
                        id="moveType"
                        value={formData.moveType}
                        onChange={e => setFormData({ ...formData, moveType: e.target.value })}
                        className="w-full bg-white border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      >
                        <option value="local">Local Sydney</option>
                        <option value="interstate">Interstate</option>
                        <option value="international">International</option>
                        <option value="corporate">Corporate</option>
                        <option value="storage">Storage only</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="details" className="block text-sm font-medium text-gray-700 mb-2">Additional details</label>
                    <textarea
                      id="details"
                      rows={4}
                      placeholder="Tell us about your move — property size, special items, access requirements, etc."
                      value={formData.details}
                      onChange={e => setFormData({ ...formData, details: e.target.value })}
                      className="w-full bg-white border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-primary text-white px-8 py-4 font-semibold hover:bg-red-700 transition-colors rounded-lg flex items-center justify-center gap-2"
                  >
                    Request a Quote <ArrowRight size={18} />
                  </button>
                  <p className="text-xs text-gray-400 text-center">No obligation. Most quotes returned within 24 hours.</p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
