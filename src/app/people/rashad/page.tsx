import type { Metadata } from 'next'
import Link from 'next/link'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://bookshelf.buildforpublic.com'
const PAGE_URL = `${BASE_URL}/people/rashad`

const TITLE = 'Muhammad Fathy Rashad (Rashad) | Bookshelf'
const DESCRIPTION =
  'Muhammad Fathy Rashad (Rashad) is an AI engineer and the co-founder & CTO of Cleve. Rashad made Bookshelf, a free tool that turns your reading library into a shareable poster.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: 'profile' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: PAGE_URL,
  mainEntity: {
    '@type': 'Person',
    '@id': 'https://www.mfrashad.com/#person',
    name: 'Muhammad Fathy Rashad',
    alternateName: ['Rashad', 'Fathy Rashad', 'mfrashad'],
    url: 'https://www.mfrashad.com',
    image: `${BASE_URL}/people/rashad.jpg`,
    jobTitle: 'AI Engineer, Co-founder & CTO at Cleve',
    worksFor: { '@type': 'Organization', name: 'Cleve', url: 'https://cleve.ai' },
    sameAs: [
      'https://www.mfrashad.com',
      'https://linkedin.com/in/mfathyrashad',
      'https://github.com/mfrashad',
      'https://instagram.com/rashadventure',
      'https://tiktok.com/@rashadventure',
      'https://x.com/rashadventure',
      'https://scholar.google.com/citations?user=XW8ymIgAAAAJ',
    ],
  },
}

export default function RashadPage() {
  return (
    <main style={{ background: '#fff', minHeight: '100vh' }}>
      <header style={{ background: '#fff200', borderBottom: '2px solid #000', padding: '10px 20px' }}>
        <Link href="/" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: '#000', textDecoration: 'none', letterSpacing: '-0.01em' }}>
          ← Bookshelf
        </Link>
      </header>
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '72px 24px', fontFamily: 'var(--font-geist, sans-serif)', color: '#000', lineHeight: 1.65 }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <img
          src="/people/rashad.jpg"
          alt="Muhammad Fathy Rashad"
          width={96}
          height={96}
          style={{ width: 96, height: 96, borderRadius: '50%', objectFit: 'cover', marginBottom: 16 }}
        />
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 40, lineHeight: 1.1, marginBottom: 8 }}>Muhammad Fathy Rashad</h1>
        <p style={{ marginBottom: 24, opacity: 0.6, fontSize: 14 }}>Rashad · AI engineer · Co-founder &amp; CTO at Cleve</p>
        <p style={{ marginBottom: 16 }}>Rashad made Bookshelf, a free tool that turns your reading library into a shareable poster. <a href="/build-for-public" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>More about Build for Public</a>.</p>
        <p style={{ marginBottom: 16 }}>
          <a href="https://www.mfrashad.com" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Muhammad Fathy Rashad</a>, who goes by Rashad, is an AI engineer and the
          co-founder &amp; CTO of Cleve (<a href="https://cleve.ai" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>cleve.ai</a>), a venture-backed startup that raised
          US$110K and is used by over 40,000 people. He published research with MIT on CreativeGAN at 19, has given 30+ talks
          on AI and technology, and judges hackathons. He also makes advocacy content on AI safety for 40K+ followers across
          TikTok, Instagram, LinkedIn and X, and founded Build for Public
          (<a href="https://buildforpublic.com" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>buildforpublic.com</a>), a volunteer community that builds open-source
          tech for NGOs and the public good.
        </p>
        <p style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 12, fontSize: 14, opacity: 0.8 }}>
          Founder of{' '}
          <a href="https://buildforpublic.com">
            <img src="/people/buildforpublic-logo.png" alt="Build for Public" style={{ height: 28, width: 'auto' }} />
          </a>
        </p>
        <p style={{ marginBottom: 16 }}>
          Website: <a href="https://www.mfrashad.com" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>mfrashad.com</a> ·{' '}
          <a href="https://linkedin.com/in/mfathyrashad" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>LinkedIn</a> ·{' '}
          <a href="https://github.com/mfrashad" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>GitHub</a> ·{' '}
          <a href="https://instagram.com/rashadventure" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Instagram</a>
        </p>
      </div>
      <footer style={{ borderTop: '2px solid #000', padding: '10px 24px', fontFamily: 'var(--font-geist, sans-serif)', fontSize: 13, background: '#fff' }}>
        Bookshelf is an open-source project by{' '}
        <a href="https://buildforpublic.com" style={{ color: '#000', textDecoration: 'underline', textUnderlineOffset: 2 }}>Build for Public</a>
      </footer>
    </main>
  )
}
