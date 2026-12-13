import { useMemo, useState } from 'react'
import StatusBar from './StatusBar'
import ImpactSheet from './ImpactSheet'
import SourceBadge from './SourceBadge'
import { WEALTH_FEED, t } from '../data/content'

const CATEGORIES = {
  en: ['All', 'Oman MSX', 'GCC Markets', 'Global Macro', 'Dividends'],
  ar: ['الكل', 'مسقط', 'أسواق الخليج', 'كلي عالمي', 'توزيعات'],
}

const CATEGORY_MAP = {
  All: 'All',
  الكل: 'All',
  'Oman MSX': 'Oman MSX',
  مسقط: 'Oman MSX',
  'GCC Markets': 'GCC Markets',
  'أسواق الخليج': 'GCC Markets',
  'Global Macro': 'Global Macro',
  'كلي عالمي': 'Global Macro',
  Dividends: 'Dividends',
  توزيعات: 'Dividends',
}

function Sparkline() {
  return (
    <svg className="sparkline" viewBox="0 0 160 56" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4ade80" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sparkStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="100%" stopColor="#22c55e" />
        </linearGradient>
      </defs>
      <path
        className="spark-fill"
        d="M0 42 L18 38 L36 40 L54 28 L72 32 L90 18 L108 22 L126 12 L144 16 L160 8 V56 H0 Z"
        fill="url(#sparkFill)"
      />
      <path
        className="spark-line"
        d="M0 42 L18 38 L36 40 L54 28 L72 32 L90 18 L108 22 L126 12 L144 16 L160 8"
        fill="none"
        stroke="url(#sparkStroke)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="spark-dot" cx="160" cy="8" r="3.5" fill="#86efac" />
    </svg>
  )
}

export default function WealthScreen({ onToast, lang }) {
  const [tab, setTab] = useState('wealth')
  const [category, setCategory] = useState('All')
  const [impactItem, setImpactItem] = useState(null)
  const rtl = lang === 'ar'

  const items = useMemo(
    () => (category === 'All' ? WEALTH_FEED : WEALTH_FEED.filter((i) => i.category === category)),
    [category],
  )

  const cats = CATEGORIES[lang]

  return (
    <div className={`app-screen wealth-screen ${rtl ? 'is-rtl' : ''}`}>
      <header className="nbo-header nbo-header--blue">
        <StatusBar dark />
        <div className="nbo-header-row">
          <div className="nbo-brand">
            <span className="nbo-mark">NBO</span>
            <span className="nbo-sub">
              {rtl ? 'البنك الوطني العماني · الثروة' : 'Wealth Management'}
            </span>
          </div>
          <div className="header-actions">
            <button type="button" aria-label="Search" onClick={() => onToast(rtl ? 'بحث السهم…' : 'Search AlSahm…')}>
              <SearchIcon />
            </button>
            <button
              type="button"
              aria-label="Notifications"
              onClick={() => onToast(rtl ? '٣ تنبيهات سوق جديدة' : '3 new market alerts')}
            >
              <BellIcon />
            </button>
          </div>
        </div>
      </header>

      <div className="screen-scroll">
        {tab === 'wealth' && (
          <>
            <article className="hero-card hero-card--pulse">
              <div className="hero-card-top">
                <span className="pill-live">{rtl ? 'نبض السوق' : 'Market Pulse'}</span>
                <span className="powered">{rtl ? 'مدعوم من السهم' : 'Powered by AlSahm'}</span>
              </div>
              <p className="hero-index">{rtl ? 'مؤشر مسقط ٣٠' : 'MSX 30 INDEX'}</p>
              <div className="hero-stat-row">
                <h2 className="hero-title">{rtl ? '+١٫٤٪' : '+1.4%'}</h2>
                <span className="hero-chip-up">{rtl ? 'مرتفع' : 'Rising'}</span>
              </div>
              <p className="hero-copy">
                {rtl
                  ? 'المرافق العمانية ترتفع مع توقعات التوزيعات'
                  : 'Oman utilities surge on dividend forecasts'}
              </p>
              <Sparkline />
              <div className="hero-meta-row">
                <p className="hero-meta">{rtl ? 'قبل ٥ دقائق · حدث رئيسي' : '5 mins ago · Major Event'}</p>
                <SourceBadge source="msx" lang={lang} />
              </div>
              <button
                type="button"
                className="wdym-btn"
                onClick={() => setImpactItem(WEALTH_FEED[3])}
              >
                {rtl ? 'ماذا يعني لك؟' : 'What does this mean to you?'}
              </button>
            </article>

            <div className="chip-row" role="tablist" aria-label="Market categories">
              {cats.map((c) => {
                const mapped = CATEGORY_MAP[c]
                return (
                  <button
                    key={c}
                    type="button"
                    role="tab"
                    aria-selected={category === mapped}
                    className={`chip ${category === mapped ? 'is-active' : ''}`}
                    onClick={() => setCategory(mapped)}
                  >
                    {c}
                  </button>
                )
              })}
            </div>

            <section className="feed-list">
              {items.map((item) => (
                <div key={item.id} className="feed-item static">
                  <div className="feed-item-main">
                    <div>
                      <SourceBadge source={item.source} lang={lang} />
                      <p className="feed-title">{t(item.title, lang)}</p>
                      <p className="feed-meta">{t(item.meta, lang)}</p>
                    </div>
                    <span
                      className={`feed-value ${
                        item.positive === true ? 'up' : item.positive === false ? 'down' : ''
                      }`}
                    >
                      {item.value}
                    </span>
                  </div>
                  <p className="insight-line">
                    <span>{rtl ? 'رؤية' : 'Insight'}</span> {t(item.insight, lang)}
                  </p>
                  <button type="button" className="wdym-btn compact" onClick={() => setImpactItem(item)}>
                    {rtl ? 'ماذا يعني لك؟' : 'What does this mean to you?'}
                  </button>
                </div>
              ))}
            </section>
          </>
        )}

        {tab !== 'wealth' && (
          <div className="placeholder-panel">
            <h3>{tab === 'home' ? (rtl ? 'الرئيسية' : 'Home') : tab === 'products' ? (rtl ? 'المنتجات' : 'Products') : rtl ? 'القائمة' : 'Menu'}</h3>
            <p>{rtl ? 'التركيز التجريبي على الثروة والأسواق.' : 'Demo focus is Wealth / Markets.'}</p>
            <button type="button" className="ghost-btn" onClick={() => setTab('wealth')}>
              {rtl ? 'افتح الثروة والأسواق' : 'Open Wealth / Markets'}
            </button>
          </div>
        )}
      </div>

      <ImpactSheet
        open={!!impactItem}
        onClose={() => setImpactItem(null)}
        impact={impactItem?.impact}
        offerIds={impactItem?.offers}
        lang={lang}
        onToast={onToast}
      />

      <nav className="tab-bar" aria-label="Primary">
        {[
          { id: 'home', label: rtl ? 'الرئيسية' : 'Home', icon: HomeIcon },
          { id: 'products', label: rtl ? 'منتجات' : 'Products', icon: GridIcon },
          { id: 'wealth', label: rtl ? 'الثروة' : 'Wealth', icon: ChartIcon },
          { id: 'menu', label: rtl ? 'المزيد' : 'Menu', icon: MenuIcon },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={`tab-btn ${tab === id ? 'is-active' : ''}`}
            onClick={() => setTab(id)}
          >
            <Icon />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  )
}

function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 9a6 6 0 0 1 12 0c0 7 3 7 3 7H3s3 0 3-7" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </svg>
  )
}

function HomeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 11l9-8 9 8" />
      <path d="M5 10v10h14V10" />
    </svg>
  )
}

function GridIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  )
}

function ChartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 19V5" />
      <path d="M4 19h16" />
      <path d="M8 16l3-5 3 3 4-7" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}
