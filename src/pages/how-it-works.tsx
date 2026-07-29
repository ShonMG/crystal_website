import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { FadeIn } from '@/components/ui/section';
import { PhoneCall, MapPinned, Users2, Rocket, Sparkles, ArrowRight } from 'lucide-react';

const STEPS = [
  {
    title: 'Free Discovery Call',
    desc: 'Tell us about your vision. We listen, assess where you are, and explain exactly how we can help. No obligation — just an honest conversation.',
    icon: PhoneCall,
    tone: 'primary',
  },
  {
    title: 'Your Personalised Plan',
    desc: 'We build a tailored roadmap covering every stage of your journey — consultancy, training, or a combination of both — designed around your goals and timeline.',
    icon: MapPinned,
    tone: 'secondary',
  },
  {
    title: 'Expert Support',
    desc: 'Work alongside our specialists at every stage — from CQC registration, training programmes through to policies, staffing, and your first client.',
    icon: Users2,
    tone: 'accent',
  },
  {
    title: 'Launch with Confidence',
    desc: 'Open your care business fully registered, fully compliant, and fully prepared to make a real and lasting difference to the people you will serve.',
    icon: Rocket,
    tone: 'primary',
  },
];

const TONE_CLASSES: Record<string, { bg: string; text: string; border: string }> = {
  primary: { bg: 'bg-primary', text: 'text-primary', border: 'border-primary' },
  secondary: { bg: 'bg-secondary', text: 'text-secondary', border: 'border-secondary' },
  accent: { bg: 'bg-accent', text: 'text-accent', border: 'border-accent' },
};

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

      {/* Header — asymmetric, matches site-wide language */}
      <section className="pt-20 pb-16 md:pb-24 relative overflow-hidden">
        <div className="absolute top-10 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 md:px-8 max-w-4xl relative z-10 text-center">
          <div className="mb-6 flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-foreground">How It Works</span>
          </div>
          <FadeIn>
            <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase text-primary mb-5">
              <Sparkles className="w-4 h-4" /> The Process
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-8 leading-[0.95]">
              Your Journey to a <span className="italic text-primary">Registered</span> Care Business
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              We have supported hundreds of care founders across the UK. Here is how a typical journey with Crystal Management Services unfolds.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Journey Timeline — icons + color variation instead of monochrome numbers */}
      <section className="py-16 md:py-24 bg-card relative overflow-hidden border-y border-card-border">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-secondary/40 to-accent/40 hidden md:block" />

        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="space-y-16 md:space-y-32">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              const tone = TONE_CLASSES[step.tone];
              const reversed = index % 2 !== 0;

              return (
                <div
                  key={step.title}
                  className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 ${reversed ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Node for desktop — icon instead of plain number */}
                  <div
                    className={`hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-background rounded-full border-4 ${tone.border} items-center justify-center shadow-md z-10`}
                  >
                    <Icon className={`w-8 h-8 ${tone.text}`} strokeWidth={1.75} />
                  </div>

                  <FadeIn direction={reversed ? 'left' : 'right'} className="w-full md:w-1/2 text-center md:text-left">
                    <div className={`md:hidden w-16 h-16 mx-auto ${tone.bg} text-white rounded-full flex items-center justify-center shadow-md mb-6`}>
                      <Icon className="w-7 h-7" strokeWidth={1.75} />
                    </div>
                    <div
                      className={`bg-background p-8 md:p-12 rounded-[2rem] border border-border shadow-sm relative overflow-hidden ${
                        reversed ? 'md:ml-8' : 'md:mr-8 md:text-right'
                      }`}
                    >
                      <span
                        className={`text-7xl font-serif font-bold ${tone.text} opacity-10 absolute top-4 ${
                          reversed ? 'left-6' : 'right-6'
                        } select-none pointer-events-none`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-serif text-foreground mb-4 relative">
                        {step.title}
                      </h3>
                      <p className="text-lg text-muted-foreground leading-relaxed relative">
                        {step.desc}
                      </p>
                    </div>
                  </FadeIn>

                  <div className="hidden md:block w-full md:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA — editorial style matching Home/Consultancy/Training */}
      <section className="py-24 md:py-28 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/3 w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
        <FadeIn className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">
            Ready to take the <span className="italic text-primary">first step?</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-md mx-auto">
            Book your free discovery call — no obligation, just honest guidance.
          </p>
          <Link
            href="/contact"
            className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-8 text-lg font-medium text-primary-foreground shadow-lg transition-all hover:scale-105 hover:bg-primary/90"
          >
            Start Your Journey Today
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </FadeIn>
      </section>
    </>
  );
}