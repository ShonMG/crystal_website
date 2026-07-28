import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { FadeIn, CallToActionSection } from '@/components/ui/section';
import { Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Sarah M.',
    business: 'Sunrise Care Services',
    quote: 'Crystal Management Services were with me every step of the way. From my first discovery call to the day CQC registered my business, I never felt alone. I genuinely could not have done it without them. {/* TODO: Replace with real testimonial */}',
  },
  {
    name: 'James O.',
    business: 'Cornerstone Community Care',
    quote: 'The mock inspection alone was worth every penny. When the real CQC visit came, my team and I were so prepared. We passed first time and I know that is down to the coaching and support we received. {/* TODO: Replace with real testimonial */}',
  },
  {
    name: 'Priya N.',
    business: 'Nurture Home Care',
    quote: 'The training programmes are exceptional. I came in knowing very little about the business side of running a care company. Now I feel genuinely equipped and confident to lead. {/* TODO: Replace with real testimonial */}',
  },
  {
    name: 'David K.',
    business: 'Clarity Care Solutions',
    quote: 'What sets Crystal Management apart is that they genuinely care. Not just about the compliance and paperwork, but about you and the people your business will serve. A fantastic team. {/* TODO: Replace with real testimonial */}',
  },
];

export default function Testimonials() {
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
      <section className="bg-card pt-20 pb-24 border-b border-card-border text-center">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <div className="mb-6 flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-foreground">Testimonials</span>
          </div>
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-8">
              Founders Who Took the Leap With Us
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Every care business we support starts with someone brave enough to pursue their vision. Here is what some of our founders have to say.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Testimonials Masonry */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="columns-1 md:columns-2 gap-8 space-y-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <FadeIn key={testimonial.name} delay={index * 0.1} className="break-inside-avoid">
                <div className="bg-card p-8 md:p-10 rounded-[2rem] border border-border shadow-sm">
                  <div className="flex gap-1 mb-6 text-accent">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-xl md:text-2xl font-serif text-foreground leading-relaxed mb-8">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center gap-4 border-t border-border pt-6">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold font-serif text-xl">
                      {/* TODO: Replace with founder photo */}
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-serif font-bold text-foreground text-lg">
                        {testimonial.name}
                      </div>
                      <div className="text-muted-foreground text-sm">
                        {testimonial.business}
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-secondary text-secondary-foreground py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-secondary-foreground/20">
            <FadeIn delay={0}>
              <div className="text-4xl md:text-5xl font-serif font-bold mb-2">500+</div>
              <div className="text-secondary-foreground/80 font-medium">Founders Supported</div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="text-4xl md:text-5xl font-serif font-bold mb-2 pt-8 md:pt-0">Outstanding</div>
              <div className="text-secondary-foreground/80 font-medium">CQC Pass Rate</div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="text-4xl md:text-5xl font-serif font-bold mb-2 pt-8 md:pt-0">UK-Wide</div>
              <div className="text-secondary-foreground/80 font-medium">Coverage</div>
            </FadeIn>
          </div>
        </div>
      </section>

      <CallToActionSection />
    </>
  );
}