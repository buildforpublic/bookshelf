import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Import Your Goodreads Library',
  description:
    'Upload your Goodreads CSV export to turn your reading history into a Bookshelf poster.',
  alternates: { canonical: '/import/goodreads' },
  openGraph: {
    title: 'Import Your Goodreads Library | Bookshelf',
    description:
      'Upload your Goodreads CSV export to turn your reading history into a Bookshelf poster.',
    url: '/import/goodreads',
    images: ['/preview-grid.png'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
