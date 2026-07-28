import { Helmet } from 'react-helmet-async';
import { Link } from 'wouter';
import { FadeIn } from '@/components/ui/section';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, MapPin, CheckCircle2, Loader2, AlertCircle, ExternalLink } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';

const formSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().min(1, 'Email is required').includes('@', { message: 'Enter a valid email' }),
  phone: z.string().min(5, 'Phone number is required'),
  message: z.string().min(10, 'Please tell us a little about your vision'),
});

type FormValues = z.infer<typeof formSchema>;

interface ContactSuccessResponse {
  success: boolean;
  message: string;
  crmContactId: string | null;
}

interface ContactErrorResponse {
  error: string;
}

async function submitContact(values: FormValues): Promise<ContactSuccessResponse> {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });

  if (!res.ok) {
    const errorBody = (await res.json().catch(() => ({ error: 'Request failed' }))) as ContactErrorResponse;
    throw errorBody;
  }

  return (await res.json()) as ContactSuccessResponse;
}

export default function Contact() {
  const mutation = useMutation({
    mutationFn: submitContact,
  });

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { fullName: '', email: '', phone: '', message: '' },
  });

  function onSubmit(values: FormValues) {
    mutation.mutate(
      { data: values },
      {
        onSuccess: () => {
          form.reset();
        },
      },
    );
  }

  return (
    <>
      <Helmet>
        <title>Book Your Free Discovery Call | Crystal Management Services</title>
        <meta
          name="description"
          content="Ready to start your care business journey? Book a free 30-minute discovery call with Crystal Management Services — no obligation, just honest expert guidance."
        />
        <link rel="canonical" href="https://crystalmanagement.co.uk/contact" />
        <meta property="og:title" content="Book Your Free Discovery Call | Crystal Management Services" />
        <meta property="og:description" content="Book a free 30-minute discovery call — no obligation, just honest expert guidance on starting your care business." />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://crystalmanagement.co.uk" },
            { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://crystalmanagement.co.uk/contact" }
          ]
        })}</script>
      </Helmet>

      {/* Hero */}
      <section className="bg-card pt-20 pb-16 border-b border-card-border relative overflow-hidden text-center">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl relative z-10">
          <div className="mb-6 flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <span className="text-foreground">Contact</span>
          </div>
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-serif text-foreground mb-6 leading-tight">
              Ready to Build the Care Business You Have Always Envisioned?
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Book your free 30-minute discovery call today. No obligation — just honest, expert guidance on your next step.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16">

            {/* Left column — booking + contact info */}
            <FadeIn>
              {/* Book a call */}
              <div className="mb-14">
                <h2 className="text-3xl font-serif mb-2">Book Your Discovery Call</h2>
                <p className="text-muted-foreground mb-8">
                  Choose a time that works for you — our 30-minute discovery call is completely free and carries no obligation.
                </p>

                {/*
                  ── CALENDLY EMBED PLACEHOLDER ──────────────────────────────────
                  To activate live booking:
                    1. Create a free Calendly account at https://calendly.com
                    2. Set up a 30-minute "Discovery Call" event type
                    3. Replace the block below with:
                         <div className="calendly-inline-widget rounded-2xl overflow-hidden border border-border" style={{ minWidth: 320, height: 700 }}>
                           <iframe
                             src="https://calendly.com/YOUR_USERNAME/discovery-call"
                             width="100%"
                             height="100%"
                             frameBorder="0"
                             title="Book a Discovery Call"
                           />
                         </div>
                    4. Optionally install the official Calendly widget script in index.html
                       for the pop-up widget variant.

                  HubSpot ↔ Calendly sync:
                    - In Calendly → Integrations → HubSpot, connect your account.
                    - This automatically creates/updates HubSpot contacts for every booking
                      with no extra code needed. The form below also pushes contacts directly.
                  ── END PLACEHOLDER ─────────────────────────────────────────────
                */}
                <div className="bg-accent/10 border-2 border-accent/30 border-dashed rounded-2xl p-10 text-center">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <p className="font-semibold text-foreground text-lg mb-2">Online booking coming soon</p>
                  <p className="text-muted-foreground text-sm mb-6 max-w-xs mx-auto">
                    In the meantime, please call or email us directly — or use the enquiry form to tell us about your vision.
                  </p>
                  {/* TODO: Replace this button with the live Calendly link */}
                  <a
                    href="#enquiry-form"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-full px-7 py-3 font-medium text-sm shadow-md hover:shadow-lg hover:bg-primary/90 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Send an Enquiry Below
                  </a>
                </div>
              </div>

              {/* Contact details */}
              <div>
                <h3 className="text-2xl font-serif mb-6">Contact Information</h3>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center text-primary shrink-0 border border-border shadow-sm">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground mb-1">Email Us</div>
                      {/* TODO: Replace with real email address */}
                      <a href="mailto:hello@crystalmanagement.co.uk" className="text-muted-foreground hover:text-primary transition-colors">
                        hello@crystalmanagement.co.uk
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center text-primary shrink-0 border border-border shadow-sm">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground mb-1">Call Us</div>
                      {/* TODO: Replace with real phone number */}
                      <a href="tel:08000000000" className="text-muted-foreground hover:text-primary transition-colors">
                        0800 000 0000
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-card rounded-full flex items-center justify-center text-primary shrink-0 border border-border shadow-sm">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground mb-1">Location</div>
                      <span className="text-muted-foreground">UK-wide coverage (Remote &amp; In-person)</span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* HubSpot CRM note */}
              <div className="mt-10 p-5 bg-card border border-border rounded-xl text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-1">CRM Integration</p>
                <p>
                  Every enquiry submitted via this form is automatically sent to HubSpot CRM as a new contact record with your message attached as a note.
                  Set <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">HUBSPOT_ACCESS_TOKEN</code> in your environment to activate live sync.
                </p>
              </div>
            </FadeIn>

            {/* Right column — enquiry form */}
            <FadeIn delay={0.15}>
              <div id="enquiry-form" className="bg-card p-8 md:p-12 rounded-2xl border border-border shadow-sm scroll-mt-24">

                {/* Success state */}
                {mutation.isSuccess && (
                  <div className="flex flex-col items-center text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                      <CheckCircle2 className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-serif text-foreground mb-3">Enquiry Received</h3>
                    <p className="text-muted-foreground mb-6 max-w-sm">
                      {mutation.data?.message ?? 'Thank you for reaching out. A member of our team will be in touch shortly.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => mutation.reset()}
                      className="text-sm text-primary hover:underline underline-offset-4"
                    >
                      Send another enquiry
                    </button>
                  </div>
                )}

                {/* Error state */}
                {mutation.isError && !mutation.isSuccess && (
                  <div className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-xl mb-6 text-sm">
                    <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-destructive">Something went wrong</p>
                      <p className="text-muted-foreground mt-0.5">
                        {(mutation.error as { error?: string })?.error ??
                          'Please try again, or call us directly on 0800 000 0000.'}
                      </p>
                    </div>
                  </div>
                )}

                {/* Form */}
                {!mutation.isSuccess && (
                  <>
                    <h3 className="text-3xl font-serif mb-2 text-foreground">Send an Enquiry</h3>
                    <p className="text-muted-foreground mb-8 text-sm">
                      Tell us about your vision and we will get back to you within one business day.
                    </p>

                    <Form {...form}>
                      <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-6"
                        data-testid="contact-form"
                      >
                        <FormField
                          control={form.control}
                          name="fullName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Jane Smith"
                                  className="bg-background"
                                  data-testid="input-fullName"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="grid sm:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email Address</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="jane@example.com"
                                    type="email"
                                    className="bg-background"
                                    data-testid="input-email"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone Number</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="07000 000000"
                                    type="tel"
                                    className="bg-background"
                                    data-testid="input-phone"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Tell Us About Your Vision</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="I am looking to open a domiciliary care business in..."
                                  className="min-h-[150px] bg-background resize-none"
                                  data-testid="input-message"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button
                          type="submit"
                          disabled={mutation.isPending}
                          className="w-full h-14 rounded-full text-lg shadow-md hover:shadow-lg transition-all"
                          data-testid="button-submit"
                        >
                          {mutation.isPending ? (
                            <span className="flex items-center gap-2">
                              <Loader2 className="w-5 h-5 animate-spin" />
                              Sending your enquiry…
                            </span>
                          ) : (
                            'Send My Enquiry'
                          )}
                        </Button>

                        <p className="text-xs text-muted-foreground text-center">
                          By submitting this form you agree to be contacted by Crystal Management Services regarding your enquiry.
                          We will never share your details with third parties.
                        </p>
                      </form>
                    </Form>
                  </>
                )}
              </div>
            </FadeIn>

          </div>
        </div>
      </section>
    </>
  );
}
