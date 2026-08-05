import type { Metadata } from 'next';

import { BlogCard } from '@/components/cards/blog-card';
import { NewsletterForm } from '@/components/forms/newsletter-form';
import { FreeTrialCta } from '@/components/sections/free-trial-cta';
import { Badge } from '@/components/ui/badge';
import { Container } from '@/components/ui/container';
import { JsonLd } from '@/components/ui/json-ld';
import { PageHeader } from '@/components/ui/page-header';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { blogCategories, blogPosts } from '@/constants/blog';
import { blogListSchema, breadcrumbSchema } from '@/lib/schema';
import { buildMetadata, pageIntros } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Blog',
  description: pageIntros.blog.description,
  path: '/blog',
  keywords: ['Quran learning blog', 'Tajweed tips', 'Hifz revision guide'],
});

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Blog', href: '/blog' },
];

const sorted = [...blogPosts].sort(
  (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt),
);

export default function BlogPage() {
  const [featured, ...rest] = sorted;

  return (
    <>
      <PageHeader
        eyebrow={pageIntros.blog.eyebrow}
        title={pageIntros.blog.title}
        description={pageIntros.blog.description}
        crumbs={crumbs}
      />

      <section className="section-y" aria-label="Articles">
        <Container>
          {/* Category chips — informational, since the demo set is small. */}
          <Reveal>
            <ul className="flex flex-wrap gap-2">
              {blogCategories.map((category) => (
                <li key={category}>
                  <Badge tone="neutral">{category}</Badge>
                </li>
              ))}
            </ul>
          </Reveal>

          {featured ? (
            <Reveal className="mt-10">
              <BlogCard post={featured} variant="featured" priority />
            </Reveal>
          ) : null}

          <RevealGroup className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <RevealItem key={post.slug} className="h-full">
                <BlogCard post={post} />
              </RevealItem>
            ))}
          </RevealGroup>

          {/* ----------------------------- Newsletter ----------------------------- */}
          <Reveal className="mt-16">
            <div className="rounded-4xl border border-border bg-card p-8 shadow-[var(--shadow-soft)] sm:p-10">
              <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
                <div>
                  <h2 className="text-2xl font-bold sm:text-3xl">
                    New guides, once a month
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    Written by our faculty, sent monthly. Unsubscribe in one click, and we never
                    pass your address to anyone.
                  </p>
                </div>

                <NewsletterForm />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <FreeTrialCta className="bg-background-alt" />

      <JsonLd id="ld-blog" schema={[breadcrumbSchema(crumbs), blogListSchema()]} />
    </>
  );
}
