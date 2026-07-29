import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/consultancy', label: 'Consultancy' },
  { href: '/training', label: 'Training' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/why-us', label: 'Why Us' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/blog', label: 'Blog' },
];

export function Header() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on navigation
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-background/90 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group z-50 relative">
          {/*
            ── LOGO PLACEHOLDER ───────────────────────────────────────────────
            Replace the div below with your real logo:
              <img
                src="/logo.svg"
                alt="Crystal Management Services"
                width={44}
                height={44}
                className="h-11 w-auto object-contain"
              />
            ── END PLACEHOLDER ────────────────────────────────────────────────
          */}
          <div
            aria-hidden="true"
            className="relative h-12 w-12 shrink-0 rounded-2xl bg-primary flex items-center justify-center shadow-md transition-all duration-300 group-hover:rounded-[40%] group-hover:shadow-lg group-hover:-rotate-3"
            title="Logo placeholder — replace with your actual logo"
          >
            <span className="font-serif text-primary-foreground text-base font-bold leading-none select-none">
              CMS
            </span>
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-accent border-2 border-background" />
          </div>

          <div className="flex flex-col">
            <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary leading-tight">
              Crystal Management
            </span>
            <span className="text-xs text-muted-foreground font-sans tracking-wide">
              Care Business Consultancy &amp; Training
            </span>
          </div>
        </Link>

        {/* Desktop Nav — animated underline instead of plain color swap */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-foreground/80 hover:text-primary transition-colors py-1 group/link"
              >
                <span className={isActive ? 'text-primary' : ''}>{link.label}</span>
                <span
                  className={`absolute left-0 -bottom-0.5 h-[2px] bg-primary rounded-full transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover/link:w-full'
                  }`}
                />
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-6 py-2 text-sm font-medium text-primary-foreground shadow-[var(--shadow-sm)] transition-all hover:bg-primary/90 hover:shadow-[var(--shadow-md)] hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Book Your Free Discovery Call
          </Link>
        </nav>

        {/* Mobile Toggle — animated icon morph instead of instant swap */}
        <button
          className="lg:hidden relative z-50 p-2 -mr-2 text-foreground w-9 h-9 flex items-center justify-center"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          <AnimatePresence mode="wait" initial={false}>
            {mobileMenuOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="absolute"
              >
                <X size={24} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="absolute"
              >
                <Menu size={24} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile Menu — staggered link entrance + organic background accent */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl flex flex-col pt-24 px-6 pb-6 overflow-y-auto lg:hidden"
          >
            <div className="absolute top-1/3 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

            <nav className="flex flex-col gap-2 items-center relative">
              {NAV_LINKS.map((link, i) => {
                const isActive = location === link.href;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.05 + i * 0.05 }}
                    className="w-full text-center"
                  >
                    <Link
                      href={link.href}
                      className={`inline-block py-3 text-2xl font-serif transition-colors ${
                        isActive ? 'text-primary italic' : 'text-foreground'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.05 + NAV_LINKS.length * 0.05 }}
                className="w-full flex flex-col items-center"
              >
                <div className="w-12 h-px bg-border my-4" />
                <Link
                  href="/contact"
                  className="w-full text-center inline-flex h-14 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-md transition-colors hover:bg-primary/90"
                >
                  Book Your Free Discovery Call
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}