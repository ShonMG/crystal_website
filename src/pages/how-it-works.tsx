import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { FadeIn, CallToActionSection } from '@/components/ui/section';

const STEPS = [
  {
    title: 'Free Discovery Call',
    desc: 'Tell us about your vision. We listen, assess where you are, and explain exactly how we can help. No obligation — just an honest conversation.',
  },
  {
    title: 'Your Personalised Plan',
    desc: 'We build a tailored roadmap covering every stage of your journey — consultancy, training, or a combination of both — designed around your goals and timeline.',
  },
  {
    title: 'Expert Support',
    desc: 'Work alongside our specialists at every stage — from CQC registration, training programmes through to policies, staffing, and your first client.',
  },
  {
    title: 'Launch with Confidence',
    desc: 'Open your care business fully registered, fully compliant, and fully prepared to make a real and lasting difference to the people you will serve.',
  },
];

export default function HowItWorks() {
  return (
    <>
      <Helmet>
        <title>How It Works | Crystal Management Services</title>
        <meta
          name="description"
          content="Your step-by-step journey from first idea to a fully registered, compliant care business — with Crystal Management Services by your side."
        />
      </Helmet>

      {/* Header */}
      <section className="pt-20 pb-16 md:pb-24">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-4xl">
          <div className="mb-6 flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-foreground">How It Works</span>
          </div>
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-8">
              Your Journey to a Registered Care Business
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              We have supported hundreds of care founders across the UK. Here is how a typical journey with Crystal Management Services unfolds.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-16 md:py-24 bg-card relative overflow-hidden border-y border-card-border">
        {/* Decorative background line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-primary/20 hidden md:block" />

        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="space-y-16 md:space-y-32">
            {STEPS.map((step, index) => (
              <div key={step.title} className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                {/* Node for desktop */}
                <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-background rounded-full border-4 border-primary items-center justify-center text-primary font-serif font-bold text-xl shadow-md z-10">
                  {index + 1}
                </div>
                
                <FadeIn direction={index % 2 === 0 ? 'right' : 'left'} className="w-full md:w-1/2 text-center md:text-left">
                  <div className="md:hidden w-16 h-16 mx-auto bg-primary text-primary-foreground rounded-full flex items-center justify-center font-serif font-bold text-xl shadow-md mb-6">
                    {index + 1}
                  </div>
                  <div className={`bg-background p-8 md:p-12 rounded-[2rem] border border-border shadow-sm ${index % 2 === 0 ? 'md:mr-8 md:text-right' : 'md:ml-8'}`}>
                    <h3 className="text-2xl md:text-3xl font-serif text-foreground mb-4">
                      {step.title}
                    </h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </FadeIn>
                
                <div className="hidden md:block w-full md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 text-center">
        <FadeIn>
          <h2 className="text-4xl font-serif mb-8">Ready to take the first step?</h2>
          <Link
            href="/contact"
            className="inline-flex h-14 items-center justify-center rounded-full bg-primary px-8 text-lg font-medium text-primary-foreground shadow-lg transition-transform hover:scale-105 hover:bg-primary/90"
          >
            Start Your Journey Today
          </Link>
        </FadeIn>
      </section>
    </>
  );
}