import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/shared/PageHero";

export default function PrivacyPolicy() {
  return (
    <Layout>
      <PageHero
        title="Privacy Policy"
        subtitle="Last updated: January 2024. How NUSS Removals collects, uses, and protects your personal information."
        image="/images/sydney-harbour-bridge.jpg"
        imageAlt="Sydney Harbour Bridge"
      />

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-gray max-w-none">
          <h2 className="text-2xl font-display font-bold text-foreground mt-0">1. About This Policy</h2>
          <p className="text-gray-600 leading-relaxed">
            NUSS Removals Pty Ltd (ABN example) ("we", "us", "our") is committed to protecting the privacy of personal information. This policy explains how we collect, use, disclose, and handle personal information in accordance with the Australian Privacy Principles under the Privacy Act 1988 (Cth).
          </p>

          <h2 className="text-2xl font-display font-bold text-foreground">2. Information We Collect</h2>
          <p className="text-gray-600 leading-relaxed">We may collect the following personal information:</p>
          <ul className="text-gray-600 space-y-2">
            <li>Name, address, email address, and telephone number</li>
            <li>Details of the services you have requested or enquired about</li>
            <li>Pick-up and delivery addresses for your move</li>
            <li>Payment and billing information</li>
            <li>Inventory lists of items to be moved or stored</li>
            <li>Any other information you provide to us directly</li>
          </ul>

          <h2 className="text-2xl font-display font-bold text-foreground">3. How We Use Your Information</h2>
          <p className="text-gray-600 leading-relaxed">We use your personal information to:</p>
          <ul className="text-gray-600 space-y-2">
            <li>Provide quotes and perform the removals, storage, or related services you have requested</li>
            <li>Communicate with you about your move, including scheduling and updates</li>
            <li>Process payments and manage your account</li>
            <li>Comply with legal obligations, including customs and immigration requirements for international moves</li>
            <li>Improve our services and customer experience</li>
            <li>Send you marketing communications (with your consent)</li>
          </ul>

          <h2 className="text-2xl font-display font-bold text-foreground">4. Disclosure of Information</h2>
          <p className="text-gray-600 leading-relaxed">
            We may share your personal information with third parties involved in providing our services, including our partner agents for interstate and international moves, insurance providers, customs brokers, and payment processors. We do not sell your personal information to third parties.
          </p>

          <h2 className="text-2xl font-display font-bold text-foreground">5. Data Security</h2>
          <p className="text-gray-600 leading-relaxed">
            We take reasonable steps to protect personal information from misuse, interference, loss, and unauthorised access. Electronic data is stored on secure servers, and access is restricted to authorised personnel.
          </p>

          <h2 className="text-2xl font-display font-bold text-foreground">6. Access & Correction</h2>
          <p className="text-gray-600 leading-relaxed">
            You may request access to, or correction of, your personal information by contacting us. We will respond to requests within 30 days.
          </p>

          <h2 className="text-2xl font-display font-bold text-foreground">7. Cookies</h2>
          <p className="text-gray-600 leading-relaxed">
            Our website uses cookies to improve your browsing experience and analyse site traffic. You can manage cookie preferences through your browser settings.
          </p>

          <h2 className="text-2xl font-display font-bold text-foreground">8. Contact Us</h2>
          <p className="text-gray-600 leading-relaxed">
            For privacy enquiries, contact our Privacy Officer at:<br />
            Email: <a href="mailto:hello@nuss.com.au" className="text-primary hover:underline">hello@nuss.com.au</a><br />
            Phone: <a href="tel:+61294254600" className="text-primary hover:underline">(02) 9425 4600</a><br />
            Address: 708b Mowbray Road West, Lane Cove NSW 2066
          </p>
        </div>
      </section>
    </Layout>
  );
}
