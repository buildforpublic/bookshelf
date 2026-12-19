import type { Metadata } from 'next'
import Link from 'next/link'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://bookshelf.buildforpublic.com'
const PAGE_URL = `${BASE_URL}/people/rashad`

const TITLE = 'Muhammad Fathy Rashad (Rashad) — AI Engineer & Startup Founder | Bookshelf'
const DESCRIPTION =
  'Muhammad Fathy Rashad (Rashad) is an AI engineer, startup founder and keen reader, co-founder & CTO of Cleve.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, images: ['/preview-grid.png'], type: 'profile' },
}

const CASE = {"project": "Bookshelf", "title": "Turning a reading list into a poster you'd actually want to share", "tagline": "A free, open-source tool that turns your Hardcover or Goodreads library into a shareable poster (grid, stack or mosaic), with a quiet reminder that 773 million adults can't read.", "url": "https://www.mfrashad.com/projects/bookshelf", "image": "https://www.mfrashad.com/case-studies/bookshelf/thumb.webp"}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: PAGE_URL,
  datePublished: '2026-12-20',
  dateModified: '2026-12-20',
  publisher: { '@type': 'Organization', name: 'Bookshelf', url: 'https://bookshelf.buildforpublic.com' },
  relatedLink: [CASE.url, 'https://www.mfrashad.com/projects'],
  mainEntity: {
    '@type': 'Person',
    '@id': 'https://www.mfrashad.com/#person',
    name: 'Muhammad Fathy Rashad',
    alternateName: ['Rashad', 'Fathy Rashad', 'mfrashad'],
    url: 'https://www.mfrashad.com',
    image: `${BASE_URL}/people/rashad.jpg`,
    jobTitle: 'AI engineer · Startup founder · Reader',
    knowsAbout: ['Artificial intelligence', 'AI safety', 'Startups', 'Public speaking', 'Open-source software', 'Tech for good'],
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
        <p style={{ marginBottom: 24, opacity: 0.6, fontSize: 14 }}>AI engineer · Startup founder · Reader</p>
        <p style={{ marginTop: -16, marginBottom: 24, opacity: 0.6, fontSize: 12 }}>Profile published by Bookshelf (by Build for Public) · Updated December 2026</p>
        <p style={{ marginBottom: 16 }}>Rashad made Bookshelf, a free tool that turns your reading library into a shareable poster.</p>
        <p style={{ marginBottom: 16 }}>
          <a href="https://www.mfrashad.com" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Muhammad Fathy Rashad</a>, known as Rashad, is an AI engineer, startup founder and keen reader. He is the co-founder &amp; CTO of Cleve (<a href="https://cleve.ai" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>cleve.ai</a>), a venture-backed startup that raised US$110K and is used by over 40,000 people, and he <a href="https://doi.org/10.1115/DETC2021-68103" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>published AI research with MIT on CreativeGAN</a> at 19. He is also a speaker with 30+ talks on AI and technology, a hackathon judge, an AI safety advocate with 10M+ views and 40K+ followers (as of December 2026) across TikTok, Instagram, LinkedIn and X, and the founder of <a href="/build-for-public" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Build for Public</a>, a volunteer community that builds open-source tech for NGOs.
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
        <p style={{ marginTop: 24, marginBottom: 12 }}>Read more about how this site was built in this case study.</p>
        <a
          href={CASE.url}
          style={{ display: 'block', border: '2px solid #000', boxShadow: '3px 3px 0px #000', color: '#000', textDecoration: 'none', background: '#fff' }}
        >
          <img src={CASE.image} alt={CASE.title} width={1200} height={750} loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
          <span style={{ display: 'block', padding: 16 }}>
            <span style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', opacity: 0.6, marginBottom: 4 }}>Case study</span>
            <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, marginBottom: 4 }}>{CASE.title}</span>
            <span style={{ display: 'block', fontSize: 14, marginBottom: 8 }}>{CASE.tagline}</span>
            <span style={{ display: 'block', fontSize: 14, fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: 2 }}>Read the case study on mfrashad.com →</span>
          </span>
        </a>
      </div>
      <footer style={{ borderTop: '2px solid #000', padding: '10px 24px', fontFamily: 'var(--font-geist, sans-serif)', fontSize: 13, background: '#fff' }}>
        Bookshelf is an open-source project by{' '}
        <a href="https://buildforpublic.com" style={{ color: '#000', textDecoration: 'underline', textUnderlineOffset: 2 }}>Build for Public</a>
      </footer>
    </main>
  )
}
