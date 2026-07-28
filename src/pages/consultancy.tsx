import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { FadeIn, CallToActionSection, SectionHeader } from '@/components/ui/section';

const SERVICES = [
  {
    title: 'CQC Registration Support',
    desc: 'Navigating CQC registration can feel overwhelming. We guide you through every requirement, help you prepare your application, and support you right through to your registered status.',
  },
  {
    title: 'Bespoke Policies & Procedures',
    desc: 'Every care business needs a comprehensive, compliant policy suite. We build yours from scratch — tailored to your service type, your team, and the people you will serve.',
  },
  {
    title: 'Business Planning & Financial Modelling',
    desc: 'A great care business is also a sustainable one. We help you build a robust business plan and financial model that gives you — and potential funders — confidence.',
  },
  {
    title: 'Mock CQC Inspection & Debrief',
    desc: 'Practice makes permanent. Our mock inspections mirror the real CQC experience so that when the day comes, you and your team are ready.',
  },
  {
    title: 'Registered Manager Coaching',
    desc: 'The Registered Manager role is critical and demanding. We provide dedicated coaching to help your RM lead confidently, compliantly, and effectively.',
  },
  {
    title: 'Ongoing Compliance Mentoring',
    desc: 'Registration is just the beginning. We stay with you — supporting your ongoing compliance, keeping you current with regulatory changes, and helping you maintain outstanding standards.',
  },
];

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

      {/* Header */}
      <section className="bg-card pt-20 pb-24 border-b border-card-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[100px] pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="mb-6 flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-foreground">Consultancy</span>
          </div>
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-8">
              Care Business Consultancy
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl leading-relaxed">
              Launching a care business is one of the most rewarding things you can do — and one of the most complex. Our consultancy service puts a dedicated expert by your side for every stage of that journey.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="space-y-16 md:space-y-32">
            {SERVICES.map((service, index) => (
              <FadeIn
                key={service.title}
                direction={index % 2 === 0 ? 'right' : 'left'}
                className={`flex flex-col md:flex-row gap-8 md:gap-16 items-center ${
                  index % 2 !== 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="w-full md:w-1/2">
                  <div className="text-6xl font-serif text-border/40 font-bold mb-4">
                    {(index + 1).toString().padStart(2, '0')}
                  </div>
                  <h3 className="text-3xl font-serif text-foreground mb-4">
                    {service.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                <div className="w-full md:w-1/2 relative">
                  <div className="aspect-[4/3] rounded-[2rem] bg-card border border-border shadow-md overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    {/* TODO: Add specific image per service */}
                    <div className="absolute inset-0 flex items-center justify-center text-primary/20 font-serif text-xl">
                      Service Visual
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CallToActionSection />
    </>
  );
}