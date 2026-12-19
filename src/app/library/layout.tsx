import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Your Library — Build a Reading Poster',
  description:
    'Arrange your books and export a shareable reading poster in square, story, wide or portrait formats.',
  alternates: { canonical: '/library' },
  openGraph: {
    title: 'Your Library — Build a Reading Poster | Bookshelf',
    description:
      'Arrange your books and export a shareable reading poster in square, story, wide or portrait formats.',
    url: '/library',
    images: ['/preview-grid.png'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
