import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { FadeIn } from '@/components/ui/section';
import { ArrowRight, Calendar, User, Sparkles, Mail, FileCheck2, Compass, PoundSterling } from 'lucide-react';

// TODO: Replace all three dummy articles below with real published posts.
const ARTICLES = [
  {
    slug: 'cqc-registration-guide',
    category: 'CQC Guidance',
    icon: FileCheck2,
    tone: 'primary',
    title: '5 Things Every Aspiring Care Business Owner Needs to Know About CQC Registration',
    excerpt:
      'CQC registration can feel like a labyrinth — but with the right preparation, it does not have to be. In this guide, we walk through the five most important things to understand before you apply.',
    date: 'July 2025',
    featured: true,
  },
  {
    slug: 'starting-a-domiciliary-care-business',
    category: 'Getting Started',
    icon: Compass,
    tone: 'secondary',
    title: 'How to Start a Domiciliary Care Business in the UK: A Founder\u2019s Roadmap',
    excerpt:
      'From your first idea to your first client — a realistic look at the stages, timeline, and decisions involved in launching a domiciliary care service.',
    date: 'June 2025',
  },
  {
    slug: 'care-business-startup-costs',
    category: 'Business Planning',
    icon: PoundSterling,
    tone: 'accent',
    title: 'What Does It Really Cost to Start a Care Business?',
    excerpt:
      'A practical breakdown of the costs founders should plan for — registration, insurance, staffing, premises, and the budget line most people forget.',
    date: 'May 2025',
  },
];

const TONE_CLASSES: Record<string, { bg: string; text: string; chip: string }> = {
  primary: { bg: 'from-primary/25 to-primary/5', text: 'text-primary', chip: 'text-primary' },
  secondary: { bg: 'from-secondary/25 to-secondary/5', text: 'text-secondary', chip: 'text-secondary' },
  accent: { bg: 'from-accent/25 to-accent/5', text: 'text-accent', chip: 'text-accent' },
};

export default function Blog() {
  const featured = ARTICLES.find((a) => a.featured)!;
  const rest = ARTICLES.filter((a) => !a.featured);

  return (
    <>
      <Helmet>
        <title>Care Business Insights & Resources | Crystal Management Services Blog</title>
        <meta
          name="description"
          content="Expert articles, guides, and insights for aspiring care business owners — from CQC registration to leadership development."
        />
      </Helmet>

      {/* Header */}
      <section className="bg-card pt-20 pb-24 border-b border-card-border relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 md:px-8 max-w-4xl relative z-10 text-center">
          <div className="mb-6 flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-foreground">Blog</span>
          </div>
          <FadeIn>
            <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase text-primary mb-5">
              <Sparkles className="w-4 h-4" /> Resources
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-6 leading-[0.95]">
              Care Business <span className="italic text-primary">Insights</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Practical guidance, expert insights, and real stories from the care sector — to help you build and grow a successful, compliant care business.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Featured article spans full width */}
            <FadeIn className="md:col-span-2 lg:col-span-3">
              <ArticleCard article={featured} large />
            </FadeIn>

            {rest.map((article, i) => (
              <FadeIn key={article.slug} delay={(i + 1) * 0.08}>
                <ArticleCard article={article} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter signup */}
      <section className="py-20 bg-secondary text-secondary-foreground relative overflow-hidden">
        <div className="absolute top-1/2 -translate-y-1/2 -left-20 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 max-w-3xl relative z-10 text-center">
          <FadeIn>
            <Mail className="w-10 h-10 mx-auto mb-5 text-secondary-foreground/80" strokeWidth={1.5} />
            <h2 className="text-3xl md:text-4xl font-serif mb-4">Get New Guides In Your Inbox</h2>
            <p className="text-secondary-foreground/90 mb-8 max-w-xl mx-auto">
              One email a month — practical guidance for care business founders. No spam, unsubscribe anytime.
            </p>
            {/* TODO: Wire up to a real email list (e.g. Mailchimp, HubSpot forms) */}
            <form
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@example.com"
                className="flex-1 h-12 rounded-full px-5 text-foreground bg-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button
                type="submit"
                className="h-12 px-6 rounded-full bg-white text-secondary font-medium hover:bg-white/90 transition-colors shrink-0"
              >
                Subscribe
              </button>
            </form>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-28 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/3 w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
        <FadeIn className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">
            Prefer to <span className="italic text-primary">talk it through?</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-md mx-auto">
            Book a free discovery call for guidance tailored to your specific situation.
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

function ArticleCard({
  article,
  large = false,
}: {
  article: (typeof ARTICLES)[number];
  large?: boolean;
}) {
  const Icon = article.icon;
  const tone = TONE_CLASSES[article.tone];

  return (
    <article
      className={`group bg-card rounded-[2rem] border border-border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col ${
        large ? 'md:flex-row' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${tone.bg} flex items-center justify-center ${
          large ? 'aspect-[16/10] md:aspect-auto md:w-2/5' : 'aspect-[16/10]'
        }`}
      >
        <Icon
          className={`${tone.text} opacity-70 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6`}
          size={large ? 72 : 56}
          strokeWidth={1.25}
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 bg-white/90 backdrop-blur-md text-xs font-semibold uppercase tracking-wider rounded-full ${tone.chip}`}>
            {article.category}
          </span>
        </div>
      </div>

      <div className={`p-8 flex flex-col flex-1 ${large ? 'md:p-10 justify-center' : ''}`}>
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
          <div className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" />
            Crystal Management
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {article.date}
          </div>
        </div>

        <h2
          className={`font-serif text-foreground mb-4 group-hover:text-primary transition-colors ${
            large ? 'text-3xl md:text-4xl line-clamp-3' : 'text-2xl line-clamp-3'
          }`}
        >
          <Link href={`/blog/${article.slug}`}>{article.title}</Link>
        </h2>

        <p className={`text-muted-foreground leading-relaxed mb-8 flex-1 ${large ? 'text-lg line-clamp-3' : 'line-clamp-4'}`}>
          {article.excerpt}
        </p>

        <Link
          href={`/blog/${article.slug}`}
          className="inline-flex items-center gap-2 font-medium text-foreground hover:text-primary transition-colors mt-auto"
        >
          Read More <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}