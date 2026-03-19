import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Home from "@/pages/home";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import NotFound from "@/pages/not-found";
import Services from "@/pages/services";
import ServiceDetail from "@/pages/service-detail";
import LocalIndex from "@/pages/local-index";
import SuburbProfile from "@/pages/suburb-profile";
import InterstateIndex from "@/pages/interstate-index";
import InterstateDetail from "@/pages/interstate-detail";
import InternationalIndex from "@/pages/international-index";
import InternationalDetail from "@/pages/international-detail";
import WhyNuss from "@/pages/why-nuss";
import Quote from "@/pages/quote";
import FAQ from "@/pages/faq";
import MovingCalculator from "@/pages/moving-calculator";
import Sustainability from "@/pages/sustainability";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfUse from "@/pages/terms-of-use";
import PlaceholderPage from "@/pages/placeholder";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/why-nuss" component={WhyNuss} />
      <Route path="/quote" component={Quote} />
      <Route path="/services" component={Services} />

      <Route path="/local" component={LocalIndex} />
      <Route path="/removalists/:suburb" component={SuburbProfile} />

      <Route path="/interstate" component={InterstateIndex} />
      <Route path="/interstate/:destination" component={InterstateDetail} />

      <Route path="/international" component={InternationalIndex} />
      <Route path="/international/:country" component={InternationalDetail} />

      <Route path="/services/:slug" component={ServiceDetail} />
      <Route path="/corporate-relocations">{() => <ServiceDetail />}</Route>
      <Route path="/storage">{() => <ServiceDetail />}</Route>
      <Route path="/fine-art">{() => <ServiceDetail />}</Route>
      <Route path="/office-removalists">{() => <ServiceDetail />}</Route>
      <Route path="/packing-services">{() => <ServiceDetail />}</Route>
      <Route path="/insurance">{() => <ServiceDetail />}</Route>
      <Route path="/packing-supplies">{() => <ServiceDetail />}</Route>
      <Route path="/premium-removals">{() => <ServiceDetail />}</Route>
      <Route path="/piano-moving">{() => <ServiceDetail />}</Route>

      <Route path="/faq" component={FAQ} />
      <Route path="/moving-calculator" component={MovingCalculator} />
      <Route path="/sustainability" component={Sustainability} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-of-use" component={TermsOfUse} />

      <Route path="/history">{() => <PlaceholderPage title="Our History" subtitle="132 years of trusted removals — from horse-drawn wagons to modern logistics." />}</Route>
      <Route path="/accreditations">{() => <PlaceholderPage title="Accreditations" subtitle="FIDI FAIMPLUS, AFRA, and IAM — the gold standard in relocation." />}</Route>
      <Route path="/reviews">{() => <PlaceholderPage title="Reviews" subtitle="What our clients say about their experience with NUSS." />}</Route>
      <Route path="/blog">{() => <PlaceholderPage title="Blog" subtitle="Moving tips, industry insights, and company updates." />}</Route>
      <Route path="/guides">{() => <PlaceholderPage title="Guides & Resources" subtitle="Helpful resources to plan your move with confidence." />}</Route>
      <Route path="/payments">{() => <PlaceholderPage title="Online Payments" subtitle="Securely pay your invoice online." />}</Route>
      <Route path="/media">{() => <PlaceholderPage title="Media" subtitle="Press releases, news, and media resources." />}</Route>
      <Route path="/resources">{() => <PlaceholderPage title="Resources" subtitle="Moving checklists, FAQs, and helpful guides." />}</Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
