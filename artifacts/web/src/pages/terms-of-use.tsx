import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/shared/PageHero";

export default function TermsOfUse() {
  return (
    <Layout>
      <PageHero
        title="Terms of Use"
        subtitle="Last updated: January 2024. The terms and conditions governing use of the NUSS Removals website."
        image="/images/sydney-harbour-bridge.jpg"
        imageAlt="Sydney Harbour Bridge"
      />

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-gray max-w-none">
          <h2 className="text-2xl font-display font-bold text-foreground mt-0">1. Acceptance of Terms</h2>
          <p className="text-gray-600 leading-relaxed">
            By accessing and using the NUSS Removals website (nuss.com.au), you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our website.
          </p>

          <h2 className="text-2xl font-display font-bold text-foreground">2. Services</h2>
          <p className="text-gray-600 leading-relaxed">
            NUSS Removals provides residential and commercial removals, storage, and relocation services. All services are subject to our standard terms and conditions of carriage, which will be provided with your quote and must be accepted before your move commences.
          </p>

          <h2 className="text-2xl font-display font-bold text-foreground">3. Quotes & Pricing</h2>
          <p className="text-gray-600 leading-relaxed">
            Quotes provided through our website or by our team are estimates based on the information you provide. Final pricing may vary depending on actual volume, access conditions, additional services requested, and other factors assessed on moving day. All prices are in Australian dollars and include GST unless stated otherwise.
          </p>

          <h2 className="text-2xl font-display font-bold text-foreground">4. Intellectual Property</h2>
          <p className="text-gray-600 leading-relaxed">
            All content on this website — including text, images, logos, and design — is the property of NUSS Removals Pty Ltd and is protected by Australian copyright and trademark laws. You may not reproduce, distribute, or use our content without written permission.
          </p>

          <h2 className="text-2xl font-display font-bold text-foreground">5. Limitation of Liability</h2>
          <p className="text-gray-600 leading-relaxed">
            While we take care to ensure the accuracy of information on this website, we do not guarantee that all content is complete, current, or error-free. NUSS Removals is not liable for any loss or damage arising from your use of this website or reliance on its content.
          </p>

          <h2 className="text-2xl font-display font-bold text-foreground">6. Third-Party Links</h2>
          <p className="text-gray-600 leading-relaxed">
            Our website may contain links to third-party websites. These links are provided for convenience and do not imply endorsement. We are not responsible for the content or privacy practices of external sites.
          </p>

          <h2 className="text-2xl font-display font-bold text-foreground">7. Governing Law</h2>
          <p className="text-gray-600 leading-relaxed">
            These terms are governed by the laws of New South Wales, Australia. Any disputes will be subject to the exclusive jurisdiction of the courts of New South Wales.
          </p>

          <h2 className="text-2xl font-display font-bold text-foreground">8. Contact</h2>
          <p className="text-gray-600 leading-relaxed">
            For questions about these terms, contact us at:<br />
            Email: <a href="mailto:hello@nuss.com.au" className="text-primary hover:underline">hello@nuss.com.au</a><br />
            Phone: <a href="tel:+61294254600" className="text-primary hover:underline">(02) 9425 4600</a>
          </p>
        </div>
      </section>
    </Layout>
  );
}
