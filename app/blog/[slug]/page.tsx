import { ArrowLeft, CalendarDays, Clock, Quote as QuoteIcon, Tag } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { BlogCard } from '@/components/cards/blog-card';
import { FreeTrialCta } from '@/components/sections/free-trial-cta';
import { Badge } from '@/components/ui/badge';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { Container } from '@/components/ui/container';
import { JsonLd } from '@/components/ui/json-ld';
import { Media } from '@/components/ui/media';
import { Reveal } from '@/components/ui/reveal';
import { blogPosts, getPostBySlug, getRelatedPosts } from '@/constants/blog';
import { articleSchema, breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { formatDate, getInitials } from '@/lib/utils';
import type { BlogBlock } from '@/types';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: 'Article not found', robots: { index: false, follow: true } };
  }

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: 'article',
    publishedTime: post.publishedAt,
    authors: [post.author],
    keywords: post.tags,
  });
}

/** Renders one content block. Keeps the article body fully typed. */
function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case 'heading':
      return (
        <h2 className="mt-12 scroll-mt-28 text-2xl font-bold sm:text-3xl">{block.text}</h2>
      );

    case 'list':
      return (
        <ul className="mt-6 flex flex-col gap-3">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 shrink-0 rotate-45 bg-accent"
              />
              <span className="text-[1.05rem] leading-relaxed text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
      );

    case 'quote':
      return (
        <figure className="my-10 rounded-3xl border-l-4 border-primary bg-primary-soft/60 p-7">
          <QuoteIcon className="size-6 text-primary" aria-hidden="true" />
          <blockquote className="mt-3">
            <p className="font-display text-lg font-semibold leading-relaxed text-foreground">
              {block.text}
            </p>
          </blockquote>
          {block.attribution ? (
            <figcaption className="mt-3 text-sm text-muted-foreground">
              — {block.attribution}
            </figcaption>
          ) : null}
        </figure>
      );

    default:
      return (
        <p className="mt-6 text-[1.05rem] leading-relaxed text-muted-foreground">{block.text}</p>
      );
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const related = getRelatedPosts(post.slug);

  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: post.title, href: `/blog/${post.slug}` },
  ];

  return (
    <>
      <article>
        {/* -------------------------------- Header ------------------------------- */}
        <header className="relative isolate overflow-hidden border-b border-border bg-background-alt pb-12 pt-28 sm:pt-32">
          <div aria-hidden="true" className="absolute inset-0 -z-10 glow-radial opacity-50" />

          <Container size="narrow">
            <Breadcrumbs items={crumbs.slice(0, 2)} />

            <div className="mt-6 flex flex-col gap-5">
              <Badge tone="brand" className="w-fit">
                {post.category}
              </Badge>

              <h1 className="text-3xl leading-[1.15] sm:text-4xl lg:text-5xl">{post.title}</h1>

              <p className="text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="grid size-10 place-items-center rounded-full bg-primary-soft font-display text-xs font-bold text-primary"
                  >
                    {getInitials(post.author)}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-semibold text-foreground">{post.author}</span>
                    <span className="text-xs">{post.authorRole}</span>
                  </span>
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-4" aria-hidden="true" />
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-4" aria-hidden="true" />
                  {post.readingTime}
                </span>
              </div>
            </div>
          </Container>
        </header>

        {/* --------------------------------- Body -------------------------------- */}
        <Container size="narrow" className="py-12 sm:py-16">
          <Media
            src={post.image}
            alt=""
            aspect="aspect-[16/9]"
            sizes="(min-width: 768px) 48rem, 92vw"
            priority
            className="shadow-[var(--shadow-card)]"
          />

          <div className="mt-12">
            {post.content.map((block, index) => (
              <Block key={index} block={block} />
            ))}
          </div>

          {/* --------------------------------- Tags -------------------------------- */}
          <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-border pt-8">
            <Tag className="size-4 text-muted-foreground" aria-hidden="true" />
            <span className="sr-only">Tags:</span>
            {post.tags.map((tag) => (
              <Badge key={tag} tone="neutral">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all duration-300 hover:gap-3"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to all articles
            </Link>
          </div>
        </Container>
      </article>

      {/* ------------------------------ Related posts ----------------------------- */}
      {related.length > 0 ? (
        <section className="section-y bg-background-alt" aria-labelledby="related-posts-heading">
          <Container>
            <Reveal>
              <h2 id="related-posts-heading" className="text-2xl font-bold sm:text-3xl">
                Keep reading
              </h2>
            </Reveal>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {related.map((item) => (
                <Reveal key={item.slug} className="h-full">
                  <BlogCard post={item} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <FreeTrialCta />

      <JsonLd
        id={`ld-post-${post.slug}`}
        schema={[articleSchema(post), breadcrumbSchema(crumbs)]}
      />
    </>
  );
}
