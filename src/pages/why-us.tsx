import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { FadeIn } from '@/components/ui/section';
import {
  ShieldCheck,
  Route,
  SlidersHorizontal,
  TrendingUp,
  HeartHandshake,
  Wallet,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

const REASONS = [
  {
    title: 'Sector Specialists',
    desc: 'We live and breathe care sector regulations, CQC compliance, and care business development. This is not a sideline — it is everything we do.',
    icon: ShieldCheck,
    tone: 'primary',
  },
  {
    title: 'End-to-End Support',
    desc: 'From your very first idea through registration, launch, and beyond — we are with you for the whole journey, not just the parts that suit us.',
    icon: Route,
    tone: 'secondary',
  },
  {
    title: 'Flexible Training',
    desc: 'Online, in person, or one-to-one — our training is designed to fit around you. Learn in the way that works best for you and your team.',
    icon: SlidersHorizontal,
    tone: 'accent',
  },
  {
    title: 'Proven Track Record',
    desc: 'We have supported hundreds of care business founders across the UK. Our outstanding CQC first-time pass rate speaks for itself.',
    icon: TrendingUp,
    tone: 'primary',
  },
  {
    title: 'Real People, Real Care',
    desc: 'We are not a faceless agency. We are a team of specialists who genuinely care about your success — and about the people your business will serve.',
    icon: HeartHandshake,
    tone: 'secondary',
  },
  {
    title: 'Transparent Pricing',
    desc: 'Clear packages, no hidden costs, and flexible payment options. You will always know exactly what you are getting and what it costs.',
    icon: Wallet,
    tone: 'accent',
  },
];

const TONE_CLASSES: Record<string, { bg: string; text: string }> = {
  primary: { bg: 'bg-primary/10', text: 'text-primary' },
  secondary: { bg: 'bg-secondary/10', text: 'text-secondary' },
  accent: { bg: 'bg-accent/10', text: 'text-accent' },
};

export default function WhyUs() {
  return (
    <>
      <Helmet>
        <title>Why Choose Crystal Management Services | Care Business Experts</title>
        <meta
          name="description"
          content="Discover why hundreds of care founders across the UK trust Crystal Management Services for CQC registration, compliance, and professional training."
        />
      </Helmet>

      {/* Header — self-contained SVG dot pattern instead of an external texture URL */}
      <section className="bg-primary text-primary-foreground pt-20 pb-28 relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-[0.08] pointer-events-none" aria-hidden="true">
          <pattern id="why-us-dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" fill="currentColor" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#why-us-dots)" />
        </svg>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center max-w-4xl">
          <div className="mb-6 flex items-center justify-center gap-2 text-sm font-medium text-primary-foreground/80">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">Why Us</span>
          </div>
          <FadeIn>
            <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase text-white/80 mb-5">
              <Sparkles className="w-4 h-4" /> Why Us
            </span>
            <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-[0.95]">
              Why Founders Choose <span className="italic">Crystal</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-xl md:text-2xl text-primary-foreground/90 leading-relaxed">
              There are many consultancies. Here is why founders across the UK choose us.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Reasons Grid — icons + tone variation, kept the offset stagger */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
            {REASONS.map((reason, index) => {
              const Icon = reason.icon;
              const tone = TONE_CLASSES[reason.tone];
              return (
                <FadeIn
                  key={reason.title}
                  delay={index * 0.1}
                  className={`group p-8 md:p-12 bg-card border border-card-border rounded-[2rem] shadow-sm hover:shadow-lg transition-shadow relative overflow-hidden ${
                    index % 2 !== 0 ? 'md:mt-16' : ''
                  }`}
                >
                  <div className="absolute -top-6 -left-6 text-8xl font-serif text-primary/[0.06] font-bold pointer-events-none select-none">
                    {(index + 1).toString().padStart(2, '0')}
                  </div>

                  <div
                    className={`relative z-10 w-14 h-14 rounded-2xl ${tone.bg} flex items-center justify-center mb-6 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}
                  >
                    <Icon className={`w-7 h-7 ${tone.text}`} strokeWidth={1.75} />
                  </div>

                  <h3 className="text-2xl font-serif text-foreground mb-4 relative z-10">
                    {reason.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed relative z-10">
                    {reason.desc}
                  </p>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA — editorial style, consistent with the rest of the site */}
      <section className="py-24 md:py-28 text-center relative overflow-hidden bg-card border-t border-card-border">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <FadeIn className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">
            See it for <span className="italic text-primary">yourself.</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-md mx-auto">
            Book a free discovery call and find out how we can help you.
          </p>
          <Link
            href="/contact"
            className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-8 text-lg font-medium text-primary-foreground shadow-lg transition-all hover:scale-105 hover:bg-primary/90"
          >
            Book Your Free Discovery Call
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </FadeIn>
      </section>
    </>
  );
}