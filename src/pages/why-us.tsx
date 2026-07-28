import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { FadeIn, CallToActionSection, SectionHeader } from '@/components/ui/section';

const REASONS = [
  {
    title: 'Sector Specialists',
    desc: 'We live and breathe care sector regulations, CQC compliance, and care business development. This is not a sideline — it is everything we do.',
  },
  {
    title: 'End-to-End Support',
    desc: 'From your very first idea through registration, launch, and beyond — we are with you for the whole journey, not just the parts that suit us.',
  },
  {
    title: 'Flexible Training',
    desc: 'Online, in person, or one-to-one — our training is designed to fit around you. Learn in the way that works best for you and your team.',
  },
  {
    title: 'Proven Track Record',
    desc: 'We have supported hundreds of care business founders across the UK. Our outstanding CQC first-time pass rate speaks for itself.',
  },
  {
    title: 'Real People, Real Care',
    desc: 'We are not a faceless agency. We are a team of specialists who genuinely care about your success — and about the people your business will serve.',
  },
  {
    title: 'Transparent Pricing',
    desc: 'Clear packages, no hidden costs, and flexible payment options. You will always know exactly what you are getting and what it costs.',
  },
];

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

      {/* Header */}
      <section className="bg-primary text-primary-foreground pt-20 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center max-w-4xl">
          <div className="mb-6 flex items-center justify-center gap-2 text-sm font-medium text-primary-foreground/80">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">Why Us</span>
          </div>
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">
              Why Founders Choose Crystal Management Services
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-xl md:text-2xl text-primary-foreground/90 leading-relaxed">
              There are many consultancies. Here is why founders across the UK choose us.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Reasons Grid */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
            {REASONS.map((reason, index) => (
              <FadeIn
                key={reason.title}
                delay={index * 0.1}
                className={`p-8 md:p-12 bg-card border border-card-border rounded-[2rem] shadow-sm relative ${
                  index % 2 !== 0 ? 'md:mt-16' : ''
                }`}
              >
                <div className="absolute -top-6 -left-6 text-8xl font-serif text-primary/10 font-bold pointer-events-none select-none">
                  {(index + 1).toString().padStart(2, '0')}
                </div>
                <h3 className="text-2xl font-serif text-foreground mb-4 relative z-10">
                  {reason.title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed relative z-10">
                  {reason.desc}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CallToActionSection />
    </>
  );
}