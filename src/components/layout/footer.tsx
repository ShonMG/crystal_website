import { Link } from 'wouter';
import { Linkedin, Facebook, Instagram } from 'lucide-react';

const FOOTER_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/consultancy', label: 'Consultancy' },
  { href: '/training', label: 'Training' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/why-us', label: 'Why Us' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-card-border pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          <div className="md:col-span-5 lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              {/*
                ── LOGO PLACEHOLDER ─────────────────────────────────────────────
                Replace the div below with your real logo:
                  <img
                    src="/logo.svg"
                    alt="Crystal Management Services"
                    width={40}
                    height={40}
                    className="h-10 w-auto object-contain"
                  />
                ── END PLACEHOLDER ──────────────────────────────────────────────
              */}
              <div
                aria-hidden="true"
                className="h-10 w-10 shrink-0 rounded-xl bg-primary flex items-center justify-center shadow-sm"
                title="Logo placeholder — replace with your actual logo"
              >
                <span className="font-serif text-primary-foreground text-sm font-bold leading-none select-none">
                  CMS
                </span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-foreground leading-tight">
                Crystal Management Services
              </h3>
            </div>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Helping passionate people build care businesses that change lives.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground hover:text-primary transition-colors border border-border shadow-sm hover:shadow-md">
                <Linkedin size={18} />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground hover:text-primary transition-colors border border-border shadow-sm hover:shadow-md">
                <Facebook size={18} />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground hover:text-primary transition-colors border border-border shadow-sm hover:shadow-md">
                <Instagram size={18} />
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 lg:col-span-4">
            <h4 className="font-serif text-lg font-semibold mb-4 text-foreground">Navigation</h4>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-4">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-4">
            <h4 className="font-serif text-lg font-semibold mb-4 text-foreground">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:hello@crystalmanagement.co.uk" className="text-muted-foreground hover:text-primary transition-colors text-sm block">
                  hello@crystalmanagement.co.uk
                </a>
              </li>
              <li>
                <a href="tel:08000000000" className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium block">
                  0800 000 0000
                </a>
              </li>
              <li className="text-muted-foreground text-sm pt-2">
                Providing expert support across the UK.
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 Crystal Management Services. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}