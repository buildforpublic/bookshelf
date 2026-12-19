import type { Metadata } from 'next'
import Link from 'next/link'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://bookshelf.buildforpublic.com'
const PAGE_URL = `${BASE_URL}/build-for-public`

const TITLE = 'Build for Public — a home for builders making tech for NGOs'
const DESCRIPTION =
  'Build for Public is a place for builders who want their side projects to matter.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, images: ['/preview-grid.png'], type: 'website' },
}

const CASES: Record<string, { url: string }> = {"buildforpublic": {"url": "https://www.mfrashad.com/projects/buildforpublic"}, "pocketofpink": {"url": "https://www.mfrashad.com/projects/pocketofpink"}, "jomjelas": {"url": "https://www.mfrashad.com/projects/jomjelas"}, "voicenglish": {"url": "https://www.mfrashad.com/projects/voicenglish"}, "titiklab": {"url": "https://www.mfrashad.com/projects/titiklab"}, "openngo": {"url": "https://www.mfrashad.com/projects/openngo"}, "clublist": {"url": "https://www.mfrashad.com/projects/clublist"}, "bookshelf": {"url": "https://www.mfrashad.com/projects/bookshelf"}}

const CASE = {"project": "Build for Public", "title": "Building a volunteer team that ships free websites for NGOs", "tagline": "A digital-volunteering movement where builders make free, open-source websites for NGOs in a day, then hand them over so the staff can keep them running with AI.", "url": "https://www.mfrashad.com/projects/buildforpublic", "image": "https://www.mfrashad.com/case-studies/buildforpublic/thumb.webp"}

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
    description: 'Build for Public is a place for builders who want their side projects to matter.',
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
        <p style={{ marginBottom: 24, opacity: 0.6, fontSize: 14 }}>A home for builders who want their side projects to matter.</p>
        <p style={{ marginBottom: 16 }}>
          Build for Public is a place for builders who want their side projects to matter. Volunteers use their spare hours to make open-source tools that NGOs, nonprofits and community groups would otherwise never get, for free and in public.
        </p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, marginTop: 28, marginBottom: 8 }}>Built to be handed over</h2>
        <p style={{ marginBottom: 16 }}>
          The goal is a tool the NGO keeps running itself. The last part of every project is training: volunteers teach the staff to use AI to change and maintain what was made, so nobody has to phone a developer afterwards.
        </p>
        <p style={{ marginBottom: 16 }}>
          That is possible now because AI has made building and maintaining software cheap. A professional can put together a useful tool in 1–3 hours of volunteered time, which is a small enough favour for most people to say yes.
        </p>
        <p style={{ marginBottom: 16 }}>
          Many NGOs and nonprofits have no tech support and can&apos;t pay agencies. Build for Public is non-commercial, and what it makes is public infrastructure, built for the people who use it.
        </p>
        <a
          href={CASE.url}
          style={{ display: 'block', marginBottom: 24, border: '2px solid #000', boxShadow: '3px 3px 0px #000', color: '#000', textDecoration: 'none', background: '#fff' }}
        >
          <img src={CASE.image} alt={CASE.title} width={1200} height={750} loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
          <span style={{ display: 'block', padding: 16 }}>
            <span style={{ display: 'block', fontSize: 12, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', opacity: 0.6, marginBottom: 4 }}>Case study</span>
            <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, marginBottom: 4 }}>{CASE.title}</span>
            <span style={{ display: 'block', fontSize: 14, marginBottom: 8 }}>{CASE.tagline}</span>
            <span style={{ display: 'block', fontSize: 14, fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: 2 }}>Read the case study on mfrashad.com →</span>
          </span>
        </a>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, marginTop: 28, marginBottom: 8 }}>Join in</h2>
        <ul style={{ marginBottom: 16, paddingLeft: 20, listStyle: 'disc' }}>
          <li>Volunteers form teams around real NGO problems.</li>
          <li>NGOs bring a problem and a contact person for a few short calls.</li>
          <li>A public projects board lists open requests anyone can pick up.</li>
        </ul>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, marginTop: 28, marginBottom: 8 }}>Projects built with Build for Public</h2>
        <ul style={{ marginBottom: 16, paddingLeft: 20, listStyle: 'disc' }}>
          <li><a href="https://www.pocketofpink.com" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Pocket of Pink</a> — youth-led feminist non-profit in Malaysia · <a href={CASES.pocketofpink.url} style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>case study</a></li>
          <li><a href="https://www.jomjelas.com" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Jom Jelas</a> — GE16 youth manifesto campaign · <a href={CASES.jomjelas.url} style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>case study</a></li>
          <li><a href="https://www.voice-nglish.com" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>VOICE English Initiative</a> — English-learning nonprofit community in Indonesia · <a href={CASES.voicenglish.url} style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>case study</a></li>
          <li><a href="https://www.humaine-movement.com" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>HumAIne</a> — a global movement, started in Kuala Lumpur, for using AI while staying human · <a href={"https://www.mfrashad.com/projects/humaine"} style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>case study</a></li>
          <li><a href="https://www.titiklab.org" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>TitikLab</a> — preserving Bajau Tagunggu' kulintangan music, with Sulimbag Jawtee · <a href={CASES.titiklab.url} style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>case study</a></li>
          <li><a href="https://www.openngo.my" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Open NGO Directory</a> — open directory and API of Malaysian NGOs and volunteer roles · <a href={CASES.openngo.url} style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>case study</a></li>
          <li><a href="https://www.clublist.my" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Clublist</a> — directory of Malaysian communities and clubs · <a href={CASES.clublist.url} style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>case study</a></li>
          <li><a href="https://bookshelf.buildforpublic.com" style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>Bookshelf</a> <em>(this site)</em> — the reading-library poster maker you are on now, a side project turned public tool · <a href={CASES.bookshelf.url} style={{ textDecoration: 'underline', textUnderlineOffset: 2 }}>case study</a></li>
        </ul>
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
