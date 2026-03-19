import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PageHeroProps {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  badge?: string;
  children?: ReactNode;
}

export function PageHero({ title, subtitle, image, imageAlt, badge, children }: PageHeroProps) {
  return (
    <section className="relative h-[50vh] min-h-[400px] w-full overflow-hidden -mt-[88px]">
      <div className="absolute inset-0">
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/10" />
      </div>
      <div className="relative z-10 h-full flex items-end pb-16 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {badge && (
              <span className="inline-block text-sm font-semibold text-white/80 uppercase tracking-wider mb-3">
                {badge}
              </span>
            )}
            <div className="w-20 h-[2px] bg-primary mb-6" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-4">
              {title}
            </h1>
            <p className="text-xl text-white/80 max-w-2xl">{subtitle}</p>
            {children}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
