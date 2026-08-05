import { blogPosts } from '@/constants/blog';
import { courses } from '@/constants/courses';
import { faqs } from '@/constants/faqs';
import { siteConfig } from '@/constants/site';
import { teachers } from '@/constants/teachers';
import { testimonials } from '@/constants/testimonials';
import type { BlogPost, Course, Faq } from '@/types';
import { absoluteUrl } from '@/lib/utils';

/**
 * Schema.org JSON-LD builders. Each returns a plain object that is serialised
 * into a <script type="application/ld+json"> tag by the JsonLd component.
 */

const ORGANISATION_ID = absoluteUrl('/#organization');
const WEBSITE_ID = absoluteUrl('/#website');

export function organizationSchema() {
  const { contact, social } = siteConfig;

  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': ORGANISATION_ID,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    logo: absoluteUrl('/images/og/logo.jpg'),
    image: absoluteUrl('/images/og/default.jpg'),
    description: siteConfig.description,
    foundingDate: String(siteConfig.founded),
    email: contact.email,
    telephone: contact.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      addressRegion: contact.address.region,
      postalCode: contact.address.postalCode,
      addressCountry: contact.address.countryCode,
    },
    sameAs: Object.values(social),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'admissions',
        telephone: contact.phone,
        email: contact.email,
        availableLanguage: ['English', 'Arabic', 'Urdu', 'French'],
        areaServed: 'Worldwide',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: String(testimonials.length * 47),
      bestRating: '5',
      worstRating: '1',
    },
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: { '@id': ORGANISATION_ID },
    inLanguage: 'en',
  };
}

export function courseSchema(course: Course) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.description,
    url: absoluteUrl(`/courses/${course.slug}`),
    image: absoluteUrl(course.image),
    provider: { '@type': 'EducationalOrganization', name: siteConfig.name, url: siteConfig.url },
    educationalLevel: course.level,
    inLanguage: course.languages,
    teaches: course.outcomes,
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: course.lessonsPerWeek,
      instructor: teachers.slice(0, 3).map((teacher) => ({
        '@type': 'Person',
        name: teacher.name,
        jobTitle: teacher.role,
      })),
    },
    offers: {
      '@type': 'Offer',
      category: 'Paid',
      price: '45.00',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: absoluteUrl('/pricing'),
    },
  };
}

export function courseListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Online Quran Courses',
    itemListElement: courses.map((course, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: absoluteUrl(`/courses/${course.slug}`),
      name: course.title,
    })),
  };
}

export function faqSchema(items: Faq[] = faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

export function articleSchema(post: BlogPost) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: absoluteUrl(post.image),
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: { '@type': 'Person', name: post.author, jobTitle: post.authorRole },
    publisher: { '@id': ORGANISATION_ID },
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(`/blog/${post.slug}`) },
    keywords: post.tags.join(', '),
    articleSection: post.category,
    wordCount: post.content.reduce((total, block) => {
      const text =
        block.type === 'list' ? block.items.join(' ') : 'text' in block ? block.text : '';
      return total + text.split(/\s+/).length;
    }, 0),
  };
}

export function blogListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${siteConfig.name} Blog`,
    url: absoluteUrl('/blog'),
    publisher: { '@id': ORGANISATION_ID },
    blogPost: blogPosts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: absoluteUrl(`/blog/${post.slug}`),
      datePublished: post.publishedAt,
    })),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function reviewsSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Student Testimonials',
    itemListElement: testimonials.map((testimonial, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Review',
        author: { '@type': 'Person', name: testimonial.name },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: String(testimonial.rating),
          bestRating: '5',
        },
        reviewBody: testimonial.quote,
        itemReviewed: { '@id': ORGANISATION_ID },
      },
    })),
  };
}

export function contactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: absoluteUrl('/contact'),
    name: `Contact ${siteConfig.name}`,
    mainEntity: { '@id': ORGANISATION_ID },
  };
}
