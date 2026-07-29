import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { FadeIn, CallToActionSection, SectionHeader } from '@/components/ui/section';
import {
  ClipboardCheck,
  FileText,
  Calculator,
  ClipboardList,
  UserCheck,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const SERVICES = [
  {
    title: 'CQC Registration Support',
    desc: 'Navigating CQC registration can feel overwhelming. We guide you through every requirement, help you prepare your application, and support you right through to your registered status.',
    icon: ClipboardCheck,
    tone: 'primary',
  },
  {
    title: 'Bespoke Policies & Procedures',
    desc: 'Every care business needs a comprehensive, compliant policy suite. We build yours from scratch — tailored to your service type, your team, and the people you will serve.',
    icon: FileText,
    tone: 'secondary',
  },
  {
    title: 'Business Planning & Financial Modelling',
    desc: 'A great care business is also a sustainable one. We help you build a robust business plan and financial model that gives you — and potential funders — confidence.',
    icon: Calculator,
    tone: 'accent',
  },
  {
    title: 'Mock CQC Inspection & Debrief',
    desc: 'Practice makes permanent. Our mock inspections mirror the real CQC experience so that when the day comes, you and your team are ready.',
    icon: ClipboardList,
    tone: 'primary',
  },
  {
    title: 'Registered Manager Coaching',
    desc: 'The Registered Manager role is critical and demanding. We provide dedicated coaching to help your RM lead confidently, compliantly, and effectively.',
    icon: UserCheck,
    tone: 'secondary',
  },
  {
    title: 'Ongoing Compliance Mentoring',
    desc: 'Registration is just the beginning. We stay with you — supporting your ongoing compliance, keeping you current with regulatory changes, and helping you maintain outstanding standards.',
    icon: ShieldCheck,
    tone: 'accent',
  },
];

const TONE_CLASSES: Record<string, { bg: string; text: string; blob: string }> = {
  primary: { bg: 'bg-primary/10', text: 'text-primary', blob: 'bg-primary/20' },
  secondary: { bg: 'bg-secondary/10', text: 'text-secondary', blob: 'bg-secondary/20' },
  accent: { bg: 'bg-accent/10', text: 'text-accent', blob: 'bg-accent/20' },
};

export default function Consultancy() {
  return (
    <>
      <Helmet>
        <title>Care Business Consultancy | Crystal Management Services</title>
        <meta
          name="description"
          content="Expert CQC registration support, bespoke policies, business planning, and compliance mentoring for aspiring care business owners across the UK."
        />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "serviceType": "Care Business Consultancy",
              "provider": {
                "@type": "Organization",
                "name": "Crystal Management Services"
              },
              "description": "Expert CQC registration support, bespoke policies, business planning, and compliance mentoring."
            }
          `}
        </script>
      </Helmet>

      {/* Header — asymmetric, matches homepage hero language */}
      <section className="bg-card pt-20 pb-28 border-b border-card-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-16 left-1/4 w-72 h-72 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="mb-6 flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-foreground">Consultancy</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <FadeIn>
                <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase text-primary mb-5">
                  <Sparkles className="w-4 h-4" /> Consultancy
                </span>
                <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-8 leading-[0.95]">
                  A Dedicated Expert,
                  <br />
                  <span className="italic text-primary">By Your Side.</span>
                </h1>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
                  Launching a care business is one of the most rewarding things you can do — and one of the most complex. We put an expert beside you for every stage of that journey.
                </p>
              </FadeIn>
            </div>

            <div className="lg:col-span-4">
              <FadeIn delay={0.2}>
                <div className="bg-white rounded-3xl p-8 border border-border shadow-lg">
                  <div className="text-4xl font-serif font-bold text-primary mb-1">100%</div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    First-time CQC registration pass rate among founders we've supported.
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="space-y-20 md:space-y-32">
            {SERVICES.slice(0, 3).map((service, index) => (
              <ServiceRow key={service.title} service={service} index={index} />
            ))}

            {/* Mid-page break — interrupts the alternating rhythm */}
            <FadeIn className="py-4">
              <div className="bg-secondary text-secondary-foreground rounded-[2.5rem] p-10 md:p-16 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 text-[180px] font-serif leading-none text-secondary-foreground/5 select-none -translate-x-2 -translate-y-10">
                  "
                </div>
                <p className="text-2xl md:text-3xl font-serif italic leading-relaxed max-w-2xl mx-auto relative">
                  Registration is just the start. We stay with founders long after they open their doors.
                </p>
              </div>
            </FadeIn>

            {SERVICES.slice(3).map((service, index) => (
              <ServiceRow key={service.title} service={service} index={index + 3} />
            ))}
          </div>
        </div>
      </section>

      <CallToActionSection />
    </>
  );
}

function ServiceRow({
  service,
  index,
}: {
  service: (typeof SERVICES)[number];
  index: number;
}) {
  const Icon = service.icon;
  const tone = TONE_CLASSES[service.tone];
  const reversed = index % 2 !== 0;

  return (
    <FadeIn
      direction={reversed ? 'left' : 'right'}
      className={`flex flex-col md:flex-row gap-8 md:gap-16 items-center ${
        reversed ? 'md:flex-row-reverse' : ''
      }`}
    >
      <div className="w-full md:w-1/2">
        <div className="text-6xl font-serif text-border/40 font-bold mb-4">
          {(index + 1).toString().padStart(2, '0')}
        </div>
        <h3 className="text-3xl font-serif text-foreground mb-4">{service.title}</h3>
        <p className="text-lg text-muted-foreground leading-relaxed">{service.desc}</p>
      </div>

      <div className="w-full md:w-1/2 relative">
        <div className="aspect-[4/3] rounded-[2rem] bg-card border border-border shadow-md overflow-hidden relative group flex items-center justify-center">
          {/* Layered organic blobs, unique per service via tone */}
          <div
            className={`absolute w-48 h-48 rounded-full blur-2xl ${tone.blob} opacity-60 transition-transform duration-500 group-hover:scale-125`}
          />
          <div className="absolute inset-6 border border-dashed border-border/60 rounded-[1.5rem] pointer-events-none" />

          <div
            className={`relative z-10 w-24 h-24 rounded-3xl ${tone.bg} flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}
          >
            <Icon className={`w-11 h-11 ${tone.text}`} strokeWidth={1.5} />
          </div>

          <span className="absolute bottom-6 right-6 text-xs font-semibold tracking-widest uppercase text-muted-foreground/70">
            {String(index + 1).padStart(2, '0')} / {String(SERVICES.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </FadeIn>
  );
}