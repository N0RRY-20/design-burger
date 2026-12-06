import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import {
  Clock,
  Flame,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react'
import type { DocumentHtmlAttrs } from '#/routes/__root'

/*
  BaraSmashV2 — Varian tampilan malam zamrud-emas (terinspirasi referensi gelap editorial + kuliner hangat)
  Konten: Bara Smash, Jalan Cimanuk, Citarum, Bandung (Bahasa Indonesia + checkout WhatsApp).
  Catatan: Menggunakan 11 foto WebP stand-in yang ada di public/images/ dengan penyesuaian pencahayaan gelap.
*/

// Stand-in: isi nomor WhatsApp resmi Bara Smash (format internasional tanpa +, contoh '6281234567890') saat tayang.
const WHATSAPP_NUMBER = ''

const OSM_DIRECTIONS_URL =
  'https://www.openstreetmap.org/search?query=Jalan%20Cimanuk%20Citarum%20Bandung'

const V2_CSS = `
*, *::before, *::after {
  box-sizing: border-box;
}
html {
  scroll-behavior: smooth;
  overflow-x: clip;
}
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  .v2-root *, .v2-root *::before, .v2-root *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
body {
  margin: 0;
  background: #040e09;
  color: #e9e4d7;
  font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  overflow-x: clip;
}
.v2-root {
  --v2-bg-hero: #05130c;
  --v2-bg-trio: #081c13;
  --v2-bg-story: #05140d;
  --v2-bg-menu: #092016;
  --v2-bg-footer: #040e09;
  --v2-card: #173223;
  --v2-card-deep: #11281c;
  --v2-gold: #dfc06e;
  --v2-gold-bright: #ecd492;
  --v2-gold-dim: rgba(223, 192, 110, 0.26);
  --v2-gold-hair: rgba(223, 192, 110, 0.14);
  --v2-ink: #f3ebd8;
  --v2-body: #cbd3c4;
  --v2-muted: #98a895;
  color: var(--v2-body);
  min-height: 100svh;
  position: relative;
}
.v2-skip {
  position: absolute;
  left: -9999px;
  top: 12px;
  z-index: 90;
  padding: 10px 16px;
  background: #dfc06e;
  color: #06150e;
  font-weight: 600;
  font-size: 14px;
  text-decoration: none;
  border-radius: 4px;
}
.v2-skip:focus {
  left: 16px;
}
.v2-wrap {
  width: min(1140px, calc(100% - 48px));
  margin-inline: auto;
}
.v2-hero__grid > *,
.v2-trio__grid > *,
.v2-story__grid > *,
.v2-menu-grid > * {
  min-width: 0;
}

/* Header & Hanging Gold Crest */
.v2-header {
  position: relative;
  z-index: 40;
  height: 82px;
  display: block;
}
.v2-header__bar {
  width: min(1140px, calc(100% - 48px));
  height: 82px;
  margin-inline: auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 16px;
}
.v2-header__left {
  justify-self: start;
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.v2-brand {
  color: var(--v2-ink);
  text-decoration: none;
  font-family: "Cinzel", Georgia, serif;
  font-weight: 600;
  font-size: 14px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  white-space: nowrap;
}
.v2-crest {
  justify-self: center;
  align-self: start;
  margin-top: 0;
  width: 98px;
  padding: 12px 10px 11px;
  background: linear-gradient(180deg, #ebd082 0%, #c69f48 100%);
  color: #071910;
  border-radius: 0 0 6px 6px;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.52), inset 0 -1px 0 rgba(7, 25, 16, 0.24);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  text-decoration: none;
  border: 1px solid rgba(255, 240, 194, 0.45);
  border-top: 0;
  transition: transform 180ms ease, filter 180ms ease;
}
.v2-crest:hover {
  transform: translateY(2px);
  filter: brightness(1.04);
}
.v2-crest__title {
  margin-top: 6px;
  font-family: "Cinzel", Georgia, serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  line-height: 1.15;
}
.v2-crest__sub {
  margin-top: 2px;
  font-size: 8px;
  font-weight: 600;
  letter-spacing: 0.18em;
  opacity: 0.8;
}
.v2-nav-right {
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 24px;
}
.v2-nav {
  display: flex;
  align-items: center;
  gap: 24px;
}
.v2-nav a {
  color: var(--v2-ink);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.05em;
  opacity: 0.88;
  transition: color 150ms ease, opacity 150ms ease;
  white-space: nowrap;
}
.v2-nav a:hover,
.v2-nav a:focus-visible {
  color: var(--v2-gold-bright);
  opacity: 1;
}
.v2-bag-btn {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: linear-gradient(180deg, #ebd082 0%, #c69f48 100%);
  color: #06150e;
  display: inline-grid;
  place-items: center;
  text-decoration: none;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
  transition: transform 160ms ease, filter 160ms ease;
  flex: none;
}
.v2-bag-btn:hover {
  transform: translateY(-1px);
  filter: brightness(1.06);
}
.v2-bag-badge {
  position: absolute;
  top: -4px;
  right: -5px;
  min-width: 18px;
  height: 18px;
  padding-inline: 4px;
  border-radius: 999px;
  background: #06150e;
  color: var(--v2-gold-bright);
  border: 1px solid var(--v2-gold);
  font-size: 10px;
  font-weight: 700;
  display: inline-grid;
  place-items: center;
  font-variant-numeric: tabular-nums;
}
.v2-mobile-toggle {
  display: none;
  width: 42px;
  height: 42px;
  border-radius: 6px;
  border: 1px solid var(--v2-gold-dim);
  background: rgba(11, 32, 22, 0.72);
  color: var(--v2-gold-bright);
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.v2-mobile-drawer {
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(4, 14, 9, 0.97);
  padding: 72px 24px 32px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
}
.v2-mobile-drawer__close {
  position: absolute;
  top: 20px;
  right: 24px;
  width: 44px;
  height: 44px;
  border-radius: 6px;
  border: 1px solid var(--v2-gold-dim);
  background: transparent;
  color: var(--v2-ink);
  display: inline-grid;
  place-items: center;
  cursor: pointer;
}
.v2-mobile-drawer a {
  color: var(--v2-ink);
  text-decoration: none;
  font-family: "Cinzel", Georgia, serif;
  font-size: clamp(19px, 5.5vw, 24px);
  padding: 12px 0;
  border-bottom: 1px solid var(--v2-gold-hair);
}

/* Band 1: Hero */
.v2-hero {
  position: relative;
  margin-top: -82px;
  padding-top: 128px;
  padding-bottom: 0;
  background:
    radial-gradient(62% 58% at 54% 26%, rgba(28, 124, 78, 0.42) 0%, rgba(12, 56, 35, 0.25) 48%, rgba(5, 19, 12, 0.96) 100%),
    linear-gradient(180deg, #04110b 0%, #071e13 64%, #081c13 100%);
  overflow: hidden;
}
.v2-hero__ambient-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.2;
  filter: saturate(0.75) contrast(1.1) hue-rotate(-14deg);
  pointer-events: none;
  mix-blend-mode: luminosity;
}
.v2-hero__bokeh {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  filter: blur(22px);
}
.v2-hero__bokeh--one {
  width: 72px;
  height: 72px;
  top: 14%;
  right: 22%;
  background: rgba(236, 178, 72, 0.36);
}
.v2-hero__bokeh--two {
  width: 44px;
  height: 44px;
  top: 24%;
  right: 9%;
  background: rgba(212, 146, 52, 0.28);
}
.v2-hero__grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  align-items: end;
  gap: 36px;
  min-height: 550px;
}
.v2-hero__copy {
  padding-bottom: 74px;
  align-self: center;
}
.v2-eyebrow {
  display: inline-block;
  margin: 0 0 12px;
  color: var(--v2-gold);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}
.v2-hero h1 {
  margin: 0;
  font-family: "Cinzel", Georgia, serif;
  font-weight: 600;
  font-size: clamp(34px, 4.1vw, 54px);
  line-height: 1.08;
  letter-spacing: 0.04em;
  color: var(--v2-ink);
  text-transform: uppercase;
  text-shadow: 0 6px 26px rgba(0, 0, 0, 0.6);
}
.v2-hero__lead {
  margin: 18px 0 28px;
  max-width: 44ch;
  color: var(--v2-body);
  font-size: 15px;
  line-height: 1.65;
}
.v2-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
}
.v2-cta-brass {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 26px;
  border-radius: 3px;
  border: 1px solid rgba(223, 192, 110, 0.72);
  background: linear-gradient(180deg, rgba(182, 146, 66, 0.45) 0%, rgba(102, 79, 32, 0.78) 100%);
  color: var(--v2-ink);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  text-decoration: none;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 236, 178, 0.25);
  transition: transform 160ms ease, background 160ms ease, border-color 160ms ease;
  cursor: pointer;
}
.v2-cta-brass:hover {
  transform: translateY(-1px);
  border-color: var(--v2-gold-bright);
  background: linear-gradient(180deg, rgba(204, 166, 80, 0.62) 0%, rgba(124, 96, 39, 0.88) 100%);
}
.v2-hero__meta {
  font-size: 13px;
  color: var(--v2-muted);
  font-variant-numeric: tabular-nums;
}
.v2-hero__stage {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 26px;
}
.v2-hero__plate {
  position: relative;
  width: 100%;
  max-width: 530px;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(223, 192, 110, 0.3);
  box-shadow:
    0 28px 65px rgba(0, 0, 0, 0.72),
    0 0 70px rgba(34, 118, 76, 0.28);
  background: #071910;
}
.v2-hero__plate::after {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 50% 42%, transparent 46%, rgba(4, 16, 10, 0.74) 100%),
    linear-gradient(180deg, transparent 58%, rgba(4, 14, 9, 0.85) 100%);
  pointer-events: none;
}
.v2-hero__plate img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: 34% 58%;
  filter: contrast(1.07) saturate(1.08) brightness(0.9);
}
.v2-hero__slate-edge {
  height: 16px;
  background: linear-gradient(180deg, rgba(3, 10, 6, 0.92) 0%, #081c13 100%);
  border-top: 1px solid rgba(223, 192, 110, 0.14);
}

/* Band 2: Three Feature Cards */
.v2-trio {
  background: var(--v2-bg-trio);
  padding: 78px 0 84px;
}
.v2-section-title {
  margin: 0 0 40px;
  font-family: "Cinzel", Georgia, serif;
  font-weight: 600;
  font-size: clamp(26px, 2.7vw, 34px);
  line-height: 1.2;
  letter-spacing: 0.04em;
  color: var(--v2-ink);
  text-align: center;
}
.v2-section-title--left {
  text-align: left;
  margin-bottom: 18px;
}
.v2-trio__grid {
  max-width: 960px;
  margin-inline: auto;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}
.v2-card {
  background: linear-gradient(180deg, #1a3727 0%, #142b1e 100%);
  border: 1px solid var(--v2-gold-dim);
  padding: 34px 24px 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-height: 292px;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.36);
}
.v2-card__icon {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  border: 1px solid rgba(223, 192, 110, 0.56);
  display: inline-grid;
  place-items: center;
  color: var(--v2-gold-bright);
  margin-bottom: 20px;
  background: rgba(6, 21, 14, 0.36);
}
.v2-card h3 {
  margin: 0;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-weight: 600;
  font-size: 22px;
  line-height: 1.2;
  color: var(--v2-ink);
}
.v2-card__sub {
  margin: 6px 0 14px;
  color: var(--v2-gold);
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.v2-card__rule {
  width: 42px;
  height: 1px;
  background: rgba(223, 192, 110, 0.42);
  margin-bottom: 14px;
}
.v2-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--v2-body);
}
.v2-card--photo {
  display: block;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
  overflow: hidden;
  position: relative;
  background: #091a11;
  height: 100%;
}
.v2-card--photo::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, transparent 48%, rgba(4, 15, 9, 0.58) 100%);
  pointer-events: none;
}
.v2-card--photo img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: contrast(1.06) brightness(0.92);
  transition: transform 500ms ease;
}
.v2-card--photo:hover img {
  transform: scale(1.03);
}

/* Band 3: Story & Location Split */
.v2-story {
  background: var(--v2-bg-story);
  padding: 84px 0;
  border-top: 1px solid var(--v2-gold-hair);
  border-bottom: 1px solid var(--v2-gold-hair);
}
.v2-story__grid {
  display: grid;
  grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr);
  align-items: center;
  gap: 54px;
}
.v2-story__photo {
  margin: 0;
  position: relative;
  border: 1px solid var(--v2-gold-dim);
  background: #08180f;
  overflow: hidden;
  box-shadow: 0 24px 52px rgba(0, 0, 0, 0.48);
}
.v2-story__photo::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 58%, rgba(4, 14, 9, 0.45) 100%);
  pointer-events: none;
}
.v2-story__photo img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  filter: contrast(1.05) brightness(0.91);
}
.v2-story__content p {
  margin: 0 0 14px;
  font-size: 14.5px;
  line-height: 1.72;
  color: var(--v2-body);
}
.v2-story__meta-row {
  margin-top: 22px;
  padding-top: 16px;
  border-top: 1px solid var(--v2-gold-hair);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.v2-open-pill {
  font-size: 13px;
  color: var(--v2-ink);
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.v2-open-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--v2-gold);
}
.v2-arrow-link {
  color: var(--v2-gold-bright);
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid rgba(223, 192, 110, 0.4);
  padding-bottom: 2px;
}
.v2-arrow-link:hover {
  color: var(--v2-ink);
  border-color: var(--v2-ink);
}

/* Band 4: Menu & WhatsApp Pickup Order */
.v2-menu-band {
  background:
    radial-gradient(56% 52% at 68% 42%, rgba(24, 86, 55, 0.42) 0%, rgba(7, 25, 16, 0.96) 100%),
    var(--v2-bg-menu);
  padding: 84px 0 92px;
}
.v2-menu-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  align-items: start;
  gap: 48px;
}
.v2-menu-lead {
  margin: 0 0 28px;
  font-size: 14.5px;
  color: var(--v2-body);
  max-width: 52ch;
}
.v2-menu-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 14px;
}
.v2-menu-row {
  display: grid;
  grid-template-columns: 74px minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
  padding: 12px 14px 12px 12px;
  background: rgba(16, 39, 27, 0.88);
  border: 1px solid var(--v2-gold-hair);
  transition: border-color 150ms ease, background 150ms ease;
}
.v2-menu-row:hover {
  border-color: var(--v2-gold-dim);
  background: rgba(23, 50, 35, 0.96);
}
.v2-menu-thumb {
  width: 74px;
  height: 74px;
  overflow: hidden;
  border: 1px solid var(--v2-gold-dim);
  background: #06140d;
  flex: none;
}
.v2-menu-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.v2-menu-info h3 {
  margin: 0;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-weight: 600;
  font-size: 20px;
  line-height: 1.2;
  color: var(--v2-ink);
}
.v2-menu-info p {
  margin: 4px 0 6px;
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--v2-muted);
}
.v2-price {
  color: var(--v2-gold-bright);
  font-size: 13.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.v2-stepper {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}
.v2-step-btn {
  width: 32px;
  height: 32px;
  border-radius: 3px;
  border: 1px solid var(--v2-gold-dim);
  background: rgba(5, 19, 12, 0.8);
  color: var(--v2-ink);
  display: inline-grid;
  place-items: center;
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease;
}
.v2-step-btn:hover {
  border-color: var(--v2-gold-bright);
  background: rgba(223, 192, 110, 0.16);
}
.v2-step-qty {
  min-width: 22px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: var(--v2-ink);
  font-variant-numeric: tabular-nums;
}
.v2-addons {
  margin-top: 16px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.v2-addon-card {
  padding: 10px 12px;
  background: rgba(14, 34, 24, 0.78);
  border: 1px solid var(--v2-gold-hair);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.v2-addon-card > div:first-child {
  min-width: 0;
  flex: 1;
}
.v2-addon-card span {
  display: block;
}
.v2-addon-name {
  font-size: 13px;
  font-weight: 500;
  color: var(--v2-ink);
}
.v2-addon-price {
  font-size: 12px;
  color: var(--v2-gold);
  font-variant-numeric: tabular-nums;
}
.v2-footnote {
  margin: 12px 0 0;
  font-size: 12px;
  color: var(--v2-muted);
}

/* Right side: Circular Dish Showcase + WhatsApp Pickup Box */
.v2-right-col {
  display: grid;
  gap: 28px;
}
.v2-dish-orb-wrap {
  display: flex;
  justify-content: center;
  padding: 6px 0;
}
.v2-dish-orb {
  width: clamp(230px, 26vw, 310px);
  aspect-ratio: 1;
  border-radius: 50%;
  padding: 10px;
  background: linear-gradient(145deg, rgba(223, 192, 110, 0.48), rgba(71, 56, 22, 0.35), rgba(223, 192, 110, 0.25));
  box-shadow:
    0 28px 64px rgba(0, 0, 0, 0.68),
    0 0 80px rgba(34, 128, 79, 0.24);
}
.v2-dish-orb__inner {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  background: #06150e;
  position: relative;
}
.v2-dish-orb__inner::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  box-shadow: inset 0 0 28px rgba(0, 0, 0, 0.55);
  pointer-events: none;
}
.v2-dish-orb__inner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 60%;
  display: block;
  filter: contrast(1.06) brightness(0.92);
}
.v2-order-card {
  background: linear-gradient(180deg, #132c1f 0%, #0d2117 100%);
  border: 1px solid var(--v2-gold-dim);
  padding: 24px;
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.45);
}
.v2-order-card__head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--v2-gold-hair);
}
.v2-order-card__head h3 {
  margin: 0;
  font-family: "Cinzel", Georgia, serif;
  font-size: 18px;
  font-weight: 600;
  color: var(--v2-ink);
}
.v2-order-total {
  font-size: 16px;
  font-weight: 600;
  color: var(--v2-gold-bright);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  flex-shrink: 0;
}
.v2-order-items-preview {
  margin: 12px 0 18px;
  font-size: 13px;
  color: var(--v2-body);
  line-height: 1.5;
}
.v2-form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.v2-field {
  display: grid;
  gap: 6px;
}
.v2-field--full {
  grid-column: 1 / -1;
}
.v2-field label {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--v2-ink);
}
.v2-field input {
  width: 100%;
  height: 42px;
  padding: 0 12px;
  border-radius: 3px;
  border: 1px solid rgba(223, 192, 110, 0.3);
  background: rgba(4, 15, 10, 0.78);
  color: var(--v2-ink);
  font: inherit;
  font-size: 14px;
}
.v2-field input::placeholder {
  color: #7d8f7e;
}
.v2-field input:focus {
  outline: 2px solid var(--v2-gold);
  outline-offset: 1px;
}
.v2-submit-btn {
  grid-column: 1 / -1;
  min-height: 46px;
  margin-top: 4px;
  border-radius: 3px;
  border: 1px solid rgba(255, 236, 178, 0.45);
  background: linear-gradient(180deg, #e7c979 0%, #c19a44 100%);
  color: #06150e;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: filter 150ms ease, transform 150ms ease;
}
.v2-submit-btn:hover {
  filter: brightness(1.06);
  transform: translateY(-1px);
}
.v2-form-error {
  grid-column: 1 / -1;
  margin: 0;
  font-size: 13px;
  color: #f4b4a8;
}
.v2-form-status {
  grid-column: 1 / -1;
  margin: 0;
  font-size: 13px;
  color: var(--v2-gold-bright);
}
.v2-form-note {
  grid-column: 1 / -1;
  margin: 0;
  font-size: 12.5px;
  color: var(--v2-body);
}

/* Band 5: Footer */
.v2-footer {
  background: var(--v2-bg-footer);
  border-top: 1px solid var(--v2-gold-hair);
  padding: 64px 0 32px;
}
.v2-footer__top {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) repeat(4, minmax(0, 1fr));
  gap: 32px;
  padding-bottom: 44px;
}
.v2-footer__brand h3 {
  margin: 0 0 16px;
  font-family: "Cinzel", Georgia, serif;
  font-size: 19px;
  font-weight: 600;
  letter-spacing: 0.05em;
  color: var(--v2-ink);
}
.v2-hours-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  border: 1px solid var(--v2-gold-dim);
  max-width: 300px;
  margin-bottom: 16px;
  background: rgba(13, 33, 23, 0.55);
}
.v2-hours-cell {
  padding: 10px 12px;
  display: grid;
  gap: 3px;
}
.v2-hours-cell:first-child {
  border-right: 1px solid var(--v2-gold-dim);
}
.v2-hours-cell span:first-child {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--v2-gold);
}
.v2-hours-cell span:last-child {
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
  color: var(--v2-ink);
}
.v2-footer__addr {
  margin: 0;
  font-style: normal;
  font-size: 13px;
  color: var(--v2-muted);
  line-height: 1.6;
}
.v2-footer__col h4 {
  margin: 0 0 14px;
  font-family: "Cinzel", Georgia, serif;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--v2-ink);
  text-transform: uppercase;
}
.v2-footer__col ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 9px;
}
.v2-footer__col a {
  color: var(--v2-muted);
  text-decoration: none;
  font-size: 13px;
  transition: color 140ms ease;
}
.v2-footer__col a:hover {
  color: var(--v2-gold-bright);
}
.v2-footer__bottom {
  border-top: 1px solid var(--v2-gold-hair);
  padding-top: 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  font-size: 12.5px;
  color: var(--v2-muted);
}
.v2-footer__icons {
  display: flex;
  align-items: center;
  gap: 10px;
}
.v2-footer__icons a {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--v2-gold-hair);
  color: var(--v2-body);
  display: inline-grid;
  place-items: center;
  text-decoration: none;
}
.v2-footer__icons a:hover {
  border-color: var(--v2-gold);
  color: var(--v2-gold-bright);
}

@media (max-width: 960px) {
  .v2-hero__grid {
    grid-template-columns: minmax(0, 1fr);
    min-height: 0;
    padding-bottom: 36px;
  }
  .v2-hero__copy {
    padding-bottom: 0;
  }
  .v2-hero__plate {
    max-width: 480px;
  }
  .v2-trio__grid {
    grid-template-columns: minmax(0, 1fr);
    max-width: 480px;
  }
  .v2-card--photo {
    min-height: 0;
    height: auto;
    aspect-ratio: 16 / 10;
  }
  .v2-story__grid,
  .v2-menu-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 36px;
  }
  .v2-footer__top {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .v2-footer__brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 820px) {
  .v2-header__bar {
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  }
  .v2-nav {
    display: none;
  }
  .v2-mobile-toggle {
    display: inline-flex;
  }
  .v2-nav-right {
    gap: 10px;
  }
}

@media (max-width: 639px) {
  .v2-wrap,
  .v2-header__bar {
    width: calc(100% - 32px);
  }
  .v2-header,
  .v2-header__bar {
    height: 74px;
  }
  .v2-header__bar {
    gap: 8px;
  }
  .v2-brand {
    display: none;
  }
  .v2-crest {
    width: 84px;
    padding: 10px 8px 9px;
  }
  .v2-hero {
    margin-top: -74px;
    padding-top: 112px;
  }
  .v2-eyebrow {
    font-size: 10.5px;
    letter-spacing: 0.14em;
  }
  .v2-hero h1 {
    font-size: clamp(28px, 8.2vw, 38px);
  }
  .v2-hero__plate img {
    object-position: 34% 66%;
  }
  .v2-card {
    min-height: 0;
    padding: 28px 20px 26px;
  }
  .v2-card--photo {
    padding: 0;
  }
  .v2-menu-row {
    grid-template-columns: 60px minmax(0, 1fr);
    gap: 12px;
  }
  .v2-menu-thumb {
    width: 60px;
    height: 60px;
  }
  .v2-menu-row .v2-stepper {
    grid-column: 1 / -1;
    justify-content: flex-end;
  }
  .v2-step-btn {
    width: 36px;
    height: 36px;
  }
  .v2-dish-orb {
    width: clamp(200px, 60vw, 260px);
  }
  .v2-order-card {
    padding: 20px 16px;
  }
  .v2-order-card__head h3 {
    font-size: 16px;
  }
  .v2-field input {
    font-size: 16px;
  }
  .v2-addons,
  .v2-form {
    grid-template-columns: minmax(0, 1fr);
  }
  .v2-trio,
  .v2-story,
  .v2-menu-band {
    padding: 58px 0;
  }
  .v2-footer__top {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px 20px;
  }
  .v2-hours-box {
    width: 100%;
    max-width: 300px;
  }
}
`

interface MenuProduct {
  id: string
  name: string
  desc: string
  price: number
  priceLabel: string
  img?: string
  alt?: string
  assumed?: boolean
}

const CORE_MENU: MenuProduct[] = [
  {
    id: 'single',
    name: 'Single Smash',
    desc: 'Satu patty dry-aged 100%, cheddar leleh, saus bara arang.',
    price: 48000,
    priceLabel: 'mulai Rp 48.000',
    img: '/images/hero.webp',
    alt: 'Single smash burger daging dry-aged dengan keju cheddar leleh',
  },
  {
    id: 'double',
    name: 'Double Smash',
    desc: 'Dua patty berpinggiran renyah, dua lapis keju, bawang bombai.',
    price: 68000,
    priceLabel: 'Rp 68.000',
    img: '/images/menu-double.webp',
    alt: 'Double smash burger dengan pinggiran renyah dan cheddar leleh',
  },
  {
    id: 'fries',
    name: 'Kentang Shoestring',
    desc: 'Potongan tipis goreng kering dengan taburan garam laut.',
    price: 22000,
    priceLabel: 'Rp 22.000',
    img: '/images/menu-fries-pickles.webp',
    alt: 'Kentang shoestring renyah dalam mangkuk logam beserta acar timun',
  },
  {
    id: 'pickles',
    name: 'Acar Buatan Dapur',
    desc: 'Timun segar dan bawang merah dalam rendaman cuka dapur.',
    price: 14000,
    priceLabel: 'Rp 14.000*',
    img: '/images/nav-house-pickles.webp',
    alt: 'Acar timun hijau, bawang merah, dan cabai dalam stoples kaca',
    assumed: true,
  },
]

const ADDON_MENU: MenuProduct[] = [
  {
    id: 'extra-patty',
    name: 'Tambah Patty Panggang',
    desc: 'Ekstra satu patty sapi dry-aged.',
    price: 20000,
    priceLabel: '+Rp 20.000*',
    assumed: true,
  },
  {
    id: 'chili-pickles',
    name: 'Acar Cabai Hijau',
    desc: 'Pendamping cuka pedas segar.',
    price: 10000,
    priceLabel: '+Rp 10.000*',
    assumed: true,
  },
]

const ALL_PRODUCTS: MenuProduct[] = [...CORE_MENU, ...ADDON_MENU]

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
      return 'Buka sekarang hingga 21.30 WIB'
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

export const baraSmashV2Config = {
  htmlAttrs: {
    lang: 'id',
  } satisfies DocumentHtmlAttrs,
  head: () => ({
    meta: [
      { title: 'Bara Smash — Smash Burger Bara Arang di Bandung' },
      {
        name: 'description',
        content:
          'Dapur smash burger daging dry-aged di Jalan Cimanuk, Citarum, Bandung. 140 patty giling pagi dipanggang di atas pelat besi cor bara arang.',
      },
      { name: 'theme-color', content: '#05130c' },
      { property: 'og:type', content: 'website' },
      {
        property: 'og:title',
        content: 'Bara Smash — Smash Burger Bara Arang di Bandung',
      },
      {
        property: 'og:description',
        content:
          'Dapur smash burger daging dry-aged di Jalan Cimanuk, Bandung. 140 patty giling pagi, kentang shoestring, dan acar buatan dapur.',
      },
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
        href: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:wght@500;600&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap',
      },
    ],
    styles: [{ children: V2_CSS }],
  }),
}

function CrestEmblem() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="14" stroke="#071910" strokeWidth="1.4" />
      <path
        d="M16 6.5c2.4 3.4 4.4 5.9 4.4 9.1a4.4 4.4 0 1 1-8.8 0c0-2 1-3.8 2.2-5.4.4 1.5 1.3 2.4 2.2 2.9-.4-2.1-.6-4.2 0-6.6Z"
        fill="#071910"
      />
      <path d="M9 22.5h14M11 25h10" stroke="#071910" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export default function BaraSmashV2() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openStatus, setOpenStatus] = useState('')
  const [cart, setCart] = useState<Record<string, number>>({
    double: 1,
    fries: 1,
  })
  const [customerName, setCustomerName] = useState('')
  const [pickupTime, setPickupTime] = useState('')
  const [notes, setNotes] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [statusMsg, setStatusMsg] = useState('')

  useEffect(() => {
    setOpenStatus(getJakartaOpenStatus())
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const selectedEntries = useMemo(
    () =>
      ALL_PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0).map((p) => ({
        ...p,
        qty: cart[p.id] ?? 0,
      })),
    [cart],
  )

  const totalQty = useMemo(
    () => selectedEntries.reduce((sum, item) => sum + item.qty, 0),
    [selectedEntries],
  )

  const totalPrice = useMemo(
    () => selectedEntries.reduce((sum, item) => sum + item.price * item.qty, 0),
    [selectedEntries],
  )

  function updateQty(id: string, delta: number) {
    setErrorMsg('')
    setStatusMsg('')
    setCart((prev) => {
      const next = Math.max(0, Math.min(20, (prev[id] ?? 0) + delta))
      return { ...prev, [id]: next }
    })
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatusMsg('')

    if (selectedEntries.length === 0) {
      setErrorMsg('Pilih minimal satu item menu sebelum mengirim pesanan.')
      return
    }
    if (!customerName.trim() || !pickupTime.trim()) {
      setErrorMsg('Isi nama dan jam ambil (antara 11.30–21.30 WIB) terlebih dahulu.')
      return
    }

    setErrorMsg('')
    const lines = [
      'Halo Bara Smash, saya mau pesan ambil sendiri:',
      `Nama: ${customerName.trim()}`,
      `Jam ambil: ${pickupTime.trim()} WIB`,
      'Pesanan:',
      ...selectedEntries.map(
        (item) => `- ${item.name} x${item.qty} (${formatRupiah(item.price * item.qty)})`,
      ),
      `Estimasi total: ${formatRupiah(totalPrice)}`,
    ]
    if (notes.trim()) lines.push(`Catatan: ${notes.trim()}`)

    const encodedText = encodeURIComponent(lines.join('\n'))
    const url = WHATSAPP_NUMBER
      ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`
      : `https://api.whatsapp.com/send?text=${encodedText}`

    setStatusMsg(
      WHATSAPP_NUMBER
        ? 'Membuka jendela WhatsApp dengan rincian pesanan Anda.'
        : 'Membuka draf pesan WhatsApp siap kirim untuk memilih kontak Bara Smash.',
    )
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="v2-root" id="atas">
      <a className="v2-skip" href="#konten">
        Lewati ke konten
      </a>

      <header className="v2-header">
        <div className="v2-header__bar">
          <div className="v2-header__left">
            <button
              type="button"
              className="v2-mobile-toggle"
              aria-label="Buka menu navigasi"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
            <a className="v2-brand" href="#atas">
              Bara Smash
            </a>
          </div>

          <a className="v2-crest" href="#atas" aria-label="Bara Smash beranda">
            <CrestEmblem />
            <span className="v2-crest__title">BARA SMASH</span>
            <span className="v2-crest__sub">SEJAK 2023</span>
          </a>

          <div className="v2-nav-right">
            <nav className="v2-nav" aria-label="Navigasi utama">
              <a href="#menu">Menu</a>
              <a href="#dapur">Dapur</a>
              <a href="#lokasi">Lokasi</a>
              <a href="#pesan">Pesan</a>
            </nav>
            <a
              className="v2-bag-btn"
              href="#pesan"
              aria-label={`Lihat tiket pesanan (${totalQty} item)`}
            >
              <ShoppingBag size={17} aria-hidden="true" />
              {totalQty > 0 && <span className="v2-bag-badge">{totalQty}</span>}
            </a>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="v2-mobile-drawer" role="dialog" aria-modal="true" aria-label="Menu seluler">
          <button
            type="button"
            className="v2-mobile-drawer__close"
            aria-label="Tutup menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={22} aria-hidden="true" />
          </button>
          <a href="#menu" onClick={() => setMenuOpen(false)}>
            Menu Hari Ini
          </a>
          <a href="#dapur" onClick={() => setMenuOpen(false)}>
            Dapur Arang
          </a>
          <a href="#lokasi" onClick={() => setMenuOpen(false)}>
            Lokasi Jalan Cimanuk
          </a>
          <a href="#pesan" onClick={() => setMenuOpen(false)}>
            Pesan via WhatsApp
          </a>
          <a href="/">Versi Editorial (V1)</a>
        </div>
      )}

      <main id="konten">
        <section className="v2-hero" aria-labelledby="v2-hero-h">
          <img
            className="v2-hero__ambient-img"
            src="/images/close-dusk-grill.webp"
            alt=""
            width={1440}
            height={810}
            aria-hidden="true"
            data-source="stand-in"
          />
          <span className="v2-hero__bokeh v2-hero__bokeh--one" aria-hidden="true" />
          <span className="v2-hero__bokeh v2-hero__bokeh--two" aria-hidden="true" />

          <div className="v2-wrap v2-hero__grid">
            <div className="v2-hero__copy">
              <p className="v2-eyebrow">Jalan Cimanuk, Citarum · Bandung</p>
              <h1 id="v2-hero-h">
                Smash Burger
                <br />
                Bara Arang
              </h1>
              <p className="v2-hero__lead">
                Daging sapi dry-aged digiling segar 140 patty setiap pagi, ditekan di atas pelat
                besi cor panas bersama kentang shoestring dan acar buatan dapur.
              </p>
              <div className="v2-hero__actions">
                <a className="v2-cta-brass" href="#pesan">
                  Pesan Burger
                </a>
                <span className="v2-hero__meta">Sel–Min · 11.30–21.30 WIB</span>
              </div>
            </div>

            <div className="v2-hero__stage">
              <div className="v2-hero__plate">
                <img
                  src="/images/hero.webp"
                  alt="Single smash burger daging dry-aged dengan keju cheddar leleh di samping panggangan besi cor bara arang"
                  width={1376}
                  height={768}
                  fetchPriority="high"
                  data-source="stand-in"
                  data-subject="Single smash burger bara arang di nampan baja"
                />
              </div>
            </div>
          </div>
          <div className="v2-hero__slate-edge" aria-hidden="true" />
        </section>

        <section className="v2-trio" id="dapur" aria-labelledby="v2-trio-h">
          <div className="v2-wrap">
            <h2 className="v2-section-title" id="v2-trio-h">
              Tiga Pegangan Dapur
            </h2>
            <div className="v2-trio__grid">
              <article className="v2-card">
                <div className="v2-card__icon" aria-hidden="true">
                  <Flame size={22} strokeWidth={1.6} />
                </div>
                <h3>Bara Arang Terbuka</h3>
                <span className="v2-card__sub">Pelat Besi Cor Panas</span>
                <span className="v2-card__rule" aria-hidden="true" />
                <p>
                  Patty ditekan tipis langsung di atas permukaan besi cor membara hingga pinggiran
                  daging garing berenda dan beraroma asap arang.
                </p>
              </article>

              <figure className="v2-card v2-card--photo">
                <img
                  src="/images/story-charcoal-sear.webp"
                  alt="Pemberat besi cor menekan patty daging di atas pelat panggangan bara arang"
                  width={1440}
                  height={810}
                  loading="lazy"
                  data-source="stand-in"
                  data-subject="Proses smash patty di pelat besi cor dan bara arang"
                />
              </figure>

              <article className="v2-card">
                <div className="v2-card__icon" aria-hidden="true">
                  <Clock size={22} strokeWidth={1.6} />
                </div>
                <h3>140 Patty Harian</h3>
                <span className="v2-card__sub">Habis Tutup Panggangan</span>
                <span className="v2-card__rule" aria-hidden="true" />
                <p>
                  Hanya 140 bola daging dry-aged yang digiling setiap pagi untuk menjaga kualitas;
                  ketika habis, panggangan ditutup hingga esok.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="v2-story" id="lokasi" aria-labelledby="v2-story-h">
          <div className="v2-wrap v2-story__grid">
            <figure className="v2-story__photo">
              <img
                src="/images/visit-courtyard.webp"
                alt="Konter beton dan meja halaman terbuka Bara Smash di Jalan Cimanuk, Bandung"
                width={1200}
                height={900}
                loading="lazy"
                data-source="stand-in"
                data-subject="Suasana 24 kursi konter dan halaman teduh Jalan Cimanuk"
              />
            </figure>

            <div className="v2-story__content">
              <p className="v2-eyebrow">Sejak 2023</p>
              <h2 className="v2-section-title v2-section-title--left" id="v2-story-h">
                Jalan Cimanuk, Citarum
              </h2>
              <p>
                Bara Smash mulai menyalakan pelat besi cor di Jalan Cimanuk pada 2023. Nama bara
                diambil dari panggangan terbuka yang memberi pinggiran garing pada tiap patty
                dry-aged kami.
              </p>
              <p>
                Dapur menyediakan 24 kursi konter dan halaman teduh untuk makan di tempat, sekaligus
                loket ambil sendiri agar pesanan cepat dibawa pulang.
              </p>
              <p>
                Kami melayani Selasa sampai Minggu pukul 11.30–21.30 WIB atau hingga jatah 140
                patty hari itu habis; setiap Senin dapur tutup.
              </p>
              <div className="v2-story__meta-row">
                <span className="v2-open-pill" suppressHydrationWarning>
                  <span className="v2-open-dot" aria-hidden="true" />
                  {openStatus || 'Selasa–Minggu 11.30–21.30 WIB'}
                </span>
                <a
                  className="v2-arrow-link"
                  href={OSM_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Lihat peta &rarr;
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="v2-menu-band" id="menu" aria-labelledby="v2-menu-h">
          <div className="v2-wrap v2-menu-grid">
            <div>
              <p className="v2-eyebrow">Harga Transparan</p>
              <h2 className="v2-section-title v2-section-title--left" id="v2-menu-h">
                Menu Hari Ini
              </h2>
              <p className="v2-menu-lead">
                Pilih langsung porsi smash burger dan pendamping di bawah ini untuk menghitung
                estimasi sebelum mengirim tiket WhatsApp ke konter.
              </p>

              <ul className="v2-menu-list">
                {CORE_MENU.map((item) => {
                  const qty = cart[item.id] ?? 0
                  return (
                    <li className="v2-menu-row" key={item.id}>
                      <div className="v2-menu-thumb">
                        <img
                          src={item.img}
                          alt={item.alt}
                          width={148}
                          height={148}
                          loading="lazy"
                          data-source="stand-in"
                        />
                      </div>
                      <div className="v2-menu-info">
                        <h3>{item.name}</h3>
                        <p>{item.desc}</p>
                        <span
                          className="v2-price"
                          data-assumed={item.assumed ? '' : undefined}
                        >
                          {item.priceLabel}
                        </span>
                      </div>
                      <div className="v2-stepper" aria-label={`Atur jumlah ${item.name}`}>
                        <button
                          type="button"
                          className="v2-step-btn"
                          aria-label={`Kurangi ${item.name}`}
                          onClick={() => updateQty(item.id, -1)}
                        >
                          <Minus size={14} aria-hidden="true" />
                        </button>
                        <span className="v2-step-qty">{qty}</span>
                        <button
                          type="button"
                          className="v2-step-btn"
                          aria-label={`Tambah ${item.name}`}
                          onClick={() => updateQty(item.id, 1)}
                        >
                          <Plus size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  )
                })}
              </ul>

              <div className="v2-addons">
                {ADDON_MENU.map((addon) => {
                  const qty = cart[addon.id] ?? 0
                  return (
                    <div className="v2-addon-card" key={addon.id}>
                      <div>
                        <span className="v2-addon-name">{addon.name}</span>
                        <span className="v2-addon-price" data-assumed="">
                          {addon.priceLabel}
                        </span>
                      </div>
                      <div className="v2-stepper" aria-label={`Atur jumlah ${addon.name}`}>
                        <button
                          type="button"
                          className="v2-step-btn"
                          aria-label={`Kurangi ${addon.name}`}
                          onClick={() => updateQty(addon.id, -1)}
                        >
                          <Minus size={13} aria-hidden="true" />
                        </button>
                        <span className="v2-step-qty">{qty}</span>
                        <button
                          type="button"
                          className="v2-step-btn"
                          aria-label={`Tambah ${addon.name}`}
                          onClick={() => updateQty(addon.id, 1)}
                        >
                          <Plus size={13} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>

              <p className="v2-footnote">
                * Harga acar &amp; tambahan patty bersifat sementara, mengikuti papan harga di
                konter.
              </p>
            </div>

            <div className="v2-right-col">
              <div className="v2-dish-orb-wrap">
                <div className="v2-dish-orb">
                  <div className="v2-dish-orb__inner">
                    <img
                      src="/images/menu-double.webp"
                      alt="Sajian double smash burger daging dry-aged berkerak renyah dengan keju cheddar"
                      width={750}
                      height={1000}
                      loading="lazy"
                      data-source="stand-in"
                      data-subject="Sajian andalan double smash burger di piring melingkar"
                    />
                  </div>
                </div>
              </div>

              <div className="v2-order-card" id="pesan">
                <div className="v2-order-card__head">
                  <h3>Pesan Ambil Sendiri</h3>
                  <span className="v2-order-total">{formatRupiah(totalPrice)}</span>
                </div>

                <p className="v2-order-items-preview">
                  {selectedEntries.length > 0
                    ? selectedEntries.map((item) => `${item.name} ×${item.qty}`).join(' · ')
                    : 'Belum ada menu dipilih. Gunakan tombol + di daftar menu.'}
                </p>

                <form className="v2-form" onSubmit={handleSubmit} noValidate>
                  <div className="v2-field">
                    <label htmlFor="v2-name">Nama pemesan</label>
                    <input
                      id="v2-name"
                      type="text"
                      placeholder="Nama untuk tiket konter"
                      autoComplete="name"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                    />
                  </div>
                  <div className="v2-field">
                    <label htmlFor="v2-time">Jam ambil (WIB)</label>
                    <input
                      id="v2-time"
                      type="text"
                      placeholder="12.30"
                      autoComplete="off"
                      required
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                    />
                  </div>
                  <div className="v2-field v2-field--full">
                    <label htmlFor="v2-notes">Catatan dapur (opsional)</label>
                    <input
                      id="v2-notes"
                      type="text"
                      placeholder="Tanpa bawang, ekstra renyah, atau pisah acar"
                      autoComplete="off"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>

                  {errorMsg && (
                    <p className="v2-form-error" role="alert">
                      {errorMsg}
                    </p>
                  )}

                  <button type="submit" className="v2-submit-btn">
                    <MessageCircle size={16} aria-hidden="true" />
                    Kirim via WhatsApp
                  </button>

                  {statusMsg && (
                    <p className="v2-form-status" role="status">
                      {statusMsg}
                    </p>
                  )}
                  <p className="v2-form-note">
                    Membuka WhatsApp dengan draf pesanan siap kirim; pembayaran dilakukan di konter
                    Jalan Cimanuk.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="v2-footer">
        <div className="v2-wrap">
          <div className="v2-footer__top">
            <div className="v2-footer__brand">
              <h3>Bara Smash</h3>
              <div className="v2-hours-box" aria-label="Jam buka dapur">
                <div className="v2-hours-cell">
                  <span>SEL – MIN</span>
                  <span>11.30–21.30</span>
                </div>
                <div className="v2-hours-cell">
                  <span>SENIN</span>
                  <span>TUTUP</span>
                </div>
              </div>
              <address className="v2-footer__addr">
                Jalan Cimanuk, Citarum, Bandung
                <br />
                24 kursi konter dan halaman · Sejak 2023
              </address>
            </div>

            <div className="v2-footer__col">
              <h4>Menu</h4>
              <ul>
                <li>
                  <a href="#menu">Single &amp; Double Smash</a>
                </li>
                <li>
                  <a href="#menu">Kentang Shoestring</a>
                </li>
                <li>
                  <a href="#menu">Acar Dapur</a>
                </li>
              </ul>
            </div>

            <div className="v2-footer__col">
              <h4>Dapur</h4>
              <ul>
                <li>
                  <a href="#dapur">Bara Arang Terbuka</a>
                </li>
                <li>
                  <a href="#dapur">Jatah 140 Patty</a>
                </li>
                <li>
                  <a href="#lokasi">Cerita 2023</a>
                </li>
              </ul>
            </div>

            <div className="v2-footer__col">
              <h4>Kunjungan</h4>
              <ul>
                <li>
                  <a href="#lokasi">Jam Operasional</a>
                </li>
                <li>
                  <a href={OSM_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
                    Peta Jalan Cimanuk
                  </a>
                </li>
                <li>
                  <a href="#pesan">Ambil Sendiri</a>
                </li>
              </ul>
            </div>

            <div className="v2-footer__col">
              <h4>Tampilan</h4>
              <ul>
                <li>
                  <a href="/">Beranda Editorial (V1)</a>
                </li>
                <li>
                  <a href="#atas">Kembali ke Atas</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="v2-footer__bottom">
            <span>&copy; 2026 Bara Smash · Jalan Cimanuk, Citarum, Bandung</span>
            <div className="v2-footer__icons">
              <a
                href={OSM_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lihat lokasi di OpenStreetMap"
              >
                <MapPin size={15} aria-hidden="true" />
              </a>
              <a href="#lokasi" aria-label="Jam operasional">
                <Clock size={15} aria-hidden="true" />
              </a>
              <a href="#pesan" aria-label="Pesan lewat WhatsApp">
                <MessageCircle size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
