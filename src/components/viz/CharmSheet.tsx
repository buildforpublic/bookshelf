'use client';

import { useMemo, useRef, useState, useEffect, useCallback } from 'react';
import type { Book, Shelf } from '@/lib/types';
import { hashColor, spineTextColor } from '@/lib/spine';
import { exportNodeToPng } from '@/lib/image-export';

// ── Physical layout constants (all in millimetres for true print sizing) ──
const SPINE_MM = 5;            // spine strip width between back and front
const A4_PRINTABLE_W = 190;    // A4 width (210mm) minus the 10mm @page margins
const UNIT_GAP_MM = 3;         // gap between wrap units (cutting room)
const COVER_RATIO = 0.66;      // cover width / cover height (typical book)

const SIZE_MIN = 18;
const SIZE_MAX = 35;
const SIZE_DEFAULT = 25;       // ≈ 1 inch, matches the reference mini books

const KEY_SELECTED = 'book-poster:charm-selected';
const KEY_SIZE = 'book-poster:charm-size';
const KEY_GUIDES = 'book-poster:charm-guides';
const KEY_SPINE = 'book-poster:charm-spine';
const KEY_MIRROR_BACK = 'book-poster:charm-mirror-back';

interface CharmSheetProps {
  shelves: Shelf[];
}

// Sample the binding-edge color of a (CORS-enabled) cover so the spine blends into
// the cover art. In the wrap layout the spine abuts the front cover's LEFT edge on
// both sides (the back is a mirror of the front), so averaging that edge gives a
// seamless spine. Returns { bg, text } or null if the image can't be read.
function computeSpineColor(img: HTMLImageElement): { bg: string; text: string } | null {
  try {
    const w = 24, h = 36, edgeCols = 3;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, w, h);
    const { data } = ctx.getImageData(0, 0, edgeCols, h); // leftmost columns
    let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 8) continue; // skip transparent pixels
      r += data[i]; g += data[i + 1]; b += data[i + 2]; n += 1;
    }
    if (n === 0) return null;
    r = Math.round(r / n); g = Math.round(g / n); b = Math.round(b / n);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return { bg: `rgb(${r}, ${g}, ${b})`, text: luminance > 0.5 ? '#1a1a1a' : '#ffffff' };
  } catch {
    return null;
  }
}

// A single cover face: real cover image (optionally transformed) or initial fallback.
// `faceTransform` flips the back face (mirror or 180° rotation); `onSpineColor`
// (front face only) reports the sampled binding-edge color once loaded.
function CoverFace({ book, faceTransform, onSpineColor }: { book: Book; faceTransform?: string; onSpineColor?: (c: { bg: string; text: string }) => void }) {
  const color = hashColor(book.title);
  const textColor = spineTextColor(color);
  const initial = book.title.trim()[0]?.toUpperCase() ?? '?';

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      {/* Fallback layer — colored card with the title initial */}
      <div style={{
        position: 'absolute', inset: 0,
        background: color, color: textColor,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '1mm', gap: '0.5mm',
        transform: faceTransform,
      }}>
        <span style={{ fontSize: '4mm', fontWeight: 700, lineHeight: 1 }}>{initial}</span>
        <span style={{
          fontSize: '1.6mm', fontWeight: 500, opacity: 0.85,
          textAlign: 'center', lineHeight: 1.2, overflow: 'hidden',
          display: '-webkit-box', WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical' as const, wordBreak: 'break-word' as const,
        }}>
          {book.title}
        </span>
      </div>
      {book.coverProxiedUrl && (
        <img
          src={book.coverProxiedUrl}
          alt={book.title}
          crossOrigin="anonymous"
          loading="eager"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
          onLoad={(e) => {
            if (!onSpineColor) return;
            const c = computeSpineColor(e.currentTarget as HTMLImageElement);
            if (c) onSpineColor(c);
          }}
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover', display: 'block',
            transform: faceTransform,
          }}
        />
      )}
    </div>
  );
}

// One foldable wrap: [ back (mirrored) | spine | front ] as a single cut-out strip.
// The spine background is sampled from the cover's binding edge (falls back to a
// deterministic color until the image loads, or for cover-less books).
function WrapUnit({ book, coverMm, showGuides, showSpine, mirrorBack }: { book: Book; coverMm: number; showGuides: boolean; showSpine: boolean; mirrorBack: boolean }) {
  const coverW = coverMm * COVER_RATIO;
  const fallbackColor = hashColor(book.title);
  const [spine, setSpine] = useState<{ bg: string; text: string }>({ bg: fallbackColor, text: spineTextColor(fallbackColor) });
  const foldLine = showGuides ? '0.3mm dashed #ec4899' : 'none';
  // Back face: upside-down 180° rotation by default (for a top fold); horizontal
  // mirror when the user opts into a side fold instead.
  const backTransform = mirrorBack ? 'scaleX(-1)' : 'rotate(180deg)';

  return (
    <div
      data-testid="charm-wrap-unit"
      style={{
        display: 'flex',
        height: `${coverMm}mm`,
        outline: showGuides ? '0.25mm solid #9ca3af' : 'none',
        background: '#fff',
      }}
    >
      {/* Back cover — flipped so it reads correctly once folded */}
      <div style={{ width: `${coverW}mm`, height: '100%', borderRight: foldLine }}>
        <CoverFace book={book} faceTransform={backTransform} />
      </div>
      {/* Spine — sampled to match the cover edge; hidden when the toggle is off */}
      {showSpine && (
        <div style={{
          width: `${SPINE_MM}mm`, height: '100%',
          background: spine.bg, color: spine.text,
          borderRight: foldLine,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden',
        }}>
          <span style={{
            fontSize: '1.5mm', fontWeight: 600, lineHeight: 1,
            whiteSpace: 'nowrap', writingMode: 'vertical-rl', transform: 'rotate(180deg)',
            maxHeight: '100%', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>
            {book.title}
          </span>
        </div>
      )}
      {/* Front cover */}
      <div style={{ width: `${coverW}mm`, height: '100%' }}>
        <CoverFace book={book} onSpineColor={setSpine} />
      </div>
    </div>
  );
}

// A small selectable cover tile for the picker (above the sheet).
function PickerTile({ book, selected, onToggle }: { book: Book; selected: boolean; onToggle: () => void }) {
  const color = hashColor(book.title);
  const textColor = spineTextColor(color);
  const initial = book.title.trim()[0]?.toUpperCase() ?? '?';

  return (
    <button
      type="button"
      data-testid="charm-picker-tile"
      title={`${book.title}${book.authors?.[0]?.name ? ` — ${book.authors[0].name}` : ''}`}
      onClick={onToggle}
      aria-pressed={selected}
      style={{
        position: 'relative', width: 56, height: 84, padding: 0,
        border: selected ? '2px solid #000' : '2px solid #d6d3d1',
        borderRadius: 4, overflow: 'hidden', cursor: 'pointer',
        background: color,
        boxShadow: selected ? '2px 2px 0px #000' : 'none',
        opacity: selected ? 1 : 0.4,
        transition: 'opacity 0.12s, box-shadow 0.12s',
        flexShrink: 0,
      }}
    >
      <div style={{
        position: 'absolute', inset: 0, color: textColor,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: '4px 3px', gap: 2,
      }}>
        <span style={{ fontSize: 18, fontWeight: 700, lineHeight: 1 }}>{initial}</span>
        <span style={{
          fontSize: 7, fontWeight: 500, opacity: 0.85, textAlign: 'center', lineHeight: 1.2,
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const,
          overflow: 'hidden', wordBreak: 'break-word' as const,
        }}>
          {book.title}
        </span>
      </div>
      {book.coverProxiedUrl && (
        <img
          src={book.coverProxiedUrl}
          alt=""
          loading="lazy"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      )}
      {selected && (
        <span style={{
          position: 'absolute', top: 2, right: 2, width: 16, height: 16,
          borderRadius: '50%', background: '#000', color: '#fff200',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, fontWeight: 800, lineHeight: 1, border: '1px solid #fff200',
        }}>
          ✓
        </span>
      )}
    </button>
  );
}

// Finished-charm sample photos + a quick assembly tutorial. Pure reference,
// hidden from print. Shows people what the printed sheet becomes IRL.
const SAMPLES: { src: string; caption: string }[] = [
  { src: '/samples/charm-printed-sheet.webp', caption: 'Print the sheet on a home printer, then cut each cover out.' },
  { src: '/samples/charm-in-hand.webp', caption: 'Folded into tiny 3D books — about 1 inch tall.' },
  { src: '/samples/charm-keychain.webp', caption: 'Add a jump ring + keychain and you have a charm.' },
  { src: '/samples/charm-on-laptop.webp', caption: 'A whole shelf of your reads, in your pocket.' },
];

const STEPS: { emoji: string; title: string; body: string }[] = [
  { emoji: '🖨', title: 'Print', body: 'Print the A4 sheet at 100% scale (no “fit to page”). Thicker paper or a quick laminate makes sturdier charms.' },
  { emoji: '✂️', title: 'Cut', body: 'Cut out each [ back · spine · front ] strip along the grey outline. Keep the dashed lines — those are your folds.' },
  { emoji: '🧱', title: 'Add thickness', body: 'Stack a sliver of foam double-sided tape, polymer clay, or a few layers of cardstock as the “pages”, then wrap the strip around it.' },
  { emoji: '🔑', title: 'Finish', body: 'Fold front + back over the core and glue. Add a jump ring through the spine for a keychain, necklace, or zipper charm.' },
];

function SampleGallery() {
  return (
    <div
      className="charm-no-print"
      style={{
        display: 'flex', flexDirection: 'column', gap: 16,
        marginBottom: 8, paddingBottom: 20, borderBottom: '2px solid #000',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: '#000' }}>
          What you&apos;ll make 📚
        </span>
        <span style={{ fontFamily: 'var(--font-geist, sans-serif)', fontSize: 13, color: '#666' }}>
          Each printed strip folds into a real, tiny 3D book — perfect as a keychain or charm.
        </span>
      </div>

      {/* Sample photos */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14 }}>
        {SAMPLES.map((s) => (
          <figure key={s.src} style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <img
              src={s.src}
              alt={s.caption}
              loading="lazy"
              style={{
                width: '100%', aspectRatio: '3 / 4', objectFit: 'cover',
                border: '2px solid #000', borderRadius: 6,
                boxShadow: '3px 3px 0px #000', display: 'block', background: '#f5f5f4',
              }}
            />
            <figcaption style={{ fontFamily: 'var(--font-geist, sans-serif)', fontSize: 12, color: '#57534e', lineHeight: 1.35 }}>
              {s.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Assembly steps */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 4 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: '#000' }}>
          How to assemble 🛠
        </span>
      </div>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, counterReset: 'step' }}>
        {STEPS.map((step, i) => (
          <li
            key={step.title}
            style={{
              display: 'flex', gap: 10, alignItems: 'flex-start',
              border: '2px solid #000', borderRadius: 6, padding: '10px 12px',
              background: '#fff', boxShadow: '2px 2px 0px #000',
            }}
          >
            <span style={{
              flexShrink: 0, width: 26, height: 26, borderRadius: '50%',
              background: '#000', color: '#fff200',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 14, lineHeight: 1,
            }}>
              {i + 1}
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: '#000' }}>
                {step.emoji} {step.title}
              </span>
              <span style={{ fontFamily: 'var(--font-geist, sans-serif)', fontSize: 12.5, color: '#57534e', lineHeight: 1.4 }}>
                {step.body}
              </span>
            </div>
          </li>
        ))}
      </ol>

      {/* Optional NFC tip */}
      <div style={{
        display: 'flex', gap: 10, alignItems: 'flex-start',
        border: '2px dashed #000', borderRadius: 6, padding: '10px 12px', background: '#fffce5',
      }}>
        <span style={{ fontSize: 18, lineHeight: 1.2 }}>📡</span>
        <span style={{ fontFamily: 'var(--font-geist, sans-serif)', fontSize: 12.5, color: '#57534e', lineHeight: 1.4 }}>
          <strong style={{ color: '#000' }}>Optional — go smart:</strong> tuck a mini NFC tag inside the spine before you fold (see the video below).
          Program it to open the book&apos;s page, a review, or your whole library — then a phone tap brings the charm to life.
        </span>
      </div>

      {/* Demo video — finished keychain with a mini NFC tag inside */}
      <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center', marginTop: 4 }}>
        <video
          src="/samples/charm-nfc-demo.mp4"
          poster="/samples/charm-nfc-poster.webp"
          controls
          loop
          muted
          playsInline
          preload="none"
          style={{
            height: '80vh', maxHeight: 760, width: 'auto', maxWidth: '100%',
            aspectRatio: '9 / 16', objectFit: 'cover',
            border: '2px solid #000', borderRadius: 8,
            boxShadow: '4px 4px 0px #000', display: 'block', background: '#f5f5f4',
          }}
        />
        <figcaption style={{ fontFamily: 'var(--font-geist, sans-serif)', fontSize: 13, color: '#57534e', lineHeight: 1.4, textAlign: 'center', maxWidth: 460 }}>
          This one hides a mini NFC tag inside the spine — tap your phone and it can open the book&apos;s page, your library, anything.
        </figcaption>
      </figure>
    </div>
  );
}

const btnStyle = (active?: boolean): React.CSSProperties => ({
  fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13,
  border: '2px solid #000', padding: '4px 12px', cursor: 'pointer',
  background: active ? '#000' : '#fff',
  color: active ? '#fff200' : '#000',
  boxShadow: active ? 'none' : '2px 2px 0px #000',
  transition: 'all 0.1s', whiteSpace: 'nowrap' as const,
});

export function CharmSheet({ shelves }: CharmSheetProps) {
  const allBooks = useMemo(() => shelves.flatMap((s) => s.books), [shelves]);
  const allIds = useMemo(() => allBooks.map((b) => b.id as string), [allBooks]);

  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set(allIds));
  const [coverMm, setCoverMm] = useState(SIZE_DEFAULT);
  const [showGuides, setShowGuides] = useState(true);
  const [showSpine, setShowSpine] = useState(true);
  const [mirrorBack, setMirrorBack] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);

  // Restore persisted settings (selection, size, guides) once on mount.
  useEffect(() => {
    try {
      const savedSel = sessionStorage.getItem(KEY_SELECTED);
      if (savedSel) {
        const ids: string[] = JSON.parse(savedSel);
        setSelectedIds(new Set(ids.filter((id) => allIds.includes(id))));
      }
    } catch {}
    const savedSize = sessionStorage.getItem(KEY_SIZE);
    if (savedSize) setCoverMm(Number(savedSize));
    setShowGuides(sessionStorage.getItem(KEY_GUIDES) !== '0');
    setShowSpine(sessionStorage.getItem(KEY_SPINE) !== '0');
    setMirrorBack(sessionStorage.getItem(KEY_MIRROR_BACK) === '1');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const persistSelection = useCallback((set: Set<string>) => {
    try { sessionStorage.setItem(KEY_SELECTED, JSON.stringify([...set])); } catch {}
  }, []);

  const toggle = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      persistSelection(next);
      return next;
    });
  }, [persistSelection]);

  const selectAll = () => { const next = new Set(allIds); setSelectedIds(next); persistSelection(next); };
  const selectNone = () => { const next = new Set<string>(); setSelectedIds(next); persistSelection(next); };

  const setSize = (v: number) => { setCoverMm(v); sessionStorage.setItem(KEY_SIZE, String(v)); };
  const toggleGuides = (on: boolean) => { setShowGuides(on); sessionStorage.setItem(KEY_GUIDES, on ? '1' : '0'); };
  const toggleSpine = (on: boolean) => { setShowSpine(on); sessionStorage.setItem(KEY_SPINE, on ? '1' : '0'); };
  const toggleMirrorBack = (on: boolean) => { setMirrorBack(on); sessionStorage.setItem(KEY_MIRROR_BACK, on ? '1' : '0'); };

  const selectedBooks = useMemo(
    () => allBooks.filter((b) => selectedIds.has(b.id as string)),
    [allBooks, selectedIds],
  );

  const handlePrint = () => { window.print(); };

  const handleDownload = async () => {
    if (!sheetRef.current || selectedBooks.length === 0) return;
    setDownloading(true);
    try {
      await exportNodeToPng(sheetRef.current, 'mini-book-charms.png');
    } finally {
      setDownloading(false);
    }
  };

  if (allBooks.length === 0) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* ── End-result samples + assembly tutorial (shown first) ── */}
      <SampleGallery />

      {/* ── Control bar ── */}
      <div
        className="charm-no-print"
        style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}
      >
        <button type="button" style={btnStyle()} onClick={selectAll}>Select all</button>
        <button type="button" style={btnStyle()} onClick={selectNone}>Select none</button>
        <span style={{ fontFamily: 'var(--font-geist, sans-serif)', fontSize: 13, color: '#666' }}>
          {selectedBooks.length} of {allBooks.length} selected
        </span>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-geist, sans-serif)', fontSize: 13, color: '#333', userSelect: 'none' }}>
          Size
          <input
            type="range" min={SIZE_MIN} max={SIZE_MAX} step={1} value={coverMm}
            onChange={(e) => setSize(Number(e.target.value))}
            style={{ width: 100, accentColor: '#000', cursor: 'pointer' }}
          />
          <span style={{ minWidth: 36, fontWeight: 700 }}>{coverMm}mm</span>
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-geist, sans-serif)', fontSize: 13, color: '#333', cursor: 'pointer', userSelect: 'none' }}>
          <input type="checkbox" checked={showGuides} onChange={(e) => toggleGuides(e.target.checked)} style={{ accentColor: '#000' }} />
          Cut/fold guides ✂️
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-geist, sans-serif)', fontSize: 13, color: '#333', cursor: 'pointer', userSelect: 'none' }}>
          <input type="checkbox" checked={showSpine} onChange={(e) => toggleSpine(e.target.checked)} style={{ accentColor: '#000' }} />
          Show spine 📕
        </label>

        <label title="Back is upside-down by default (top fold). Turn on to mirror it instead (side fold)." style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-geist, sans-serif)', fontSize: 13, color: '#333', cursor: 'pointer', userSelect: 'none' }}>
          <input type="checkbox" checked={mirrorBack} onChange={(e) => toggleMirrorBack(e.target.checked)} style={{ accentColor: '#000' }} />
          Mirror back 🔁
        </label>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
          <button
            type="button"
            data-testid="charm-download-png"
            onClick={handleDownload}
            disabled={downloading || selectedBooks.length === 0}
            style={{ ...btnStyle(), opacity: downloading || selectedBooks.length === 0 ? 0.5 : 1, cursor: downloading ? 'wait' : 'pointer' }}
          >
            ⬇ Download PNG
          </button>
          <button
            type="button"
            data-testid="charm-print"
            onClick={handlePrint}
            disabled={selectedBooks.length === 0}
            style={{ ...btnStyle(true), boxShadow: '2px 2px 0px #666', opacity: selectedBooks.length === 0 ? 0.5 : 1 }}
          >
            🖨 Print
          </button>
        </div>
      </div>

      {/* ── Picker: tap covers to include/exclude ── */}
      <div className="charm-no-print" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 11, color: '#78716c', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
          Tap a cover to add or remove it from the sheet
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {allBooks.map((book) => (
            <PickerTile
              key={book.id as string}
              book={book}
              selected={selectedIds.has(book.id as string)}
              onToggle={() => toggle(book.id as string)}
            />
          ))}
        </div>
      </div>

      {/* ── Printable A4 sheet ── */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <span className="charm-no-print" style={{ fontFamily: 'var(--font-geist, sans-serif)', fontSize: 12, color: '#888' }}>
          A4 sheet preview · each strip folds in three around a foam base
        </span>
        <div
          ref={sheetRef}
          className="charm-print-area"
          data-testid="charm-sheet"
          style={{
            width: `${A4_PRINTABLE_W}mm`,
            maxWidth: '100%',
            background: '#fff',
            padding: '4mm',
            display: 'flex',
            flexWrap: 'wrap',
            gap: `${UNIT_GAP_MM}mm`,
            alignContent: 'flex-start',
            border: '1px solid #e7e5e4',
            boxShadow: '0 1px 6px rgba(0,0,0,0.08)',
          }}
        >
          {selectedBooks.length === 0 ? (
            <div className="charm-no-print" style={{ width: '100%', textAlign: 'center', padding: '24mm 0', color: '#a8a29e', fontFamily: 'var(--font-geist, sans-serif)', fontSize: 14 }}>
              No books selected — tap covers above to add them.
            </div>
          ) : (
            selectedBooks.map((book) => (
              <WrapUnit key={book.id as string} book={book} coverMm={coverMm} showGuides={showGuides} showSpine={showSpine} mirrorBack={mirrorBack} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
