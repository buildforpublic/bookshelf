import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Import Your Hardcover Library',
  description:
    'Connect Hardcover with your API key to sync your read books into a Bookshelf poster.',
  alternates: { canonical: '/import/hardcover' },
  openGraph: {
    title: 'Import Your Hardcover Library | Bookshelf',
    description:
      'Connect Hardcover with your API key to sync your read books into a Bookshelf poster.',
    url: '/import/hardcover',
    images: ['/preview-grid.png'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
