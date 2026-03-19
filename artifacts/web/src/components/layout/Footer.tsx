import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";

const FOOTER_LINKS = {
  "Services": [
    { label: "Local Sydney Removals", href: "/local" },
    { label: "Interstate Removals", href: "/interstate" },
    { label: "International Removals", href: "/international" },
    { label: "Corporate Relocations", href: "/corporate-relocations" },
    { label: "Storage Solutions", href: "/storage" },
    { label: "Fine Art & Antiques", href: "/fine-art" },
    { label: "Office Removalists", href: "/office-removalists" },
    { label: "Premium Removals", href: "/premium-removals" },
  ],
  "Company": [
    { label: "Why NUSS", href: "/why-nuss" },
    { label: "Our History", href: "/history" },
    { label: "Accreditations", href: "/accreditations" },
    { label: "Customer Reviews", href: "/reviews" },
    { label: "Sustainability", href: "/sustainability" },
    { label: "Contact Us", href: "/contact" },
  ],
  "Resources": [
    { label: "Insurance", href: "/insurance" },
    { label: "Online Payments", href: "/payments" },
    { label: "Moving Calculator", href: "/moving-calculator" },
    { label: "Packing Supplies", href: "/packing-supplies" },
    { label: "FAQs", href: "/faq" },
    { label: "Moving Resources", href: "/resources" },
  ]
};

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://facebook.com/nussremovals", icon: "f" },
  { label: "Instagram", href: "https://instagram.com/nussremovals", icon: "ig" },
  { label: "LinkedIn", href: "https://linkedin.com/company/nuss-removals", icon: "in" },
];

export function Footer() {
  return (
    <footer className="bg-white text-foreground pt-24 pb-12 border-t-[6px] border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 lg:gap-12 mb-20">
          <div className="lg:col-span-2 space-y-8">
            <Link href="/" className="text-5xl font-display font-bold text-primary tracking-tight">
              NUSS
            </Link>
            <p className="text-gray-500 max-w-sm text-lg leading-relaxed font-light">
              Moving families since 1892. Fourth-generation, family-owned removalists trusted across Australia and worldwide. AFRA founding member.
            </p>
            <div className="space-y-4 text-gray-500">
              <a href="tel:+61294254600" className="flex items-center gap-3 hover:text-primary transition-colors">
                <Phone size={18} className="text-primary" />
                <span>(02) 9425 4600</span>
              </a>
              <a href="mailto:hello@nuss.com.au" className="flex items-center gap-3 hover:text-primary transition-colors">
                <Mail size={18} className="text-primary" />
                <span>hello@nuss.com.au</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <span>708b Mowbray Road West<br />Lane Cove, NSW 2066</span>
              </div>
              <p className="text-sm text-gray-400 pt-1">Mon–Fri 8am–5:30pm · Sat 8am–1pm</p>
            </div>
            <div className="flex items-center gap-4 pt-2">
              <Link href="/quote" className="bg-primary text-white text-sm font-semibold px-6 py-3 rounded hover:bg-red-700 transition-colors">
                Get a Quote
              </Link>
              <Link href="/contact" className="border border-primary text-primary text-sm font-semibold px-6 py-3 rounded hover:bg-primary hover:text-white transition-colors">
                Contact Us
              </Link>
            </div>
            <div className="flex items-center gap-4 pt-2">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-500 hover:bg-primary hover:text-white transition-colors"
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-xl font-display font-bold text-foreground mb-8">{title}</h3>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-gray-500 hover:text-primary hover:pl-2 transition-all duration-300 text-base block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-6">
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <span>AFRA Founding Member</span>
              <span className="hidden md:inline">|</span>
              <span>FIDI/FAIM</span>
              <span className="hidden md:inline">|</span>
              <span>IAM</span>
              <span className="hidden md:inline">|</span>
              <span>OMNI</span>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} NUSS Removals. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="/terms-of-use" className="hover:text-primary transition-colors">Terms of Use</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
