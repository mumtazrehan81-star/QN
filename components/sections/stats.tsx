'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

import { Container } from '@/components/ui/container';
import { statistics } from '@/constants/marketing';
import { useCountUp } from '@/hooks';
import { formatNumber } from '@/lib/utils';
import type { Statistic } from '@/types';

function StatItem({ stat, active, index }: { stat: Statistic; active: boolean; index: number }) {
  const value = useCountUp(stat.value, active);

  return (
    <motion.div
      className="group relative flex flex-col items-center gap-3 px-4 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={active ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="grid size-14 place-items-center rounded-2xl bg-white/10 text-white ring-1 ring-inset ring-white/20 transition-transform duration-500 group-hover:scale-110">
        <stat.icon className="size-6" aria-hidden="true" />
      </span>

      <p className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {/* The animated number is decorative; the final value is announced once. */}
        <span aria-hidden="true">
          {stat.prefix}
          {formatNumber(value)}
          {stat.suffix}
        </span>
        <span className="sr-only">
          {stat.prefix}
          {formatNumber(stat.value)}
          {stat.suffix}
        </span>
      </p>

      <p className="text-sm font-medium text-white/70">{stat.label}</p>
    </motion.div>
  );
}

/**
 * Key-numbers band. Counters only start once the section scrolls into view, so
 * the animation is never wasted off-screen.
 */
export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <section aria-label="Academy in numbers" className="relative isolate overflow-hidden bg-brand-900 py-14 sm:py-16">
      <div
        aria-hidden="true"
        className="pattern-islamic absolute inset-0 opacity-[0.08] invert"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-24 h-48 bg-gradient-to-b from-primary/25 to-transparent blur-2xl"
      />

      <Container>
        <div
          ref={ref}
          className="grid grid-cols-2 gap-y-10 divide-y divide-white/10 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-white/10"
        >
          {statistics.map((stat, index) => (
            <StatItem key={stat.label} stat={stat} active={inView} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
