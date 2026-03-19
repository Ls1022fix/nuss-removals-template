import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/shared/PageHero";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  subtitle: string;
}

export default function PlaceholderPage({ title, subtitle }: PlaceholderPageProps) {
  return (
    <Layout>
      <PageHero
        title={title}
        subtitle={subtitle}
        image="/images/movers-loading-truck.png"
        imageAlt={title}
      />

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg text-gray-500 mb-8">
            This page is coming soon. In the meantime, get in touch with our team or request a free quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="inline-flex items-center justify-center gap-3 bg-primary text-white px-8 py-4 font-semibold hover:bg-red-700 transition-colors rounded-lg">
              Get a Quote <ArrowRight size={18} />
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center gap-3 border-2 border-gray-300 text-gray-700 px-8 py-4 font-semibold hover:border-primary hover:text-primary transition-colors rounded-lg">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
