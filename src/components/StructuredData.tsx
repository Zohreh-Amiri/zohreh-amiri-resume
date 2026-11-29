import React from 'react';
import { getSiteUrl } from '@/lib/site-url';

interface StructuredDataProps {
  type?: 'Person' | 'ScholarlyArticle' | 'BlogPosting' | 'WebSite';
  data?: any;
}

export default function StructuredData({ type = 'Person', data }: StructuredDataProps) {
  let schema: any;

  if (type === 'Person') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Zohreh Amiri Sardari',
      jobTitle: 'Ph.D. Researcher in Business Administration',
      worksFor: {
        '@type': 'EducationalOrganization',
        name: 'Akdeniz University',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Antalya',
          addressCountry: 'Türkiye',
        },
      },
      alumniOf: [
        {
          '@type': 'EducationalOrganization',
          name: 'University of Sistan and Baluchestan',
        },
        {
          '@type': 'EducationalOrganization',
          name: 'Payame Noor University',
        },
      ],
      knowsAbout: [
        'Business Administration',
        'Business Analytics',
        'Artificial Intelligence in Business',
        'Structural Equation Modeling (SEM)',
        'Quantitative Research Methodology',
        'Entrepreneurship',
        'Marketing Strategy',
        'Digital Transformation',
        'Sustainability',
      ],
      description: 'Business administration researcher and analytics professional with interdisciplinary expertise in AI, quantitative modeling, and management science.',
      url: getSiteUrl(),
    };
  } else if (type === 'ScholarlyArticle') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'ScholarlyArticle',
      headline: data?.title || 'Smart Experience and Green Health Tourism',
      author: [
        {
          '@type': 'Person',
          name: 'Zohreh Amiri Sardari',
        },
      ],
      publication: {
        '@type': 'PublicationEvent',
        publishedIn: {
          '@type': 'Periodical',
          name: 'Sustainability',
          issn: '2071-1050',
        },
      },
      datePublished: '2024',
      description: data?.abstract,
    };
  } else if (type === 'BlogPosting') {
    schema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: data?.title,
      description: data?.excerpt,
      author: {
        '@type': 'Person',
        name: data?.author || 'Zohreh Amiri Sardari',
      },
      datePublished: data?.publishedAt,
      dateModified: data?.updatedAt || data?.publishedAt,
      publisher: {
        '@type': 'Person',
        name: 'Zohreh Amiri Sardari',
      },
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
