import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Phone } from "lucide-react";
import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/shared/PageHero";

const FAQ_CATEGORIES = [
  {
    title: "Getting Started",
    questions: [
      {
        q: "How do I get a quote from NUSS?",
        a: "The most accurate way to receive a precise, fair, and truly all-inclusive moving quote is through a free in-home survey. Your NUSS consultant will walk through every room, noting the volume of items, identifying specialist handling needs, and assessing access at both properties. The survey takes 30–60 minutes and you'll receive your written, fixed-price quote within 24 hours. We also offer virtual surveys via video call. Call us on (02) 9425 4600 or request a quote online."
      },
      {
        q: "How far in advance should I book my move?",
        a: "We recommend booking at least 2–4 weeks ahead for local moves and 4–8 weeks for interstate relocations. International moves typically require 6–12 weeks' lead time for customs documentation and shipping schedules. Peak periods (December–February and end of financial year) fill up quickly, so earlier is better."
      },
      {
        q: "What areas do you service?",
        a: "NUSS services all Sydney metropolitan suburbs — from the Northern Beaches to Sutherland, and from the Eastern Suburbs to the Blue Mountains. We also provide interstate removals to every Australian capital and regional centre, and international relocations to over 180 countries worldwide."
      },
      {
        q: "Do you offer weekend or after-hours moves?",
        a: "Yes. Saturday moves are popular and can be booked at standard rates subject to availability. We also offer early morning starts and flexible scheduling for businesses that need to minimise disruption."
      },
    ]
  },
  {
    title: "Packing & Preparation",
    questions: [
      {
        q: "Do you provide packing services?",
        a: "Absolutely. We offer full packing, part packing, and fragile-only packing services. Our team uses FIDI FAIMPLUS standard materials including custom cartons, acid-free tissue, bubble wrap, and export-grade crating. You can also purchase packing supplies from us and pack yourself."
      },
      {
        q: "What packing materials do you use?",
        a: "We supply heavy-duty book cartons, large clothing cartons, picture cartons, deluxe porta-robes for hanging garments, bubble wrap, butcher's paper, tape, and furniture blankets. For international moves, we use export-quality timber crating and vacuum-sealed wrapping."
      },
      {
        q: "How should I prepare for moving day?",
        a: "We recommend decluttering and donating items you no longer need, labelling boxes by room, disconnecting appliances the night before, and keeping valuables and important documents with you. We'll provide a detailed pre-move checklist when you book. Ensure clear access and parking for our truck at both addresses."
      },
      {
        q: "Can you pack fragile and high-value items?",
        a: "Yes. Our team specialises in handling fine art, antiques, pianos, wine collections, crystal, and electronics. We use custom crating, foam inserts, and climate-controlled transport for items that require extra protection."
      },
    ]
  },
  {
    title: "Moving Day",
    questions: [
      {
        q: "How long does a typical move take?",
        a: "A standard 2–3 bedroom home in Sydney usually takes 4–6 hours, including loading, transit, and unloading. Larger homes or moves with extensive packing can take a full day. Interstate moves include transit times of 1–5 business days depending on distance."
      },
      {
        q: "What size truck will you send?",
        a: "Truck size depends on the volume of your move. We operate a modern fleet ranging from 20 cubic metre vans for apartments to 60+ cubic metre trucks for large family homes. Our estimator will recommend the right vehicle during your quote."
      },
      {
        q: "Do you disassemble and reassemble furniture?",
        a: "Yes. Our team will disassemble beds, dining tables, desks, and modular furniture as needed, and reassemble them at your new home. We carry a full toolkit. For complex items like wall-mounted TVs or gym equipment, please mention these at booking."
      },
      {
        q: "What happens if it rains on moving day?",
        a: "We move in all weather conditions. Our trucks are fully enclosed and waterproof. We carry protective covers and plastic sheeting to keep your belongings dry during loading and unloading. Only extreme weather events (storms, flooding) may require rescheduling."
      },
    ]
  },
  {
    title: "Insurance & Protection",
    questions: [
      {
        q: "Are my belongings insured during the move?",
        a: "NUSS carries comprehensive public liability and goods-in-transit insurance. We also offer optional full-value protection plans through our insurance partners that cover packing, transit, and final delivery. We strongly recommend arranging transit insurance for peace of mind — ask us for a quote at the time of booking."
      },
      {
        q: "What if something is damaged during the move?",
        a: "In the unlikely event of damage, report it to us within 7 days. We take every claim seriously and have a dedicated customer care process. Items are documented before the move, and our team takes photographs of high-value items. With a 99% damage-free delivery rate, incidents are extremely rare — but when they do occur, claims are assessed promptly and fairly."
      },
      {
        q: "Does my home contents insurance cover the move?",
        a: "Most home contents policies do not cover goods during transit by a removal company. We recommend checking with your insurer and taking out specific transit insurance if needed. We can provide competitive insurance quotes as part of your booking."
      },
      {
        q: "Are your staff background checked?",
        a: "Yes. Every NUSS crew member is a permanent, full-time employee — never a subcontractor. All staff undergo comprehensive background checks, hold valid Working with Children clearances where required, and receive ongoing professional training in safe handling, customer service, and OH&S compliance."
      },
    ]
  },
  {
    title: "Storage",
    questions: [
      {
        q: "Do you offer storage solutions?",
        a: "Yes. We operate secure, containerised storage at our Lane Cove facility. Options include short-term storage during settlement periods, long-term storage for items you don't immediately need, and climate-controlled storage for sensitive items. All containers are individually sealed and locked."
      },
      {
        q: "How much does storage cost?",
        a: "Storage pricing depends on the volume of items and duration. We offer flexible weekly, monthly, and long-term rates. Contact us for a personalised quote — we'll help you estimate the number of containers or warehouse space you'll need."
      },
      {
        q: "Can I access my items while they're in storage?",
        a: "Yes, with prior notice. We can arrange access to your stored items during business hours. For containerised storage, our team will bring your container to the loading dock for you. Please give us at least 24 hours' notice."
      },
    ]
  },
  {
    title: "Interstate & International",
    questions: [
      {
        q: "How do interstate moves work?",
        a: "We collect your belongings in Sydney, load them into a dedicated or shared container, and transport them by road to your destination city. Transit times vary: Melbourne 1–2 days, Brisbane 1–2 days, Adelaide 2–3 days, Perth 4–5 days. We coordinate delivery dates to suit your schedule."
      },
      {
        q: "What is included in an international move?",
        a: "Our international service includes a pre-move survey, professional export packing, customs documentation, sea or air freight, destination delivery, and unpacking if required. As FIDI FAIMPLUS accredited movers, we partner with quality agents in over 180 countries to ensure seamless door-to-door service."
      },
      {
        q: "How long does an international move take?",
        a: "Sea freight to New Zealand takes approximately 2–3 weeks, to Southeast Asia 3–5 weeks, to the UK and Europe 8–12 weeks, and to North America 6–10 weeks. Air freight is available for urgent shipments and typically takes 7–14 days to most destinations."
      },
      {
        q: "Do I need to worry about customs?",
        a: "We handle all customs documentation and clearance for you. Our team prepares detailed inventory lists, assists with the required declarations, and coordinates with customs brokers at both ends. We'll guide you through any restricted or prohibited items before packing."
      },
    ]
  },
  {
    title: "Additional Services",
    questions: [
      {
        q: "Do you offer car and vehicle transport?",
        a: "Yes. NUSS provides fully insured vehicle transport across Australia using both enclosed and open carriers. Whether you're moving interstate or internationally, we coordinate vehicle collection and delivery as part of your move or as a standalone service. All vehicles are fully insured during transit."
      },
      {
        q: "Can you help with pet relocation?",
        a: "Yes. We coordinate AQIS-compliant domestic and international pet relocations, including quarantine arrangements, veterinary documentation, flight bookings, and crate hire. We work with specialist pet transport partners to ensure your pets travel safely and comfortably."
      },
      {
        q: "Do you offer end-of-lease cleaning?",
        a: "We do. Our bond-back guaranteed professional cleaning service is coordinated with your move for a seamless handover. Our experienced cleaners cover kitchens, bathrooms, carpets, windows, and all areas required by your rental agreement. This service can be booked as part of your move or separately."
      },
      {
        q: "What is FIDI FAIMPLUS accreditation?",
        a: "FIDI FAIMPLUS is the global gold standard for international moving quality. It involves rigorous independent auditing of every aspect of our operations — from packing standards and vehicle maintenance to staff training and customer service processes. NUSS has achieved this certification with zero non-conformities, placing us among the top international movers worldwide."
      },
    ]
  },
  {
    title: "Pricing & Payment",
    questions: [
      {
        q: "How is the price calculated?",
        a: "For local moves, pricing is based on crew size, truck capacity, and estimated duration. For interstate moves, it's based on volume (cubic metres) and distance. International moves are priced on volume and destination. Crucially, NUSS provides fixed-price quotations — the price quoted is the price you pay. No variable hourly estimates, no surprise charges on moving day."
      },
      {
        q: "Do you charge for stairs, lifts, or long carries?",
        a: "Our quotes account for access conditions at both addresses. Stairs, lifts, and long carries are factored into the estimate during the survey. If access conditions change after the quote, we'll discuss any adjustments before proceeding."
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept bank transfer, credit card (Visa, Mastercard, AMEX), and BPAY. Payment is typically due on completion for local moves. Interstate and international moves may require a deposit at booking with the balance due before delivery."
      },
    ]
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-lg font-medium text-foreground group-hover:text-primary transition-colors pr-4">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <ChevronDown size={20} className="text-gray-400" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-gray-600 leading-relaxed max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    <Layout>
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about moving with NUSS. Can't find what you're looking for? Call us on (02) 9425 4600."
        image="/images/woman-unpacking-kitchen.png"
        imageAlt="Woman happily unpacking in her new kitchen"
      />

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {FAQ_CATEGORIES.map((category, idx) => (
            <div key={category.title} className={idx > 0 ? "mt-16" : ""}>
              <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                {category.title}
              </h2>
              <div className="border-t border-gray-200">
                {category.questions.map((faq) => (
                  <FAQItem key={faq.q} question={faq.q} answer={faq.a} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-display font-bold text-foreground mb-4">
            Still have questions?
          </h2>
          <p className="text-lg text-gray-500 mb-8">
            Our team is happy to help. Give us a call or request a free quote.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+61294254600"
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-3 rounded hover:bg-red-700 transition-colors"
            >
              <Phone size={18} />
              (02) 9425 4600
            </a>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 border-2 border-primary text-primary font-semibold px-8 py-3 rounded hover:bg-primary hover:text-white transition-colors"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
