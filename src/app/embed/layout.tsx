import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Embedded Library',
  description:
    'Embedded Bookshelf reading library.',
  alternates: { canonical: '/embed' },
  openGraph: {
    title: 'Embedded Library | Bookshelf',
    description:
      'Embedded Bookshelf reading library.',
    url: '/embed',
    images: ['/preview-grid.png'],
  },
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
