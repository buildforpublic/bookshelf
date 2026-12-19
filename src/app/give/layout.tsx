import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Support Literacy NGOs',
  description:
    'Literacy organisations around the world you can support, from prison book programmes to reading charities for children.',
  alternates: { canonical: '/give' },
  openGraph: {
    title: 'Support Literacy NGOs | Bookshelf',
    description:
      'Literacy organisations around the world you can support, from prison book programmes to reading charities for children.',
    url: '/give',
    images: ['/preview-grid.png'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
