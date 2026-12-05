import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import { loadTasteKitScripts } from '#/routes/__root'
import type { DocumentHtmlAttrs } from '#/routes/__root'

/*
  type: place (site-kind other)
  deal: palette oxblood-grey, type vollkorn (Vollkorn / Work Sans), nav nav-split, footer footer-columns,
        rhythm colour-band (close-photo on .ground-brand; type moment: name not used with colour-band),
        buttons arrow, mark dots, offer pair, place bleed, moment picture-develops (film look),
        rooms side (not used).
  canonical TODO: isi domain resmi klien sebelum tayang (<link rel="canonical" href="https://<domain-resmi>/">).
*/

// Stand-in: isi nomor WhatsApp resmi Bara Smash (format internasional tanpa +, contoh '6281234567890') saat tayang.
const WHATSAPP_NUMBER = ''

const DEAL_TOKENS_AND_PAGE_CSS = `
:root {
  --p-bg: #e2e2e2; --p-surface: #d6d6d6; --p-ink: #7d0c14; --p-muted: #7a4a4e;
  --p-accent: #7d0c14; --p-accent-ink: #e2e2e2; --p-action: #7d0c14; --p-action-ink: #e2e2e2;
  --p-inv-bg: #7d0c14; --p-inv-surface: #862323; --p-inv-ink: #e2e2e2; --p-inv-muted: #d0b3af;
  --p-inv-accent: #e2e2e2; --p-inv-accent-ink: #7d0c14; --p-inv-action: #e2e2e2; --p-inv-action-ink: #7d0c14;
  --font-display: "Vollkorn", Georgia, serif;
  --font-text: "Work Sans", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.015em;
}
.nav__link[aria-current="location"]::after {
  content: "";
  position: absolute;
  left: var(--s-3);
  right: var(--s-3);
  bottom: -2px;
  height: 2px;
  border-radius: 2px;
  background: currentColor;
}
.hours dd {
  white-space: nowrap;
}
.menu-group__label {
  margin-bottom: var(--s-3);
  color: var(--ink);
}
.menu-pair-row {
  margin-top: var(--s-5);
}
.menu-pair-item {
  margin: 0;
  overflow: hidden;
  background: var(--surface);
}
.menu-pair-item > img {
  display: block;
  width: 100%;
  height: min(290px, calc(var(--pl-room) - 340px));
  min-height: 230px;
  object-fit: cover;
}
.story-develop {
  margin: 0;
  overflow: hidden;
  background: var(--surface);
  height: min(490px, calc(var(--pl-room) - 180px));
}
.story-develop > img {
  display: block;
  width: 100%;
  height: 100%;
  max-width: none;
  object-fit: cover;
}
.order-panel {
  display: grid;
  gap: var(--s-4);
}
.order-summary {
  grid-column: 1 / -1;
  font-variant-numeric: tabular-nums;
  font-size: var(--t-small);
  font-weight: 500;
  color: var(--ink);
}
@media (min-width: 1024px) {
  .order-panel {
    --bg: var(--p-surface);
    --surface: var(--p-bg);
    --card: var(--p-bg);
    background: var(--bg);
    padding: var(--s-6);
  }
  .visit--compact {
    padding: var(--s-6);
  }
  #visit .section-head,
  #menu .section-head,
  #story .section-head,
  #order .section-head {
    margin-bottom: var(--s-5);
  }
}
@media (min-width: 1280px) {
  #visit .pl-photo > img {
    height: 520px;
    width: 100%;
    object-fit: cover;
  }
  #visit .visit--compact {
    min-height: 520px;
    align-content: space-between;
  }
}
@media (min-width: 1024px) and (max-width: 1279px) {
  #visit .pl-photo > img {
    height: 400px;
    width: 100%;
    object-fit: cover;
  }
  #visit .visit--compact {
    min-height: 400px;
    align-content: space-between;
  }
  .menu-pair-item > img {
    height: 225px;
    min-height: 190px;
  }
}
@media (min-width: 640px) and (max-width: 1023px) {
  #visit .visit__head {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--s-2);
  }
  #visit .pl-photo > img {
    max-height: 290px;
    width: 100%;
  }
  #menu .menu-groups,
  #menu .menu-pair-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  #menu .menu-groups > *,
  #menu .menu-pair-row > * {
    grid-column: auto;
  }
  .menu-pair-item > img {
    height: 270px;
    min-height: 240px;
  }
  .story-develop {
    height: auto;
    aspect-ratio: 16 / 10;
  }
  #order .pl-photo > img {
    max-height: 250px;
    width: 100%;
  }
}
@media (max-width: 639px) {
  #visit .section-head,
  #menu .section-head,
  #story .section-head,
  #order .section-head {
    margin-bottom: var(--s-4);
  }
  #visit .visit {
    gap: var(--s-3);
  }
  #visit .visit__rows > li {
    min-height: 36px;
    padding-block: 4px;
  }
  #visit .pl-photo > img {
    max-height: 225px;
    width: 100%;
  }
  #menu .menu-groups {
    gap: var(--s-3);
  }
  #menu .menu-group__label {
    margin-bottom: var(--s-2);
  }
  #menu .rows > li {
    padding-block: 5px;
  }
  #menu .rows__value {
    white-space: nowrap;
    max-width: none;
  }
  #menu .menu-pair-row {
    margin-top: var(--s-3);
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  #menu .menu-pair-row > * {
    grid-column: auto;
  }
  .menu-pair-item > img {
    height: 260px;
    min-height: 245px;
  }
  .story-develop {
    height: auto;
    aspect-ratio: 4 / 3;
    min-height: 250px;
  }
  #order .form {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--s-3);
  }
  #order .form > .field--mobile-full {
    grid-column: 1 / -1;
  }
  #order .pl-photo > img {
    max-height: 175px;
    width: 100%;
  }
}
`

const PAGE_HTML_ATTRS: DocumentHtmlAttrs = {
  lang: 'id',
  'data-type': 'place',
  'data-radius': 'sharp',
  'data-buttons': 'arrow',
  'data-motion': '',
}

const OSM_DIRECTIONS_URL =
  'https://www.openstreetmap.org/search?query=Jalan%20Cimanuk%20Citarum%20Bandung'

const PICKUP_ITEMS = [
  { id: 'single', label: 'Single smash — Rp 48.000', price: 48000 },
  { id: 'double', label: 'Double smash — Rp 68.000', price: 68000 },
  {
    id: 'single-fries',
    label: 'Single + Kentang shoestring — Rp 70.000',
    price: 70000,
  },
  {
    id: 'double-fries',
    label: 'Double + Kentang shoestring — Rp 90.000',
    price: 90000,
  },
  { id: 'fries', label: 'Kentang shoestring — Rp 22.000', price: 22000 },
] as const

const HARI_ID = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
] as const

function formatRupiah(amount: number) {
  return `Rp ${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`
}

function getJakartaOpenStatus(): string {
  try {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat('en-US', {
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
        timeZone: 'Asia/Jakarta',
      })
        .formatToParts(new Date())
        .map((p) => [p.type, p.value]),
    )
    const dayMap: Record<string, number> = {
      sun: 0,
      mon: 1,
      tue: 2,
      wed: 3,
      thu: 4,
      fri: 5,
      sat: 6,
    }
    const dayIdx = dayMap[parts.weekday.slice(0, 3).toLowerCase()] ?? 1
    const minutesNow = (+parts.hour % 24) * 60 + +parts.minute
    const openMin = 11 * 60 + 30
    const closeMin = 21 * 60 + 30

    if (dayIdx !== 1 && minutesNow >= openMin && minutesNow < closeMin) {
      return 'Buka sekarang sampai 21.30 WIB'
    }
    if (dayIdx !== 1 && minutesNow < openMin) {
      return 'Tutup, buka hari ini pukul 11.30 WIB'
    }
    if (dayIdx === 0) {
      return 'Tutup, buka Selasa pukul 11.30 WIB'
    }
    const nextIdx = (dayIdx + 1) % 7
    const nextLabel = nextIdx === 1 ? 'Selasa' : HARI_ID[nextIdx]
    return `Tutup, buka ${nextLabel} pukul 11.30 WIB`
  } catch {
    return 'Selasa–Minggu 11.30–21.30 WIB'
  }
}

export const baraSmashV1Config = {
  htmlAttrs: PAGE_HTML_ATTRS,
  head: () => ({
    meta: [
      { title: 'Bara Smash: smash burger daging dry-aged di Bandung' },
      {
        name: 'description',
        content:
          'Dapur smash burger di Jalan Cimanuk dengan patty daging sapi dry-aged di atas bara arang, kentang shoestring, dan acar buatan dapur.',
      },
      { name: 'site-kind', content: 'other' },
      { name: 'page-type', content: 'place' },
      { name: 'page-kind', content: 'place' },
      { property: 'og:type', content: 'website' },
      {
        property: 'og:title',
        content: 'Bara Smash: smash burger daging dry-aged di Bandung',
      },
      {
        property: 'og:description',
        content:
          'Dapur smash burger di Jalan Cimanuk dengan patty daging sapi dry-aged di atas bara arang, kentang shoestring, dan acar buatan dapur.',
      },
      { property: 'og:image', content: '/share.jpg' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'theme-color', content: '#e2e2e2' },
    ],
    links: [
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous' as const,
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Vollkorn:wght@400..600&family=Work+Sans:wght@400..600&display=swap',
      },
      { rel: 'modulepreload', href: '/assets/moments/moments.js' },
      { rel: 'modulepreload', href: '/assets/moments/lib.js' },
      {
        rel: 'modulepreload',
        href: '/assets/moments/picture-develops/moment.js',
      },
    ],
    styles: [{ children: DEAL_TOKENS_AND_PAGE_CSS }],
  }),
}

function ArrowIcon() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  )
}

export default function BaraSmashV1() {
  const openStatusRef = useRef<HTMLParagraphElement>(null)
  const navVisitRef = useRef<HTMLAnchorElement>(null)
  const navMenuRef = useRef<HTMLAnchorElement>(null)
  const navStoryRef = useRef<HTMLAnchorElement>(null)
  const navOrderRef = useRef<HTMLAnchorElement>(null)
  const [customerName, setCustomerName] = useState('')
  const [pickupTime, setPickupTime] = useState('')
  const [selectedItem, setSelectedItem] = useState<string>(PICKUP_ITEMS[0].id)
  const [quantity, setQuantity] = useState(1)
  const [notes, setNotes] = useState('')
  const [formStatus, setFormStatus] = useState('')

  const selectedEntry = useMemo(
    () => PICKUP_ITEMS.find((x) => x.id === selectedItem) ?? PICKUP_ITEMS[0],
    [selectedItem],
  )
  const estimatedTotal = selectedEntry.price * Math.max(1, quantity || 1)

  const waMessage = useMemo(() => {
    const qtyVal = Math.max(1, Math.min(20, quantity || 1))
    const parts = [
      'Halo Bara Smash, saya mau pesan ambil sendiri:',
      `Nama: ${customerName.trim() || '-'}`,
      `Menu: ${selectedEntry.label} x${qtyVal}`,
      `Jam ambil: ${pickupTime.trim() || '-'} WIB`,
      `Estimasi total: ${formatRupiah(selectedEntry.price * qtyVal)}`,
    ]
    if (notes.trim()) parts.push(`Catatan: ${notes.trim()}`)
    return parts.join('\n')
  }, [customerName, pickupTime, selectedEntry, quantity, notes])

  useEffect(() => {
    loadTasteKitScripts()
    if (openStatusRef.current) {
      openStatusRef.current.textContent = getJakartaOpenStatus()
    }

    const navLinks: Array<[string, HTMLAnchorElement | null]> = [
      ['visit', navVisitRef.current],
      ['menu', navMenuRef.current],
      ['story', navStoryRef.current],
      ['order', navOrderRef.current],
    ]
    const sectionItems = navLinks
      .map(([id, link]) => ({ id, el: document.getElementById(id), link }))
      .filter((x): x is { id: string; el: HTMLElement; link: HTMLAnchorElement | null } => !!x.el)
    if (!sectionItems.length) return

    let rafId = 0
    const syncNavCurrent = () => {
      rafId = 0
      const probeY = window.innerHeight * 0.38
      const active = sectionItems.find(({ el }) => {
        const r = el.getBoundingClientRect()
        return r.top <= probeY && r.bottom > probeY
      })
      const current = active?.id || ''
      for (const { id, link } of sectionItems) {
        if (!link) continue
        if (id === current) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      }
    }
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncNavCurrent)
    }
    syncNavCurrent()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  function handleWhatsAppSubmit(e: FormEvent<HTMLFormElement>) {
    if (e.defaultPrevented) return
    const form = e.currentTarget
    if (!form.checkValidity()) {
      e.preventDefault()
      return
    }
    e.preventDefault()
    const encodedText = encodeURIComponent(waMessage)
    const waUrl = WHATSAPP_NUMBER
      ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`
      : `https://api.whatsapp.com/send?text=${encodedText}`
    setFormStatus(
      WHATSAPP_NUMBER
        ? 'Membuka jendela WhatsApp dengan rincian pesanan Anda.'
        : 'Membuka draf pesan WhatsApp siap kirim untuk memilih kontak Bara Smash.',
    )
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <header className="nav nav--split">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Lewati ke konten
          </a>
          <a className="nav__logo" href="#top">
            <span className="mark" data-mark="dots" aria-hidden="true" />
            Bara Smash
          </a>
          <nav className="nav__links" aria-label="Utama">
            <div className="nav__item">
              <a ref={navVisitRef} className="nav__link" href="#visit">
                Lokasi
              </a>
            </div>
            <div className="nav__item">
              <a ref={navMenuRef} className="nav__link" href="#menu">
                Burger{' '}
                <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                  <path
                    d="M3 4.5l3 3 3-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <div className="nav__menu">
                <div className="wrap grid">
                  <a className="menu-card span-4" href="#menu">
                    <div className="panel">
                      <img
                        className="frame__img"
                        src="/images/nav-morning-grind.webp"
                        alt="Deretan bola patty daging sapi dry-aged giling pagi di atas nampan baja nirkarat"
                        width={800}
                        height={450}
                        loading="lazy"
                        data-source="stand-in"
                        data-subject="140 patty daging dry-aged giling segar setiap pagi"
                      />
                    </div>
                    <span className="t-card">Menu burger hari ini</span>
                    <span className="t-small muted">
                      Single mulai Rp 48.000, double Rp 68.000
                    </span>
                  </a>
                  <a className="menu-card span-4" href="#menu">
                    <div className="panel">
                      <img
                        className="frame__img"
                        src="/images/nav-house-pickles.webp"
                        alt="Stoples kaca berisi acar timun hijau, bawang merah, dan cabai hijau buatan dapur"
                        width={800}
                        height={450}
                        loading="lazy"
                        data-source="stand-in"
                        data-subject="Acar timun, bawang merah, dan cabai dalam rendaman cuka dapur"
                      />
                    </div>
                    <span className="t-card">Menu pendamping</span>
                    <span className="t-small muted">
                      Kentang shoestring Rp 22.000 dan acar dapur
                    </span>
                  </a>
                  <a className="menu-card span-4" href="#visit">
                    <div className="panel">
                      <img
                        className="frame__img"
                        src="/images/nav-courtyard-table.webp"
                        alt="Sinar matahari pagi menyinari meja kayu jati dan bangku di dekat dinding beton halaman"
                        width={800}
                        height={450}
                        loading="lazy"
                        data-source="stand-in"
                        data-subject="Area duduk halaman teduh di Jalan Cimanuk, Bandung"
                      />
                    </div>
                    <span className="t-card">Lokasi di Jalan Cimanuk</span>
                    <span className="t-small muted">
                      24 kursi di Jalan Cimanuk, Selasa–Minggu
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <div className="nav__item">
              <a ref={navStoryRef} className="nav__link" href="#story">
                Dapur arang
              </a>
            </div>
            <div className="nav__item">
              <a ref={navOrderRef} className="nav__link" href="#order">
                Pesan
              </a>
            </div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href="#order">
              Pesan burger
            </a>
          </div>
          <button
            className="nav__toggle"
            type="button"
            aria-expanded="false"
            aria-label="Menu"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d="M2 5h14M2 13h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero hero--place" data-enter aria-labelledby="hero-h">
          <picture className="hero__bg" data-phone-fill="">
            <source
              media="(max-width: 639px)"
              srcSet="/images/hero-mobile.webp"
            />
            <img
              src="/images/hero.webp"
              alt="Single smash burger daging dry-aged dengan keju cheddar leleh di atas nampan baja di samping pelat panggangan besi cor mengepul"
              width={1376}
              height={768}
              style={{ '--ly-pos': '50% 54%' } as CSSProperties}
              fetchPriority="high"
              data-source="stand-in"
              data-subject="Single smash burger di nampan baja samping panggangan besi cor bara arang"
            />
          </picture>
          <div className="wrap">
            <div className="hero-text">
              <div className="hero__text">
                <h1 id="hero-h">Smash burger di Jalan Cimanuk</h1>
                <p className="hero__lead">
                  Patty dry-aged di atas bara arang, Selasa sampai Minggu pukul
                  11.30–21.30 WIB.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#order">
                    Pesan burger
                    <ArrowIcon />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section"
          id="visit"
          data-place="visit"
          aria-labelledby="visit-h"
        >
          <div className="wrap">
            <div className="section-head">
              <h2 id="visit-h">Lokasi di Jalan Cimanuk</h2>
            </div>
            <div className="grid grid--top">
              <div className="visit visit--card visit--compact span-6">
                <div className="visit__head">
                  <p className="t-label muted">Citarum, Bandung</p>
                  <p ref={openStatusRef} className="t-small" />
                </div>
                <div className="visit__cols">
                  <div className="visit__col stack-4">
                    <address className="visit__address">
                      Jalan Cimanuk
                      <br />
                      Citarum, Bandung
                    </address>
                    <a
                      className="link"
                      href={OSM_DIRECTIONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Lihat peta
                    </a>
                  </div>
                  <div className="visit__col">
                    <dl
                      className="hours"
                      data-tz="Asia/Jakarta"
                      suppressHydrationWarning
                    >
                      <dt data-days="tue-sun">Selasa – Minggu</dt>
                      <dd>11.30–21.30</dd>
                      <dt data-days="mon">Senin</dt>
                      <dd>Tutup</dd>
                    </dl>
                  </div>
                </div>
                <ul className="visit__rows">
                  <li>
                    <span>Tempat duduk</span>
                    <span>24 kursi konter dan halaman</span>
                  </li>
                  <li>
                    <span>Jatah harian</span>
                    <span>140 patty giling pagi</span>
                  </li>
                </ul>
              </div>
              <figure
                className="pl-photo pl-photo--end span-6 start-7"
                style={{ '--pl-r': '1.3333' } as CSSProperties}
              >
                <img
                  src="/images/visit-courtyard.webp"
                  srcSet="/images/visit-courtyard-480.webp 480w, /images/visit-courtyard.webp 1200w"
                  sizes="(max-width: 639px) 342px, (max-width: 1023px) 724px, 588px"
                  alt="Konter burger beton dan kayu jati hangat yang terbuka ke halaman hijau teduh di pagi hari"
                  width={1200}
                  height={900}
                  loading="lazy"
                  data-source="stand-in"
                  data-subject="24 kursi konter beton dan halaman teduh di Citarum, Bandung"
                />
              </figure>
            </div>
          </div>
        </section>

        <section className="section" id="menu" aria-labelledby="menu-h">
          <div className="wrap">
            <div className="section-head section-head--split">
              <div>
                <h2 id="menu-h">Menu burger hari ini</h2>
                <p>
                  Setiap pagi kami menggiling 140 patty daging sapi dry-aged
                  dengan cheddar dan bawang bombai; habis, panggangan tutup.
                </p>
              </div>
              <a className="link" href="#order">
                Pesan via WhatsApp
              </a>
            </div>
            <div className="grid menu-groups">
              <div className="span-6">
                <p className="t-label menu-group__label">Burger</p>
                <ul className="rows">
                  <li>
                    <span className="rows__name">Single smash</span>
                    <span className="rows__value">mulai Rp 48.000</span>
                  </li>
                  <li>
                    <span className="rows__name">Double smash</span>
                    <span className="rows__value">Rp 68.000</span>
                  </li>
                  <li>
                    <span className="rows__name">Tambah patty panggang</span>
                    <span className="rows__value" data-assumed="">
                      Rp 20.000
                    </span>
                  </li>
                </ul>
              </div>
              <div className="span-6">
                <p className="t-label menu-group__label">Pendamping</p>
                <ul className="rows">
                  <li>
                    <span className="rows__name">Kentang shoestring</span>
                    <span className="rows__value">Rp 22.000</span>
                  </li>
                  <li>
                    <span className="rows__name">Acar timun &amp; bawang</span>
                    <span className="rows__value" data-assumed="">
                      Rp 14.000
                    </span>
                  </li>
                  <li>
                    <span className="rows__name">Acar cabai hijau</span>
                    <span className="rows__value" data-assumed="">
                      Rp 10.000
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="grid menu-pair-row">
              <figure className="menu-pair-item span-6">
                <img
                  src="/images/menu-double.webp"
                  srcSet="/images/menu-double-320.webp 320w, /images/menu-double.webp 750w"
                  sizes="(max-width: 639px) 166px, (max-width: 1023px) 360px, 588px"
                  alt="Double smash burger daging dry-aged berpinggiran renyah dengan keju cheddar leleh di atas nampan baja"
                  width={750}
                  height={1000}
                  style={{ objectPosition: '50% 62%' }}
                  loading="lazy"
                  data-source="stand-in"
                  data-subject="Double smash burger daging dry-aged berpinggiran renyah"
                />
              </figure>
              <figure className="menu-pair-item span-6">
                <img
                  src="/images/menu-fries-pickles.webp"
                  srcSet="/images/menu-fries-pickles-320.webp 320w, /images/menu-fries-pickles.webp 750w"
                  sizes="(max-width: 639px) 166px, (max-width: 1023px) 360px, 588px"
                  alt="Kentang shoestring goreng renyah dalam mangkuk logam di samping mangkuk keramik berisi acar timun dan bawang merah"
                  width={750}
                  height={1000}
                  style={{ objectPosition: '50% 64%' }}
                  loading="lazy"
                  data-source="stand-in"
                  data-subject="Kentang shoestring dan acar timun bawang buatan dapur"
                />
              </figure>
            </div>
          </div>
        </section>

        <section className="section" id="story" aria-labelledby="story-h">
          <div className="wrap">
            <div className="section-head section-head--split">
              <div>
                <h2 id="story-h">Dapur arang sejak 2023</h2>
                <p>
                  Kami mulai di Jalan Cimanuk pada 2023 dengan pelat besi cor
                  yang dipanaskan bara arang terbuka. Setiap pagi 140 patty
                  daging dry-aged digiling segar; ketika patty terakhir turun
                  dari panggangan, dapur tutup hingga esok.
                </p>
              </div>
              <a className="link" href="#visit">
                Jam buka
              </a>
            </div>
            <figure
              className="story-develop fill"
              data-moment="picture-develops"
              suppressHydrationWarning
            >
              <img
                src="/images/story-charcoal-sear.webp"
                srcSet="/images/story-charcoal-sear-480.webp 480w, /images/story-charcoal-sear.webp 1440w"
                sizes="(max-width: 639px) 342px, 1200px"
                alt="Tangan menekan pemberat besi cor untuk memanggang patty daging sapi di atas pelat besi panas dan bara arang menyala"
                width={1440}
                height={810}
                loading="lazy"
                data-source="stand-in"
                data-subject="Menekan patty daging dry-aged di atas pelat besi cor panas bara arang"
              />
            </figure>
          </div>
        </section>

        <section className="section" id="order" aria-labelledby="order-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="order-h">Pesan burger ambil sendiri</h2>
              <p>
                Kirim detail pesanan langsung lewat WhatsApp selama persediaan
                140 patty harian masih ada.
              </p>
            </div>
            <div className="grid grid--top">
              <div className="order-panel span-6">
                <form
                  className="form"
                  action="https://api.whatsapp.com/send"
                  method="get"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-endpoint=""
                  data-fix="{n} kolom perlu diisi."
                  noValidate
                  onSubmit={handleWhatsAppSubmit}
                >
                  {WHATSAPP_NUMBER ? (
                    <input type="hidden" name="phone" value={WHATSAPP_NUMBER} />
                  ) : null}
                  <input type="hidden" name="text" value={waMessage} />
                  <div className="field">
                    <label htmlFor="f-name">Nama</label>
                    <input
                      id="f-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      aria-describedby="f-name-err"
                    />
                    <p className="field__error" id="f-name-err" hidden>
                      Isi nama untuk tiket di konter.
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="f-time">Jam ambil</label>
                    <input
                      id="f-time"
                      name="time"
                      type="text"
                      placeholder="12.30"
                      autoComplete="off"
                      required
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      aria-describedby="f-time-err"
                    />
                    <p className="field__error" id="f-time-err" hidden>
                      Tulis jam ambil antara 11.30 dan 21.30 WIB.
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="f-item">Menu</label>
                    <select
                      id="f-item"
                      name="item"
                      value={selectedItem}
                      onChange={(e) => setSelectedItem(e.target.value)}
                    >
                      {PICKUP_ITEMS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="f-qty">Jumlah</label>
                    <input
                      id="f-qty"
                      name="qty"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={20}
                      required
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, Number(e.target.value) || 1))
                      }
                      aria-describedby="f-qty-err"
                    />
                    <p className="field__error" id="f-qty-err" hidden>
                      Masukkan jumlah 1 sampai 20 porsi.
                    </p>
                  </div>
                  <div className="field field--full field--mobile-full">
                    <label htmlFor="f-notes">Catatan tambahan</label>
                    <input
                      id="f-notes"
                      name="notes"
                      type="text"
                      placeholder="Ekstra patty, acar cabai, atau tanpa bawang"
                      autoComplete="off"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>
                  <p className="order-summary">
                    Estimasi total: {formatRupiah(estimatedTotal)}
                  </p>
                  <div className="btn-row">
                    <button className="btn btn--primary" type="submit">
                      Kirim via WhatsApp
                    </button>
                  </div>
                  <p className="form__status" role="status" data-form-status="">
                    {formStatus}
                  </p>
                  <p className="t-small">
                    Membuka WhatsApp dengan draf pesanan siap kirim; bayar saat
                    ambil di Jalan Cimanuk.
                  </p>
                </form>
              </div>
              <figure
                className="pl-photo pl-photo--end span-6 start-7"
                style={{ '--pl-r': '1.3333' } as CSSProperties}
              >
                <img
                  src="/images/order-pickup.webp"
                  srcSet="/images/order-pickup-480.webp 480w, /images/order-pickup.webp 1200w"
                  sizes="(max-width: 639px) 342px, (max-width: 1023px) 724px, 588px"
                  alt="Kantong kertas kraft polos dan smash burger terbungkus kertas lilin tersusun rapi di konter pengambilan kayu"
                  width={1200}
                  height={900}
                  loading="lazy"
                  data-source="stand-in"
                  data-subject="Kemasan takeaway kertas kraft polos di konter pengambilan"
                />
              </figure>
            </div>
          </div>
        </section>
      </main>

      <footer
        className="footer closing ground-brand"
        id="contact"
        aria-labelledby="close-h"
      >
        <div className="wrap">
          <div className="closing__cta close--photo">
            <div className="section-head--split">
              <div>
                <h2 id="close-h">Makan di tempat atau bawa pulang</h2>
                <p className="t-lead">
                  Buka Selasa sampai Minggu pukul 11.30–21.30 WIB, Senin tutup.
                </p>
              </div>
              <a className="btn btn--primary" href="#order">
                Pesan burger
                <ArrowIcon />
              </a>
            </div>
            <div className="close__media">
              <img
                src="/images/close-dusk-grill.webp"
                srcSet="/images/close-dusk-grill-480.webp 480w, /images/close-dusk-grill.webp 1440w"
                sizes="(max-width: 639px) 342px, 1200px"
                alt="Pelat panggangan besi cor di atas bara arang menyala hangat saat senja dengan spatula di tepinya"
                width={1440}
                height={810}
                loading="lazy"
                data-source="stand-in"
                data-subject="Pelat besi cor dan bara arang hangat menjelang tutup dapur"
              />
            </div>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top">
                  <span className="mark" data-mark="dots" aria-hidden="true" />
                  Bara Smash
                </a>
                <p className="footer__lede">
                  Smash burger panggang arang di Citarum, Bandung.
                </p>
              </div>
              <div className="span-2 footer__col">
                <h3>Lokasi</h3>
                <ul>
                  <li>
                    <a href="#visit">Alamat &amp; jam buka</a>
                  </li>
                  <li>
                    <a
                      href={OSM_DIRECTIONS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Lihat peta
                    </a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Menu</h3>
                <ul>
                  <li>
                    <a href="#menu">Burger</a>
                  </li>
                  <li>
                    <a href="#menu">Pendamping</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Dapur</h3>
                <ul>
                  <li>
                    <a href="#story">Pelat besi arang</a>
                  </li>
                  <li>
                    <a href="#story">Jatah 140 patty</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Pesan</h3>
                <ul>
                  <li>
                    <a href="#order">Pesan via WhatsApp</a>
                  </li>
                  <li>
                    <a href="#visit">Jalan Cimanuk</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 Bara Smash</span>
              <div className="socials" />
            </div>
          </div>
        </div>
      </footer>

      <nav
        className="actionbar"
        aria-label="Aksi cepat"
        suppressHydrationWarning
      >
        <a className="btn btn--primary" href="#order">
          Pesan burger
        </a>
      </nav>
    </>
  )
}
