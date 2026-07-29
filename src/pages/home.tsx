import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { FadeIn, CallToActionSection, SectionHeader } from '@/components/ui/section';
import heroBg from '@assets/generated_images/hero-bg.jpg';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Crystal Management Services | Care Business Consultancy & Training UK</title>
        <meta
          name="description"
          content="Expert support for aspiring care business owners across the UK. CQC registration, compliance, and professional training — from first idea to open doors."
        />
      </Helmet>

      {/* Hero Section — asymmetric, image bleeds off-grid instead of sitting in a neat box */}
      <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
        {/* Organic background shapes — layered, not a single centered blob */}
        <div className="absolute -top-20 -right-40 w-[700px] h-[700px] bg-accent/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-[10%] w-[300px] h-[300px] bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
        <svg className="absolute top-32 left-8 w-16 h-16 text-accent/30 pointer-events-none hidden lg:block" viewBox="0 0 100 100" fill="none">
          <path d="M50 5 C 70 5, 95 30, 95 50 C 95 70, 70 95, 50 95 C 30 95, 5 70, 5 50 C 5 30, 30 5, 50 5 Z" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        </svg>

        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 lg:pr-8">
              <FadeIn>
                <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase text-primary mb-6">
                  <Sparkles className="w-4 h-4" /> Care Business Specialists · UK Wide
                </span>
                <h1 className="text-5xl md:text-7xl font-serif text-foreground leading-[0.95] tracking-tight mb-6">
                  Your Care
                  <br />
                  Business
                  <br />
                  <span className="italic text-primary">Starts Here.</span>
                </h1>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-md">
                  Expert consultancy and professional training for aspiring care business owners. From your first idea to CQC registration and beyond — we walk every step with you.
                </p>
              </FadeIn>
              <FadeIn delay={0.2} className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex h-14 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-lg transition-transform hover:scale-105 hover:bg-primary/90"
                >
                  Book Your Free Discovery Call
                </Link>
                <Link
                  href="/consultancy"
                  className="inline-flex h-14 items-center justify-center rounded-full border border-border px-8 text-base font-medium text-foreground transition-colors hover:bg-card hover:border-primary/20"
                >
                  Explore Our Services
                </Link>
              </FadeIn>
            </div>

            {/* Image bleeds past the container edge and sits offset, not centered/boxed */}
            <div className="lg:col-span-6 relative">
              <FadeIn direction="left" delay={0.3}>
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl lg:-mr-8 xl:-mr-16 aspect-[4/5] lg:aspect-[3/4]">
                  <img
                    src={heroBg}
                    alt="A care professional supporting an elderly client in a warm, welcoming home setting"
                    className="absolute inset-0 w-full h-full object-cover"
                    width={900}
                    height={1100}
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
                </div>
                {/* Floating stat card, breaks the image's rectangle */}
                <div className="hidden md:block absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-[220px] border border-border">
                  <div className="text-3xl font-serif font-bold text-primary mb-1">100%</div>
                  <div className="text-sm text-muted-foreground leading-snug">First-time CQC registration pass rate for our founders</div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Strip — oversized editorial pull-quote, not a centered box */}
      <section className="bg-secondary text-secondary-foreground py-28 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 text-[240px] font-serif leading-none text-secondary-foreground/5 select-none -translate-x-4 -translate-y-16">"</div>
        <div className="container mx-auto max-w-4xl relative">
          <FadeIn>
            <blockquote className="text-3xl md:text-5xl font-serif italic leading-[1.2]">
              We help passionate, driven people turn their vision of running a care business into a registered, compliant, commercially successful reality.
            </blockquote>
            <div className="mt-8 flex items-center gap-4">
              <div className="w-12 h-[2px] bg-secondary-foreground/40" />
              <span className="text-sm tracking-widest uppercase font-medium text-secondary-foreground/70">Crystal Management Services</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Services Section — staggered offset instead of two matching boxes */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeader
            title="How We Support Your Journey"
            subtitle="Comprehensive consultancy and training designed specifically for the care sector."
          />

          <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start">
            <FadeIn>
              <div className="group h-full bg-card rounded-[2rem] p-8 md:p-12 border border-card-border shadow-lg transition-shadow hover:shadow-xl relative overflow-hidden flex flex-col">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 transition-transform group-hover:scale-150" />
                <div className="mb-8 relative z-10">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wide uppercase mb-6">
                    Expert guidance from idea to open doors
                  </span>
                  <h3 className="text-3xl md:text-4xl font-serif mb-4 text-foreground">Care Business Consultancy</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Launching a care business involves navigating CQC registration, complex regulations, and business planning. Our consultancy gives you a dedicated expert at every stage.
                  </p>
                </div>
                <ul className="space-y-4 mb-10 flex-1 relative z-10">
                  {[
                    'CQC registration support',
                    'Bespoke policies and procedures',
                    'Business planning and financial modelling',
                    'Mock CQC inspection and debrief',
                    'Registered Manager coaching',
                    'Ongoing compliance mentoring',
                  ].map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                      <span className="text-foreground font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/consultancy" className="inline-flex w-fit items-center gap-2 font-semibold text-primary hover:text-primary/80 transition-colors">
                  Find Out More <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </FadeIn>

            {/* Offset downward on desktop — breaks the mirrored-card symmetry */}
            <FadeIn delay={0.2} className="md:mt-16">
              <div className="group h-full bg-white rounded-[2rem] p-8 md:p-12 border border-border shadow-md transition-shadow hover:shadow-xl relative overflow-hidden flex flex-col">
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 transition-transform group-hover:scale-150" />
                <div className="mb-8 relative z-10">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-semibold tracking-wide uppercase mb-6">
                    Build the knowledge to lead with confidence
                  </span>
                  <h3 className="text-3xl md:text-4xl font-serif mb-4 text-foreground">Professional Care Training</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Delivered online, in person, and through one-to-one coaching — designed for aspiring care business owners and their teams.
                  </p>
                </div>
                <ul className="space-y-4 mb-10 flex-1 relative z-10">
                  {[
                    'Online courses and webinars',
                    'In-person workshops and masterclasses',
                    'One-to-one coaching and mentoring',
                    'CQC readiness and compliance training',
                    'Leadership and management development',
                    'Care sector business skills programmes',
                  ].map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                      <span className="text-foreground font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/training" className="inline-flex w-fit items-center gap-2 font-semibold text-secondary hover:text-secondary/80 transition-colors">
                  Explore Training <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* How It Works — diagonal stair-step flow instead of a flat 4-column row */}
      <section className="bg-card py-24 md:py-32 border-y border-card-border overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeader title="Your Journey With Us" />

          <div className="max-w-4xl mx-auto space-y-6 md:space-y-0">
            {[
              { num: '01', title: 'Free Discovery Call', desc: 'Tell us about your vision. We listen, and explain exactly how we can help.' },
              { num: '02', title: 'Your Personalised Plan', desc: 'A roadmap tailored to your goals, timeline, and stage of the journey.' },
              { num: '03', title: 'Expert Support', desc: 'Work alongside our specialists through registration, training, and launch.' },
              { num: '04', title: 'Launch with Confidence', desc: 'Open your care business fully registered, compliant, and ready.' },
            ].map((step, i) => (
              <FadeIn
                key={step.num}
                delay={i * 0.1}
                className={`flex items-start gap-6 md:gap-10 py-6 md:py-8 ${i % 2 === 1 ? 'md:ml-16 lg:ml-28' : ''}`}
              >
                <span className="text-6xl md:text-7xl font-serif font-bold text-primary/15 leading-none shrink-0">
                  {step.num}
                </span>
                <div className="pt-2">
                  <h4 className="text-2xl font-serif font-semibold mb-2">{step.title}</h4>
                  <p className="text-muted-foreground text-lg max-w-md">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              href="/how-it-works"
              className="inline-flex h-12 items-center justify-center rounded-full border border-primary text-primary px-8 font-medium transition-colors hover:bg-primary/5"
            >
              See Your Full Journey
            </Link>
          </div>
        </div>
      </section>

      {/* Why Us — kept the asymmetric 5/7 split, added rotation + varied card sizes */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5">
              <FadeIn>
                <h2 className="text-3xl md:text-5xl font-serif mb-6 leading-tight">
                  Why Founders Choose <span className="italic text-primary">Crystal</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  We bring more than paperwork. We bring sector-specific expertise, deep operational experience, and a genuine commitment to your success.
                </p>
                <Link href="/why-us" className="inline-flex h-12 items-center gap-2 border-b-2 border-primary text-primary font-semibold hover:text-primary/80 transition-colors">
                  All the reasons why <ArrowRight className="w-5 h-5" />
                </Link>
              </FadeIn>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
              {[
                { title: 'Sector Specialists', desc: 'We live and breathe care regulations. It is all we do.', rotate: '-rotate-1' },
                { title: 'End-to-End Support', desc: 'From idea to open doors, we are by your side.', rotate: 'rotate-1' },
                { title: 'Real People, Real Care', desc: 'We care deeply about your success and the people you serve.', rotate: 'rotate-1' },
              ].map((reason, i) => (
                <FadeIn key={reason.title} delay={i * 0.1}>
                  <div className={`bg-white p-8 rounded-3xl shadow-sm border border-border h-full transition-transform hover:${reason.rotate} hover:scale-[1.02]`}>
                    <h4 className="text-xl font-serif font-bold text-foreground mb-3">{reason.title}</h4>
                    <p className="text-muted-foreground">{reason.desc}</p>
                  </div>
                </FadeIn>
              ))}
              <div className="bg-primary/5 border-2 border-dashed border-primary/20 rounded-3xl p-8 flex items-center justify-center rotate-1">
                <span className="text-primary/70 font-serif italic text-lg text-center">
                  Plus flexible training & proven track records
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CallToActionSection />
    </>
  );
}