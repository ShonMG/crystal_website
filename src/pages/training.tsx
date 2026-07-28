import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { FadeIn, CallToActionSection } from '@/components/ui/section';

const PROGRAMMES = [
  {
    title: 'Online Courses & Webinars',
    desc: 'Learn at your own pace with our library of online courses and live webinars — covering everything from CQC regulations to care sector business development.',
  },
  {
    title: 'In-Person Workshops & Masterclasses',
    desc: 'Join our expert-led workshops and masterclasses for immersive, hands-on learning. Ideal for founders and leadership teams who want to go deeper.',
  },
  {
    title: 'One-to-One Coaching & Mentoring',
    desc: 'Our personalised coaching sessions are tailored entirely to you — your goals, your gaps, your timeline. The most direct route from where you are to where you want to be.',
  },
  {
    title: 'CQC Readiness & Compliance Training',
    desc: 'Understand exactly what CQC inspectors look for, how to prepare your team, and how to build a culture of ongoing compliance from day one.',
  },
  {
    title: 'Leadership & Management Development',
    desc: 'Strong leadership is at the heart of every outstanding care business. Our leadership programmes develop the skills and mindset your managers need to thrive.',
  },
  {
    title: 'Care Sector Business Skills',
    desc: 'From marketing your service to managing your finances, our business skills programmes give care founders the commercial confidence to grow.',
  },
];

export default function Training() {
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

      {/* Header */}
      <section className="bg-secondary/5 pt-20 pb-24 border-b border-border relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="mb-6 flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-foreground">Training</span>
          </div>
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-8">
              Professional Care Training
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl leading-relaxed">
              Great care businesses are built by great people. Our training programmes give care sector founders and their teams the knowledge, confidence, and skills they need to lead with excellence.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Programmes List */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROGRAMMES.map((prog, index) => (
              <FadeIn
                key={prog.title}
                delay={index * 0.1}
                className="bg-card border border-card-border rounded-[2rem] p-8 md:p-10 shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                  <span className="font-serif text-2xl font-bold text-secondary group-hover:text-white">
                    {index + 1}
                  </span>
                </div>
                <h3 className="text-2xl font-serif text-foreground mb-4">
                  {prog.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {prog.desc}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary text-secondary-foreground py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent pointer-events-none" />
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
              className="inline-flex h-14 items-center justify-center rounded-full bg-white px-8 text-lg font-medium text-secondary shadow-lg transition-transform hover:scale-105 hover:bg-white/90"
            >
              Book My Free Call
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}