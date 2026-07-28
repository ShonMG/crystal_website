import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { FadeIn, CallToActionSection } from '@/components/ui/section';
import { ArrowRight, Calendar, User } from 'lucide-react';

export default function Blog() {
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
        <div className="container mx-auto px-4 md:px-8 max-w-4xl relative z-10 text-center">
          <div className="mb-6 flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-foreground">Blog</span>
          </div>
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-6">
              Care Business Insights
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
            {/* Dummy Article Card */}
            <FadeIn>
              <article className="group bg-card rounded-[2rem] border border-border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                <div className="aspect-[16/10] bg-muted relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground font-serif text-lg">
                    {/* {/* TODO: Replace with real articles */}
                    Article Image
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-xs font-semibold uppercase tracking-wider text-primary rounded-full">
                      CQC Guidance
                    </span>
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      Crystal Management
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      July 2025
                    </div>
                  </div>
                  
                  <h2 className="text-2xl font-serif text-foreground mb-4 line-clamp-3 group-hover:text-primary transition-colors">
                    <Link href="/blog/cqc-registration-guide">
                      5 Things Every Aspiring Care Business Owner Needs to Know About CQC Registration
                    </Link>
                  </h2>
                  
                  <p className="text-muted-foreground leading-relaxed mb-8 flex-1 line-clamp-4">
                    CQC registration can feel like a labyrinth — but with the right preparation, it does not have to be. In this guide, we walk through the five most important things to understand before you apply.
                  </p>
                  
                  <Link
                    href="/blog/cqc-registration-guide"
                    className="inline-flex items-center gap-2 font-medium text-foreground hover:text-primary transition-colors mt-auto"
                  >
                    Read More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            </FadeIn>
          </div>
        </div>
      </section>

      <CallToActionSection />
    </>
  );
}