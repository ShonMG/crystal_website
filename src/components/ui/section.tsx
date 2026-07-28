import { motion } from 'framer-motion';

export function FadeIn({
  children,
  delay = 0,
  className = '',
  direction = 'up',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}) {
  const directionOffset = {
    up: { y: 30, x: 0 },
    down: { y: -30, x: 0 },
    left: { x: 30, y: 0 },
    right: { x: -30, y: 0 },
    none: { x: 0, y: 0 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directionOffset[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  title,
  subtitle,
  align = 'center',
  className = '',
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <div className={`mb-12 md:mb-20 ${align === 'center' ? 'text-center mx-auto' : ''} ${className}`}>
      <FadeIn>
        <h2 className="text-3xl md:text-5xl font-serif text-foreground leading-tight mb-4">
          {title}
        </h2>
      </FadeIn>
      {subtitle && (
        <FadeIn delay={0.1}>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mt-4 font-sans leading-relaxed">
            {subtitle}
          </p>
        </FadeIn>
      )}
    </div>
  );
}

export function CallToActionSection() {
  return (
    <section className="bg-primary py-24 md:py-32 relative overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <FadeIn>
          <h2 className="text-4xl md:text-6xl font-serif text-primary-foreground mb-6 max-w-4xl mx-auto leading-tight">
            Ready to Build the Care Business You Have Always Envisioned?
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
            Book your free 30-minute discovery call. No obligation — just honest, expert guidance.
          </p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <a
            href="/contact"
            className="inline-flex h-14 items-center justify-center rounded-full bg-background px-8 text-lg font-medium text-foreground shadow-lg transition-transform hover:scale-105 hover:shadow-xl focus-visible:outline-none"
          >
            Book My Free Call
          </a>
        </FadeIn>
      </div>
    </section>
  );
}