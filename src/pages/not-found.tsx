import { Link } from 'wouter';
import { Helmet } from 'react-helmet-async';
import { FadeIn } from '@/components/ui/section';

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Crystal Management Services</title>
      </Helmet>
      <div className="min-h-[70vh] flex items-center justify-center bg-background px-4">
        <FadeIn className="text-center">
          <div className="text-6xl md:text-8xl font-serif text-primary/20 font-bold mb-6">404</div>
          <h1 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
            Page Not Found
          </h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            The page you are looking for doesn't exist or has been moved.
          </p>
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            Return Home
          </Link>
        </FadeIn>
      </div>
    </>
  );
}