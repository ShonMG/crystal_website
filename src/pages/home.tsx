import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { CheckCircle2, ArrowRight } from 'lucide-react';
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

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-16 overflow-hidden">
        {/* Subtle background blob */}
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="max-w-2xl">
              <FadeIn>
                <h1 className="text-5xl md:text-7xl font-serif text-foreground leading-[1.1] tracking-tight mb-6">
                  Your Care Business Starts Here
                </h1>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                  Crystal Management Services provides expert consultancy and professional training to aspiring care business owners across the UK. From your first idea to your CQC registration and beyond, we are with you every step of the way.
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
                  className="inline-flex h-14 items-center justify-center rounded-full bg-white border border-border px-8 text-base font-medium text-foreground shadow-sm transition-colors hover:bg-card hover:border-primary/20"
                >
                  Explore Our Services
                </Link>
              </FadeIn>
            </div>
            <div className="relative lg:h-[700px] rounded-3xl overflow-hidden shadow-2xl">
              <FadeIn direction="left" delay={0.3} className="h-full w-full">
                <img
                  src={heroBg}
                  alt="A care professional supporting an elderly client in a warm, welcoming home setting"
                  className="absolute inset-0 w-full h-full object-cover"
                  width={900}
                  height={700}
                  loading="eager"
                />
                {/* Subtle warm overlay to blend image with the site palette */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Strip */}
      <section className="bg-secondary text-secondary-foreground py-24 px-4">
        <div className="container mx-auto max-w-5xl text-center">
          <FadeIn>
            <blockquote className="text-2xl md:text-4xl font-serif italic leading-relaxed">
              "We are here to help passionate, driven people turn their vision of running a care business into a registered, compliant, and commercially successful reality. Whether you need expert guidance or professional training, Crystal Management Services has the knowledge, experience, and heart to get you there."
            </blockquote>
          </FadeIn>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeader
            title="How We Support Your Journey"
            subtitle="Comprehensive consultancy and training designed specifically for the care sector."
          />
          
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-stretch">
            {/* Consultancy Card */}
            <FadeIn>
              <div className="group h-full bg-card rounded-[2rem] p-8 md:p-12 border border-card-border shadow-lg transition-shadow hover:shadow-xl relative overflow-hidden flex flex-col">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 transition-transform group-hover:scale-150" />
                <div className="mb-8 relative z-10">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wide uppercase mb-6">
                    Expert guidance from idea to open doors
                  </span>
                  <h3 className="text-3xl md:text-4xl font-serif mb-4 text-foreground">
                    Care Business Consultancy
                  </h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Launching a care business involves navigating CQC registration, complex regulations, business planning, and much more. Our consultancy service gives you a dedicated expert who will guide you through every stage — from your initial vision through to policies, procedures, staffing, and your first clients.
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
                <Link
                  href="/consultancy"
                  className="inline-flex w-fit items-center gap-2 font-semibold text-primary hover:text-primary/80 transition-colors"
                >
                  Find Out More <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </FadeIn>

            {/* Training Card */}
            <FadeIn delay={0.2}>
              <div className="group h-full bg-white rounded-[2rem] p-8 md:p-12 border border-border shadow-md transition-shadow hover:shadow-xl relative overflow-hidden flex flex-col md:mt-12">
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 transition-transform group-hover:scale-150" />
                <div className="mb-8 relative z-10">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-semibold tracking-wide uppercase mb-6">
                    Build the knowledge to lead with confidence
                  </span>
                  <h3 className="text-3xl md:text-4xl font-serif mb-4 text-foreground">
                    Professional Care Training
                  </h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Great care businesses are built on great knowledge. Our professional training programmes are designed for aspiring care business owners and their teams — delivered online, in person, and through one-to-one coaching sessions so you can learn in the way that suits you best.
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
                <Link
                  href="/training"
                  className="inline-flex w-fit items-center gap-2 font-semibold text-secondary hover:text-secondary/80 transition-colors"
                >
                  Explore Training <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* How It Works Preview */}
      <section className="bg-card py-24 md:py-32 border-y border-card-border">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeader title="Your Journey With Us" />
          
          <div className="grid md:grid-cols-4 gap-8 mb-16 relative">
            <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-[2px] bg-border z-0" />
            
            {[
              { num: '1', title: 'Free Discovery Call', desc: 'We listen to your vision.' },
              { num: '2', title: 'Your Personalised Plan', desc: 'A roadmap tailored to you.' },
              { num: '3', title: 'Expert Support', desc: 'Side-by-side guidance.' },
              { num: '4', title: 'Launch with Confidence', desc: 'Open doors compliant.' },
            ].map((step, i) => (
              <FadeIn key={step.num} delay={i * 0.1} className="relative z-10 text-center">
                <div className="w-24 h-24 mx-auto bg-background border-4 border-card rounded-full flex items-center justify-center shadow-lg mb-6 text-2xl font-serif font-bold text-primary">
                  {step.num}
                </div>
                <h4 className="text-xl font-serif font-semibold mb-2">{step.title}</h4>
                <p className="text-muted-foreground">{step.desc}</p>
              </FadeIn>
            ))}
          </div>
          
          <div className="text-center">
            <Link
              href="/how-it-works"
              className="inline-flex h-12 items-center justify-center rounded-full border border-primary text-primary px-8 font-medium transition-colors hover:bg-primary/5"
            >
              See Your Full Journey
            </Link>
          </div>
        </div>
      </section>

      {/* Why Us Preview */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5">
              <FadeIn>
                <h2 className="text-3xl md:text-5xl font-serif mb-6 leading-tight">
                  Why Founders Choose Crystal Management Services
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  We bring more than just paperwork. We bring sector-specific expertise, deep operational experience, and a genuine commitment to your success.
                </p>
                <Link
                  href="/why-us"
                  className="inline-flex h-12 items-center gap-2 border-b-2 border-primary text-primary font-semibold hover:text-primary/80 transition-colors"
                >
                  All the reasons why <ArrowRight className="w-5 h-5" />
                </Link>
              </FadeIn>
            </div>
            
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-8">
              {[
                { title: 'Sector Specialists', desc: 'We live and breathe care regulations. It is all we do.' },
                { title: 'End-to-End Support', desc: 'From idea to open doors, we are by your side.' },
                { title: 'Real People, Real Care', desc: 'We care deeply about your success and the people you serve.' },
              ].map((reason, i) => (
                <FadeIn key={reason.title} delay={i * 0.1}>
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-border h-full">
                    <h4 className="text-xl font-serif font-bold text-foreground mb-3">{reason.title}</h4>
                    <p className="text-muted-foreground">{reason.desc}</p>
                  </div>
                </FadeIn>
              ))}
              <div className="bg-transparent border-2 border-dashed border-border rounded-3xl p-8 flex items-center justify-center">
                 <span className="text-muted-foreground font-medium text-center">Plus flexible training,<br/>proven track records & more.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CallToActionSection />
    </>
  );
}