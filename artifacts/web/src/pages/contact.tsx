import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/shared/PageHero";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowRight, CheckCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <Layout>
      <PageHero
        title="Get in touch"
        subtitle="Have a question about your move? Leave your details and our team will get back to you within 2 business hours."
        image="/images/sydney-laneway-lifestyle.png"
        imageAlt="Vibrant Sydney laneway café scene"
      />

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-bold mb-2">Our Office</h3>
                  <div className="flex items-start gap-3 text-muted-foreground">
                    <MapPin size={18} className="text-primary mt-1 flex-shrink-0" />
                    <p>
                      708b Mowbray Road West<br/>
                      Lane Cove, NSW 2066
                    </p>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Phone</h3>
                  <a href="tel:+61294254600" className="flex items-center gap-3 text-primary font-semibold hover:text-red-700 transition-colors">
                    <Phone size={18} />
                    (02) 9425 4600
                  </a>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Email</h3>
                  <a href="mailto:hello@nuss.com.au" className="flex items-center gap-3 text-primary hover:text-red-700 transition-colors">
                    <Mail size={18} />
                    hello@nuss.com.au
                  </a>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Mon–Fri 8am–5:30pm · Sat 8am–1pm</p>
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
                  <h3 className="text-2xl font-display font-bold text-foreground mb-2">Message sent!</h3>
                  <p className="text-muted-foreground mb-6">We'll get back to you within 2 business hours.</p>
                  <button onClick={() => setSubmitted(false)} className="text-primary font-semibold hover:text-red-700 transition-colors">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                    <input
                      id="name"
                      required
                      type="text"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-white border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                    <input
                      id="email"
                      required
                      type="email"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-white border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-white border border-gray-200 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-primary text-white px-8 py-4 font-semibold hover:bg-red-700 transition-colors rounded-lg flex items-center justify-center gap-2"
                  >
                    Send Message <ArrowRight size={18} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
