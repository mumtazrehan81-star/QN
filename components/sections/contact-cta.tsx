import { ArrowRight, Clock, Mail, MessageCircle, Phone } from 'lucide-react';

import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { siteConfig, whatsappLink } from '@/constants/site';
import { cn } from '@/lib/utils';

const channels = [
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Fastest reply, 7 days a week',
    href: whatsappLink,
    external: true,
  },
  {
    icon: Phone,
    label: 'Call us',
    value: siteConfig.contact.phone,
    href: `tel:${siteConfig.contact.phoneHref}`,
    external: false,
  },
  {
    icon: Mail,
    label: 'Email',
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
    external: false,
  },
  {
    icon: Clock,
    label: 'Office hours',
    value: '6:00 AM – 11:00 PM GMT',
    href: '/contact',
    external: false,
  },
];

/** Closing band offering every contact route before the footer. */
export function ContactCta({ className }: { className?: string }) {
  return (
    <section className={cn('section-y', className)} aria-labelledby="contact-cta-heading">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="right" className="flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-accent-soft px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-accent ring-1 ring-inset ring-accent/25">
              <span aria-hidden="true" className="size-1.5 rotate-45 bg-accent" />
              Talk to us
            </span>

            <h2 id="contact-cta-heading" className="text-3xl leading-tight sm:text-4xl">
              Not sure which course fits? Ask a real advisor.
            </h2>

            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              Tell us the student&apos;s age and what you would like them to achieve. We will
              recommend a starting point honestly — even when that means suggesting fewer classes
              than you expected.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <ButtonLink href="/contact" size="lg">
                Contact the academy
                <ArrowRight
                  className="size-5 transition-transform duration-300 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </ButtonLink>

              <ButtonLink href="/faqs" variant="outline" size="lg">
                Browse FAQs
              </ButtonLink>
            </div>
          </Reveal>

          <RevealGroup className="grid gap-4 sm:grid-cols-2">
            {channels.map((channel) => (
              <RevealItem key={channel.label} className="h-full">
                <a
                  href={channel.href}
                  {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition-all duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[var(--shadow-lift)]"
                >
                  <span className="grid size-11 place-items-center rounded-2xl bg-primary-soft text-primary transition-all duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                    <channel.icon className="size-5" aria-hidden="true" />
                  </span>

                  <span className="font-display text-base font-bold text-foreground">
                    {channel.label}
                  </span>

                  <span className="break-words text-sm text-muted-foreground">{channel.value}</span>
                </a>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
