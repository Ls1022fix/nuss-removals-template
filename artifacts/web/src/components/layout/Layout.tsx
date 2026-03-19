import { ReactNode, useEffect, HTMLAttributes } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useLocation } from "wouter";

interface LayoutProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Layout({ children, ...rest }: LayoutProps) {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-background" {...rest}>
      <Header />
      <main className="flex-1 pt-[88px]">
        {children}
      </main>
      <Footer />
    </div>
  );
}
