import { ArrowRight } from 'lucide-react';

import { BlogCard } from '@/components/cards/blog-card';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { latestPosts } from '@/constants/blog';
import type { BlogPost } from '@/types';
import { cn } from '@/lib/utils';

interface BlogSectionProps {
  posts?: BlogPost[];
  className?: string;
}

export function BlogSection({ posts = latestPosts, className }: BlogSectionProps) {
  return (
    <section
      className={cn('section-y bg-background-alt', className)}
      aria-labelledby="blog-heading"
    >
      <Container>
        <SectionHeading
          eyebrow="From the Blog"
          title={<span id="blog-heading">Guides written by the teachers who use them</span>}
          description="Practical advice on Tajweed, memorisation routines and keeping children engaged — drawn from thousands of hours of classroom experience."
        />

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <RevealItem key={post.slug} className="h-full">
              <BlogCard post={post} />
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-12 flex justify-center">
          <ButtonLink href="/blog" variant="outline" size="lg">
            Read the blog
            <ArrowRight
              className="size-5 transition-transform duration-300 group-hover/btn:translate-x-1"
              aria-hidden="true"
            />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
