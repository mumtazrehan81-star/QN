'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BadgeCheck, PlayCircle, Star, Users } from 'lucide-react';

import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Media } from '@/components/ui/media';
import { trustBadges } from '@/constants/marketing';
import { siteConfig } from '@/constants/site';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

/**
 * Homepage hero.
 *
 * The headline, the two calls to action and the LCP image are all rendered on
 * the server-produced HTML; Framer Motion only fades them in, so the largest
 * contentful paint never waits on JavaScript.
 */
export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-36 lg:pb-28 lg:pt-40">
      {/* ----------------------------- Backdrop ----------------------------- */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 glow-radial" />
      <div
        aria-hidden="true"
        className="pattern-islamic absolute inset-0 -z-10 opacity-[0.06] dark:opacity-[0.1]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-20 -z-10 size-[32rem] rounded-full bg-accent/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -left-32 -z-10 size-[28rem] rounded-full bg-primary/10 blur-[130px]"
      />

      <Container>
        <motion.div
          className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {/* ------------------------------ Copy ------------------------------ */}
          <div className="lg:col-span-6">
            <motion.p
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-primary"
            >
              <BadgeCheck className="size-4" aria-hidden="true" />
              Certified teachers · 32+ countries
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-6 text-4xl leading-[1.08] sm:text-5xl lg:text-6xl xl:text-[4.1rem]"
            >
              Learn the Quran with{' '}
              <span className="text-gradient-brand">certified teachers</span>, from anywhere.
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              Private, one-to-one live classes in Noorani Qaida, Tajweed, Hifz and Islamic Studies —
              for children and adults. Choose a male or female teacher, study at a time that fits
              your week, and start with three free classes.
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href={siteConfig.cta.primary.href} size="lg">
                {siteConfig.cta.primary.label}
                <ArrowRight
                  className="size-5 transition-transform duration-300 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </ButtonLink>

              <ButtonLink href={siteConfig.cta.secondary.href} variant="outline" size="lg">
                <PlayCircle className="size-5" aria-hidden="true" />
                {siteConfig.cta.secondary.label}
              </ButtonLink>
            </motion.div>

            {/* --------------------------- Trust badges -------------------------- */}
            <motion.ul
              variants={item}
              className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-7"
            >
              {trustBadges.map((badge) => (
                <li
                  key={badge.label}
                  className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground"
                >
                  <badge.icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  {badge.label}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* --------------------------- Illustration -------------------------- */}
          <motion.div variants={item} className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Decorative frame behind the main image. */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-[2.75rem] border border-primary/15 bg-primary/5"
              />

              <Media
                src="/images/hero/hero-lesson.jpg"
                alt="A student attending a live one-to-one online Quran class"
                aspect="aspect-[4/5] sm:aspect-[5/5] lg:aspect-[4/5]"
                rounded="rounded-[2.25rem]"
                priority
                sizes="(min-width: 1024px) 44vw, (min-width: 640px) 60vw, 92vw"
                className="shadow-[var(--shadow-lift)]"
                overlay
              />

              {/* ------------------------ Floating stat cards ------------------------ */}
              <motion.div
                className="absolute -left-3 top-8 rounded-2xl border border-border bg-card/95 p-4 shadow-[var(--shadow-card)] backdrop-blur-sm sm:-left-8"
                animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <Users className="size-4 text-primary" aria-hidden="true" />
                  Active students
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-foreground">4,800+</p>
              </motion.div>

              <motion.div
                className="absolute -right-3 bottom-10 rounded-2xl border border-border bg-card/95 p-4 shadow-[var(--shadow-card)] backdrop-blur-sm sm:-right-8"
                animate={shouldReduceMotion ? undefined : { y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
              >
                <p className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <span className="flex" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star key={index} className="size-3.5 fill-accent text-accent" />
                    ))}
                  </span>
                </p>
                <p className="mt-1 font-display text-lg font-extrabold text-foreground">
                  4.9<span className="text-sm font-semibold text-muted-foreground">/5 rating</span>
                </p>
                <p className="text-xs text-muted-foreground">from 2,100+ families</p>
              </motion.div>

              {/* Arabic calligraphic accent — decorative only. */}
              <p
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 font-arabic text-2xl text-white/90 drop-shadow-lg sm:text-3xl"
              >
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
