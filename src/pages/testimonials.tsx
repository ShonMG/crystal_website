import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { FadeIn } from '@/components/ui/section';
import { Star, Quote, ArrowRight } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Sarah M.',
    business: 'Sunrise Care Services',
    // TODO: Replace with real testimonial
    quote:
      'Crystal Management Services were with me every step of the way. From my first discovery call to the day CQC registered my business, I never felt alone. I genuinely could not have done it without them.',
    featured: true,
  },
  {
    name: 'James O.',
    business: 'Cornerstone Community Care',
    // TODO: Replace with real testimonial
    quote:
      'The mock inspection alone was worth every penny. When the real CQC visit came, my team and I were so prepared. We passed first time and I know that is down to the coaching and support we received.',
  },
  {
    name: 'Priya N.',
    business: 'Nurture Home Care',
    // TODO: Replace with real testimonial
    quote:
      'The training programmes are exceptional. I came in knowing very little about the business side of running a care company. Now I feel genuinely equipped and confident to lead.',
  },
  {
    name: 'David K.',
    business: 'Clarity Care Solutions',
    // TODO: Replace with real testimonial
    quote:
      'What sets Crystal Management apart is that they genuinely care. Not just about the compliance and paperwork, but about you and the people your business will serve. A fantastic team.',
  },
];

const STATS = [
  { value: '500+', label: 'Founders Supported' },
  { value: 'Outstanding', label: 'CQC Pass Rate' },
  { value: 'UK-Wide', label: 'Coverage' },
];

export default function Testimonials() {
  const featured = TESTIMONIALS.find((t) => t.featured);
  const rest = TESTIMONIALS.filter((t) => !t.featured);

  return (
    <>
      <Helmet>
        <title>Client Testimonials | Crystal Management Services</title>
        <meta
          name="description"
          content="Read what care business founders across the UK say about Crystal Management Services — CQC registration, training, and expert consultancy."
        />
      </Helmet>

      {/* Header */}
      <section className="bg-card pt-20 pb-24 border-b border-card-border text-center relative overflow-hidden">
        <div className="absolute top-10 -left-20 w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 md:px-8 max-w-4xl relative z-10">
          <div className="mb-6 flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-foreground">Testimonials</span>
          </div>
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-8 leading-[0.95]">
              Founders Who <span className="italic text-primary">Took the Leap</span> With Us
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Every care business we support starts with someone brave enough to pursue their vision. Here is what some of our founders have to say.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Testimonials — predictable grid instead of columns-based masonry */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Featured testimonial spans full width, stands apart visually */}
            {featured && (
              <FadeIn className="md:col-span-2">
                <TestimonialCard testimonial={featured} large />
              </FadeIn>
            )}

            {rest.map((testimonial, index) => (
              <FadeIn key={testimonial.name} delay={(index + 1) * 0.08}>
                <TestimonialCard testimonial={testimonial} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Strip — icons removed intentionally, kept clean, added dividers that scale better */}
      <section className="bg-secondary text-secondary-foreground py-20 relative overflow-hidden">
        <div className="absolute top-1/2 -translate-y-1/2 -right-20 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid md:grid-cols-3 gap-10 text-center divide-y md:divide-y-0 md:divide-x divide-secondary-foreground/20">
            {STATS.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.1} className={i > 0 ? 'pt-8 md:pt-0' : ''}>
                <div className="text-4xl md:text-5xl font-serif font-bold mb-2">{stat.value}</div>
                <div className="text-secondary-foreground/80 font-medium">{stat.label}</div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-28 text-center relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
        <FadeIn className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">
            Ready to write your <span className="italic text-primary">own story?</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-md mx-auto">
            Book a free discovery call and take the first step towards your own care business.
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

function TestimonialCard({
  testimonial,
  large = false,
}: {
  testimonial: (typeof TESTIMONIALS)[number];
  large?: boolean;
}) {
  return (
    <div
      className={`h-full bg-card border border-border shadow-sm hover:shadow-lg transition-shadow rounded-[2rem] relative overflow-hidden ${
        large ? 'p-10 md:p-14 grid md:grid-cols-[auto_1fr] gap-8 items-start' : 'p-8 md:p-10'
      }`}
    >
      <Quote
        className={`absolute text-primary/5 pointer-events-none ${large ? 'w-32 h-32 -top-4 -right-4' : 'w-20 h-20 -top-2 -right-2'}`}
        strokeWidth={1}
      />

      {large && (
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold font-serif text-3xl shrink-0 relative z-10">
          {testimonial.name.charAt(0)}
        </div>
      )}

      <div className="relative z-10">
        <div className="flex gap-1 mb-6 text-accent">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-current" />
          ))}
        </div>
        <blockquote className={`font-serif text-foreground leading-relaxed mb-8 ${large ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>
          "{testimonial.quote}"
        </blockquote>
        <div className={`flex items-center gap-4 border-t border-border pt-6 ${large ? '' : ''}`}>
          {!large && (
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold font-serif text-xl shrink-0">
              {testimonial.name.charAt(0)}
            </div>
          )}
          <div>
            <div className="font-serif font-bold text-foreground text-lg">{testimonial.name}</div>
            <div className="text-muted-foreground text-sm">{testimonial.business}</div>
          </div>
        </div>
      </div>
    </div>
  );
}