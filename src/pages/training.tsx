import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { FadeIn } from '@/components/ui/section';
import {
  Laptop,
  Users,
  UserCheck,
  ClipboardCheck,
  TrendingUp,
  Briefcase,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

const PROGRAMMES = [
  {
    title: 'Online Courses & Webinars',
    desc: 'Learn at your own pace with our library of online courses and live webinars — covering everything from CQC regulations to care sector business development.',
    icon: Laptop,
    mode: 'Online',
    tone: 'primary',
    featured: true,
  },
  {
    title: 'In-Person Workshops & Masterclasses',
    desc: 'Join our expert-led workshops for immersive, hands-on learning. Ideal for founders and leadership teams who want to go deeper.',
    icon: Users,
    mode: 'In Person',
    tone: 'secondary',
  },
  {
    title: 'One-to-One Coaching & Mentoring',
    desc: 'Personalised sessions tailored entirely to you — your goals, your gaps, your timeline.',
    icon: UserCheck,
    mode: '1:1',
    tone: 'accent',
  },
  {
    title: 'CQC Readiness & Compliance Training',
    desc: 'Understand exactly what CQC inspectors look for, and how to build a culture of ongoing compliance from day one.',
    icon: ClipboardCheck,
    mode: 'Online + In Person',
    tone: 'primary',
  },
  {
    title: 'Leadership & Management Development',
    desc: 'Develop the skills and mindset your managers need to thrive.',
    icon: TrendingUp,
    mode: 'In Person',
    tone: 'secondary',
  },
  {
    title: 'Care Sector Business Skills',
    desc: 'From marketing to finances — the commercial confidence to grow.',
    icon: Briefcase,
    mode: 'Online',
    tone: 'accent',
  },
];

const TONE_CLASSES: Record<string, { bg: string; text: string; ring: string }> = {
  primary: { bg: 'bg-primary/10', text: 'text-primary', ring: 'group-hover:bg-primary' },
  secondary: { bg: 'bg-secondary/10', text: 'text-secondary', ring: 'group-hover:bg-secondary' },
  accent: { bg: 'bg-accent/10', text: 'text-accent', ring: 'group-hover:bg-accent' },
};

export default function Training() {
  const featured = PROGRAMMES.find((p) => p.featured)!;
  const rest = PROGRAMMES.filter((p) => !p.featured);

  return (
    <>
      <Helmet>
        <title>Professional Care Training | Crystal Management Services</title>
        <meta
          name="description"
          content="CQC readiness, leadership development, and care sector business training — online, in-person, and one-to-one. Designed for aspiring care business owners and their teams."
        />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "serviceType": "Care Sector Training",
              "provider": {
                "@type": "Organization",
                "name": "Crystal Management Services"
              },
              "description": "CQC readiness, leadership development, and care sector business training."
            }
          `}
        </script>
      </Helmet>

      {/* Header — asymmetric, consistent with Home/Consultancy */}
      <section className="bg-secondary/5 pt-20 pb-28 border-b border-border relative overflow-hidden">
        <div className="absolute top-10 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="mb-6 flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-foreground">Training</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <FadeIn>
                <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase text-secondary mb-5">
                  <Sparkles className="w-4 h-4" /> Training
                </span>
                <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-8 leading-[0.95]">
                  Built by <span className="italic text-secondary">Great People.</span>
                </h1>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
                  Great care businesses are built by great people. Our training gives founders and their teams the knowledge, confidence, and skills to lead with excellence.
                </p>
              </FadeIn>
            </div>

            <div className="lg:col-span-4">
              <FadeIn delay={0.2}>
                <div className="bg-white rounded-3xl p-8 border border-border shadow-lg rotate-1">
                  <div className="text-4xl font-serif font-bold text-secondary mb-1">3 Ways</div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    To learn — online, in person, or one-to-one. Whichever suits you best.
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Programmes — bento layout instead of uniform 3-col grid */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Featured card — spans 2 columns on large screens */}
            <FadeIn className="lg:col-span-2 lg:row-span-1">
              <ProgrammeCard programme={featured} large />
            </FadeIn>

            {rest.map((prog, i) => (
              <FadeIn key={prog.title} delay={(i + 1) * 0.08}>
                <ProgrammeCard programme={prog} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — organic shapes matching Home's editorial style */}
      <section className="bg-secondary text-secondary-foreground py-24 md:py-28 relative overflow-hidden">
        <div className="absolute top-1/2 -translate-y-1/2 -left-24 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-serif mb-6">
              Not sure which training is right for you?
            </h2>
            <p className="text-xl text-secondary-foreground/90 mb-10 max-w-2xl mx-auto">
              Book a free discovery call and we will help you find the best path.
            </p>
            <Link
              href="/contact"
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-white px-8 text-lg font-medium text-secondary shadow-lg transition-all hover:scale-105 hover:bg-white/90"
            >
              Book My Free Call
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

function ProgrammeCard({
  programme,
  large = false,
}: {
  programme: (typeof PROGRAMMES)[number];
  large?: boolean;
}) {
  const Icon = programme.icon;
  const tone = TONE_CLASSES[programme.tone];

  return (
    <div
      className={`h-full bg-card border border-card-border rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 group relative overflow-hidden ${
        large ? 'p-10 md:p-12' : 'p-8 md:p-10'
      }`}
    >
      <div className="absolute top-0 right-0 w-40 h-40 bg-border/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 transition-transform group-hover:scale-150" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div
            className={`w-14 h-14 ${tone.bg} rounded-2xl flex items-center justify-center transition-all duration-300 ${tone.ring} group-hover:text-white group-hover:-rotate-6`}
          >
            <Icon className={`w-7 h-7 ${tone.text} group-hover:text-white transition-colors`} strokeWidth={1.75} />
          </div>
          <span className="text-xs font-semibold tracking-widest uppercase text-muted-foreground/60 bg-background px-3 py-1.5 rounded-full border border-border">
            {programme.mode}
          </span>
        </div>

        <h3 className={`font-serif text-foreground mb-4 ${large ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>
          {programme.title}
        </h3>
        <p className={`text-muted-foreground leading-relaxed ${large ? 'text-lg max-w-lg' : ''}`}>
          {programme.desc}
        </p>
      </div>
    </div>
  );
}