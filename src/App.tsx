import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { HelmetProvider } from 'react-helmet-async';

import Home from '@/pages/home';
import Consultancy from '@/pages/consultancy';
import Training from '@/pages/training';
import HowItWorks from '@/pages/how-it-works';
import WhyUs from '@/pages/why-us';
import Testimonials from '@/pages/testimonials';
import Contact from '@/pages/contact';
import Blog from '@/pages/blog';
import { Layout } from '@/components/layout/layout';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/consultancy" component={Consultancy} />
      <Route path="/training" component={Training} />
      <Route path="/how-it-works" component={HowItWorks} />
      <Route path="/why-us" component={WhyUs} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/contact" component={Contact} />
      <Route path="/blog" component={Blog} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Layout>
              <Router />
            </Layout>
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;