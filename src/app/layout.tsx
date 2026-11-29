import type { Metadata } from 'next';
import './globals.css';
import StructuredData from '@/components/StructuredData';
import { getSiteUrl } from '@/lib/site-url';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Zohreh Amiri Sardari | Academic, Research & Business Analytics Portfolio',
  description:
    'Official academic portfolio of Zohreh Amiri Sardari, Ph.D. Researcher in Business Administration at Akdeniz University focusing on Business Analytics, AI in Business, Strategic Management, and Quantitative Research.',
  keywords: [
    'Zohreh Amiri Sardari',
    'Akdeniz University',
    'Business Administration Ph.D.',
    'Business Analytics',
    'AI in Business',
    'Structural Equation Modeling',
    'Quantitative Research',
    'Digital Transformation',
  ],
  authors: [{ name: 'Zohreh Amiri Sardari' }],
  openGraph: {
    title: 'Zohreh Amiri Sardari | Academic & Research Portfolio',
    description:
      'Interdisciplinary researcher bridging management science, quantitative analytics, and artificial intelligence.',
    url: siteUrl,
    siteName: 'Zohreh Amiri Sardari Academic Portfolio',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-[#070C18] text-[#F8FAFC]">
        <StructuredData type="Person" />
        {children}
      </body>
    </html>
  );
}
