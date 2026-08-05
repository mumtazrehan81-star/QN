import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { Metadata } from 'next';

import { ContactForm } from '@/components/forms/contact-form';
import { FaqSection } from '@/components/sections/faq-section';
import { Container } from '@/components/ui/container';
import { JsonLd } from '@/components/ui/json-ld';
import { Media } from '@/components/ui/media';
import { PageHeader } from '@/components/ui/page-header';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { faqs } from '@/constants/faqs';
import { siteConfig, whatsappLink } from '@/constants/site';
import { breadcrumbSchema, contactPageSchema, faqSchema } from '@/lib/schema';
import { buildMetadata, pageIntros } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Contact Us',
  description: pageIntros.contact.description,
  path: '/contact',
  keywords: ['contact Quran academy', 'Quran academy WhatsApp', 'online Quran support'],
});

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Contact', href: '/contact' },
];

const { contact, officeHours } = siteConfig;

const channels = [
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: contact.phone,
    detail: 'Fastest reply — usually within minutes during office hours.',
    href: whatsappLink,
    external: true,
    action: 'Start a chat',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: contact.phone,
    detail: 'Speak to an academic advisor directly.',
    href: `tel:${contact.phoneHref}`,
    external: false,
    action: 'Call now',
  },
  {
    icon: Mail,
    label: 'Email',
    value: contact.email,
    detail: 'Admissions, scheduling and general enquiries.',
    href: `mailto:${contact.email}`,
    external: false,
    action: 'Send an email',
  },
  {
    icon: Mail,
    label: 'Support',
    value: contact.supportEmail,
    detail: 'Technical issues and existing-student support.',
    href: `mailto:${contact.supportEmail}`,
    external: false,
    action: 'Contact support',
  },
];

const supportFaqs = faqs.filter((faq) => faq.category === 'Technical');

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow={pageIntros.contact.eyebrow}
        title={pageIntros.contact.title}
        description={pageIntros.contact.description}
        crumbs={crumbs}
      />

      {/* ------------------------------- Channels -------------------------------- */}
      <section className="py-14 sm:py-16" aria-labelledby="channels-heading">
        <Container>
          <h2 id="channels-heading" className="sr-only">
            Ways to reach us
          </h2>

          <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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

                  <span className="break-all text-sm font-medium text-primary">{channel.value}</span>

                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {channel.detail}
                  </span>

                  <span className="mt-auto pt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground transition-colors group-hover:text-primary">
                    {channel.action} →
                  </span>
                </a>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* ---------------------------- Form + details ----------------------------- */}
      <section className="pb-16 sm:pb-20" aria-labelledby="contact-form-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* --------------------------------- Form -------------------------------- */}
            <div className="lg:col-span-7">
              <Reveal direction="right">
                <div className="rounded-4xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-9">
                  <h2 id="contact-form-heading" className="text-2xl font-bold sm:text-3xl">
                    Send us a message
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    We reply to every message personally, usually within a few hours during office
                    hours.
                  </p>

                  <div className="mt-8">
                    <ContactForm />
                  </div>
                </div>
              </Reveal>
            </div>

            {/* ------------------------------- Sidebar ------------------------------- */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <Reveal direction="left">
                <div className="rounded-4xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-7">
                  <h2 className="flex items-center gap-2.5 font-display text-lg font-bold">
                    <Clock className="size-5 text-primary" aria-hidden="true" />
                    Office hours
                  </h2>

                  <dl className="mt-5 divide-y divide-border">
                    {officeHours.map((entry) => (
                      <div
                        key={entry.days}
                        className="flex items-center justify-between gap-4 py-3 text-sm"
                      >
                        <dt className="font-medium text-foreground">{entry.days}</dt>
                        <dd className="text-right text-muted-foreground">{entry.hours}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-4 rounded-2xl bg-primary-soft px-4 py-3 text-xs leading-relaxed text-primary">
                    Classes themselves run outside these hours too — teachers are available across
                    every time zone, seven days a week.
                  </p>
                </div>
              </Reveal>

              <Reveal direction="left">
                <div className="rounded-4xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-7">
                  <h2 className="flex items-center gap-2.5 font-display text-lg font-bold">
                    <MapPin className="size-5 text-primary" aria-hidden="true" />
                    Registered office
                  </h2>

                  <address className="mt-4 text-sm not-italic leading-relaxed text-muted-foreground">
                    {siteConfig.name}
                    <br />
                    {contact.address.street}
                    <br />
                    {contact.address.city}, {contact.address.region} {contact.address.postalCode}
                    <br />
                    {contact.address.country}
                  </address>

                  {/* Map placeholder — swap for an embedded Google Map iframe when
                      an API key is available. */}
                  <div className="relative mt-5">
                    <Media
                      src="/images/contact/map.jpg"
                      alt="Map showing the location of the registered office"
                      aspect="aspect-[16/10]"
                      rounded="rounded-2xl"
                      sizes="(min-width: 1024px) 32vw, 92vw"
                    />

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${contact.address.street}, ${contact.address.city}, ${contact.address.region} ${contact.address.postalCode}`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 grid place-items-center rounded-2xl bg-brand-950/45 text-sm font-semibold text-white opacity-0 transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <FaqSection faqs={supportFaqs} className="bg-background-alt" />

      <JsonLd
        id="ld-contact"
        schema={[contactPageSchema(), breadcrumbSchema(crumbs), faqSchema(supportFaqs)]}
      />
    </>
  );
}
