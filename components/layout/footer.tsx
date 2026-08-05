import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import Link from 'next/link';

import { NewsletterForm } from '@/components/forms/newsletter-form';
import { Logo } from '@/components/layout/logo';
import { Container } from '@/components/ui/container';
import { footerNav } from '@/constants/navigation';
import { siteConfig } from '@/constants/site';

const socialLinks = [
  { label: 'Facebook', href: siteConfig.social.facebook, icon: Facebook },
  { label: 'Instagram', href: siteConfig.social.instagram, icon: Instagram },
  { label: 'YouTube', href: siteConfig.social.youtube, icon: Youtube },
  { label: 'LinkedIn', href: siteConfig.social.linkedin, icon: Linkedin },
];

export function Footer() {
  const year = new Date().getFullYear();
  const { contact } = siteConfig;

  return (
    <footer className="relative isolate overflow-hidden bg-brand-950 text-white/75">
      <div
        aria-hidden="true"
        className="pattern-islamic absolute inset-0 -z-10 opacity-[0.07] invert"
      />
      <div
        aria-hidden="true"
        className="absolute -left-32 top-0 -z-10 size-96 rounded-full bg-primary/20 blur-[120px]"
      />

      {/* ------------------------------- Newsletter ------------------------------ */}
      <div className="border-b border-white/10">
        <Container className="flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:py-14">
          <div className="max-w-xl">
            <h2 className="text-2xl text-white sm:text-3xl">
              Practical study guides, once a month
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-white/70">
              Tajweed tips, Hifz revision plans and family study routines written by our faculty.
              No spam, and you can unsubscribe in one click.
            </p>
          </div>

          <div className="w-full lg:max-w-md">
            <NewsletterForm tone="dark" />
          </div>
        </Container>
      </div>

      {/* --------------------------------- Links -------------------------------- */}
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Logo tone="inverse" />

          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
            {siteConfig.name} connects students in 32+ countries with certified Quran teachers
            through private, one-to-one live classes — since {siteConfig.founded}.
          </p>

          <ul className="mt-6 space-y-3 text-sm">
            <li>
              <a
                href={`tel:${contact.phoneHref}`}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-300"
              >
                <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
                {contact.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2.5 break-all transition-colors hover:text-gold-300"
              >
                <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
                {contact.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <address className="not-italic leading-relaxed">
                {contact.address.street}
                <br />
                {contact.address.city}, {contact.address.region} {contact.address.postalCode}
                <br />
                {contact.address.country}
              </address>
            </li>
          </ul>

          <ul className="mt-6 flex items-center gap-2.5">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${siteConfig.shortName} on ${social.label}`}
                  className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-white"
                >
                  <social.icon className="size-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
          {footerNav.map((group) => (
            <nav key={group.title} aria-labelledby={`footer-${group.title}`}>
              <h3
                id={`footer-${group.title}`}
                className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white"
              >
                {group.title}
              </h3>
              <ul className="mt-5 space-y-3 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-gold-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </Container>

      {/* -------------------------------- Base bar ------------------------------- */}
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/55 sm:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-4">
            <Link href="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/sitemap.xml" className="transition-colors hover:text-white">
              Sitemap
            </Link>
          </p>
        </Container>
      </div>
    </footer>
  );
}
