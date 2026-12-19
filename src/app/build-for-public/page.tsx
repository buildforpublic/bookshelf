import type { Metadata } from 'next'
import Link from 'next/link'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://bookshelf.buildforpublic.com'
const PAGE_URL = `${BASE_URL}/build-for-public`

const TITLE = 'Build for Public — open-source tech for NGOs'
const DESCRIPTION =
  'Build for Public is a volunteer community that builds open-source tech for the public good.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, images: ['/preview-grid.png'], type: 'website' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  url: PAGE_URL,
  name: 'Build for Public',
  about: {
    '@type': 'Organization',
    '@id': 'https://www.buildforpublic.com/#organization',
    name: 'Build for Public',
    url: 'https://www.buildforpublic.com',
    logo: `${BASE_URL}/people/buildforpublic-logo.png`,
    slogan: 'Build in public for the public.',
    description: 'A volunteer community that builds open-source tech for NGOs and the public good.',
    founder: { '@id': 'https://www.mfrashad.com/#person' },
    sameAs: [
      'https://x.com/build4public',
      'https://instagram.com/build4public',
      'https://github.com/buildforpublic',
    ],
  },
}

export default function BuildForPublicPage() {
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
        <img src="/people/buildforpublic-logo.png" alt="Build for Public" style={{ height: 40, width: 'auto', marginBottom: 16 }} />
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 40, lineHeight: 1.1, marginBottom: 8 }}>Build for Public</h1>
        <p style={{ marginBottom: 24, opacity: 0.6, fontSize: 14 }}>Build in public for the public.</p>
        <p style={{ marginBottom: 16 }}>
          Build for Public is a volunteer community that builds open-source tech for the public good. It connects volunteer
          builders (developers, designers, students and advocates) with NGOs, nonprofits and community groups that need
          software but can&apos;t afford to commission it. Projects are free and built in public, and the code stays open.
        </p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, marginTop: 28, marginBottom: 8 }}>Why</h2>
        <p style={{ marginBottom: 16 }}>
          Most technology, AI included, is built to capture attention and maximise profit. Build for Public is part of a
          parallel ecosystem that runs on non-commercial incentives, so the tools communities need get built too.
        </p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, marginTop: 28, marginBottom: 8 }}>How it works</h2>
        <ul style={{ marginBottom: 16, paddingLeft: 20, listStyle: 'disc' }}>
          <li>Volunteer builders form teams and take on real NGO problems.</li>
          <li>NGOs bring a problem and a point of contact for a few short review calls; the tool is free and open source.</li>
          <li>A public projects board lists open NGO requests and ideas anyone can pick up.</li>
        </ul>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, marginTop: 28, marginBottom: 8 }}>Projects built with Build for Public</h2>
        <ul style={{ marginBottom: 16, paddingLeft: 20, listStyle: 'disc' }}>
          <li><a href="https://www.openngo.my" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Open NGO Directory</a> — directory of Malaysian NGOs and volunteer roles with an open API</li>
          <li><a href="https://bookshelf.buildforpublic.com" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Bookshelf</a> <em>(this site)</em> — turns your reading library into a shareable poster</li>
          <li><a href="https://www.pocketofpink.com" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Pocket of Pink</a> — website for a youth-led feminist non-profit</li>
          <li><a href="https://www.titiklab.org" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>TitikLab</a> — preserving Bajau Tagunggu' kulintangan music</li>
          <li><a href="https://www.jomjelas.com" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Jom Jelas</a> — GE16 youth manifesto campaign site</li>
          <li><a href="https://www.voice-nglish.com" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>VOICE English Initiative</a> — English-learning community in Indonesia</li>
          <li><a href="https://www.clublist.my" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Clublist</a> — directory of Malaysian communities and clubs</li>
        </ul>
        <p style={{ marginBottom: 16 }}>Bookshelf is a Build for Public project, built in public by the community.</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, marginTop: 28, marginBottom: 8 }}>Founder</h2>
        <p style={{ marginBottom: 16 }}>
          Founded by <a href="/people/rashad" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Rashad (Muhammad Fathy Rashad)</a> (
          <a href="https://www.mfrashad.com" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>mfrashad.com</a>).
        </p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, marginTop: 28, marginBottom: 8 }}>Get involved</h2>
        <ul style={{ marginBottom: 16, paddingLeft: 20, listStyle: 'disc' }}>
          <li><a href="https://buildforpublic.com/volunteer" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Volunteer</a></li>
          <li>NGOs: <a href="https://buildforpublic.com/request" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>request a project</a></li>
          <li>Follow @build4public on <a href="https://x.com/build4public" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>X</a> and <a href="https://instagram.com/build4public" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Instagram</a></li>
        </ul>
        <p style={{ marginBottom: 16 }}>
          <a href="https://buildforpublic.com" style={{ display: 'inline-block', background: '#fff200', border: '2px solid #000', padding: '8px 16px', fontWeight: 700, color: '#000', textDecoration: 'none', boxShadow: '3px 3px 0px #000' }}>Visit buildforpublic.com</a>
        </p>
      </div>
      <footer style={{ borderTop: '2px solid #000', padding: '10px 24px', fontFamily: 'var(--font-geist, sans-serif)', fontSize: 13, background: '#fff' }}>
        Bookshelf is an open-source project by{' '}
        <a href="https://buildforpublic.com" style={{ color: '#000', textDecoration: 'underline', textUnderlineOffset: 2 }}>Build for Public</a>
      </footer>
    </main>
  )
}
