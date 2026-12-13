import { useMemo, useState } from 'react'
import StatusBar from './StatusBar'
import ImpactSheet from './ImpactSheet'
import SourceBadge from './SourceBadge'
import { NEWS_ARTICLES, t } from '../data/content'

const FILTERS = {
  en: ['All', 'Oman MSX', 'Cards & Spending', 'Regional', 'Global Markets', 'Personal Finance'],
  ar: ['الكل', 'مسقط', 'بطاقات وإنفاق', 'إقليمي', 'أسواق عالمية', 'تمويل شخصي'],
}

const FILTER_MAP = {
  All: 'All',
  الكل: 'All',
  'Oman MSX': 'Oman MSX',
  مسقط: 'Oman MSX',
  'Cards & Spending': 'Cards & Spending',
  'بطاقات وإنفاق': 'Cards & Spending',
  Regional: 'Regional',
  إقليمي: 'Regional',
  'Global Markets': 'Global Markets',
  'أسواق عالمية': 'Global Markets',
  'Personal Finance': 'Personal Finance',
  'تمويل شخصي': 'Personal Finance',
}

export default function NewsScreen({ onToast, lang }) {
  const [tab, setTab] = useState('news')
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [impactItem, setImpactItem] = useState(null)
  const [bookmarked, setBookmarked] = useState(() => new Set())
  const rtl = lang === 'ar'

  const articles = useMemo(
    () => (filter === 'All' ? NEWS_ARTICLES : NEWS_ARTICLES.filter((a) => a.filter === filter)),
    [filter],
  )

  const toggleBookmark = (id) => {
    setBookmarked((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
        onToast(rtl ? 'أُزيل من المحفوظات' : 'Removed from saved')
      } else {
        next.add(id)
        onToast(rtl ? 'حُفظ في موجز السهم' : 'Saved to AlSahm brief')
      }
      return next
    })
  }

  if (selected) {
    const a = NEWS_ARTICLES.find((x) => x.id === selected)
    return (
      <div className={`app-screen news-screen ${rtl ? 'is-rtl' : ''}`}>
        <header className="nbo-header">
          <StatusBar />
          <div className="nbo-header-row">
            <button type="button" className="back-btn" onClick={() => setSelected(null)}>
              {rtl ? 'رجوع ←' : '← Back'}
            </button>
            <div className="header-actions ink">
              <button type="button" onClick={() => toggleBookmark(a.id)} aria-label="Bookmark">
                {bookmarked.has(a.id) ? '★' : '☆'}
              </button>
              <button type="button" onClick={() => onToast(rtl ? 'تمت المشاركة' : 'Share sheet opened')} aria-label="Share">
                ↗
              </button>
            </div>
          </div>
        </header>
        <div className="screen-scroll article-detail">
          <SourceBadge source={a.source} lang={lang} />
          <p className="article-tag">{t(a.tag, lang)}</p>
          <h2>{t(a.title, lang)}</h2>
          <p className="key-takeaway">
            <strong>{rtl ? 'الخلاصة' : 'Key takeaway'}</strong>
            {t(a.takeaway, lang)}
          </p>
          {a.bullets && (
            <ul className="bullet-list">
              {t(a.bullets, lang).map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          <button type="button" className="wdym-btn" onClick={() => setImpactItem(a)}>
            {rtl ? 'ماذا يعني لك؟' : 'What does this mean to you?'}
          </button>
          <p className="article-body">
            {rtl
              ? 'محرك أخبار السهم يختار إشارات عُمان والإقليم والعالم لعملاء البنك الوطني — موجزات قصيرة ذات صلة بالمحفظة، لا ضوضاء.'
              : 'AlSahm News Engine curates Oman, regional, and global signals for NBO customers — short briefs with portfolio-relevant insight, not noise.'}
          </p>
          <div className="alsahm-badge">{rtl ? 'محرك أخبار السهم · البنك الوطني' : 'AlSahm News Engine · NBO'}</div>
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
          <NewsTabs tab={tab} setTab={setTab} lang={lang} />
        </nav>
      </div>
    )
  }

  return (
    <div className={`app-screen news-screen ${rtl ? 'is-rtl' : ''}`}>
      <header className="nbo-header">
        <StatusBar />
        <div className="nbo-header-row">
          <div className="nbo-brand nbo-brand--ink">
            <span className="nbo-mark">NBO</span>
            <span className="nbo-sub ink-sub">{rtl ? 'بايتات السوق اليومية' : 'Daily Market Bytes'}</span>
          </div>
          <div className="header-actions ink">
            <button type="button" aria-label="Notifications" onClick={() => onToast(rtl ? 'تنبيهات الأخبار مفعّلة' : 'News alerts on')}>
              <BellIcon />
            </button>
          </div>
        </div>
        <label className="search-field">
          <SearchIcon />
          <input
            type="search"
            placeholder={rtl ? 'ابحث عن شركات أو أخبار أو اسأل السهم…' : 'Search companies, news, or ask AlSahm…'}
            onFocus={() => onToast(rtl ? 'اسأل السهم — بحث تجريبي' : 'Ask AlSahm — demo search')}
            readOnly
          />
        </label>
      </header>

      <div className="screen-scroll">
        {tab === 'news' && (
          <>
            <button
              type="button"
              className="featured-card"
              onClick={() => {
                setSelected(5)
                onToast(rtl ? 'فتح الموجز اليومي' : 'Opening Daily Brief')
              }}
            >
              <div className="featured-media">
                <span className="play-btn" aria-hidden>
                  ▶
                </span>
              </div>
              <div className="featured-body">
                <span className="featured-eyebrow">{rtl ? 'بايتات السوق اليومية' : 'Daily Market Bytes'}</span>
                <h3>
                  {rtl
                    ? 'الموجز اليومي: ٣ أمور يحتاجها المستثمر العماني اليوم'
                    : 'DAILY BRIEF: 3 Things Omani Investors Need to Know Today'}
                </h3>
              </div>
            </button>

            <div className="chip-row" role="tablist">
              {FILTERS[lang].map((f) => {
                const mapped = FILTER_MAP[f]
                return (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={filter === mapped}
                    className={`chip ${filter === mapped ? 'is-active' : ''}`}
                    onClick={() => setFilter(mapped)}
                  >
                    {f}
                  </button>
                )
              })}
            </div>

            <section className="article-list">
              {articles.map((a) => (
                <article key={a.id} className="article-card">
                  <button type="button" className="article-main" onClick={() => setSelected(a.id)}>
                    {a.image && <div className="article-thumb" style={{ background: a.image }} />}
                    <div>
                      <SourceBadge source={a.source} lang={lang} />
                      <p className="article-tag">{t(a.tag, lang)}</p>
                      <h4>{t(a.title, lang)}</h4>
                      {a.bullets ? (
                        <ul className="mini-bullets">
                          {t(a.bullets, lang).map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="key-takeaway compact">
                          <strong>{rtl ? 'الخلاصة' : 'Key takeaway'}</strong> {t(a.takeaway, lang)}
                        </p>
                      )}
                    </div>
                  </button>
                  <button type="button" className="wdym-btn compact" onClick={() => setImpactItem(a)}>
                    {rtl ? 'ماذا يعني لك؟' : 'What does this mean to you?'}
                  </button>
                  <div className="article-actions">
                    <button type="button" onClick={() => toggleBookmark(a.id)}>
                      {bookmarked.has(a.id) ? (rtl ? '★ محفوظ' : '★ Saved') : rtl ? '☆ حفظ' : '☆ Save'}
                    </button>
                    <button type="button" onClick={() => onToast(rtl ? 'تمت المشاركة' : 'Shared with NBO circle')}>
                      {rtl ? 'مشاركة' : 'Share'}
                    </button>
                  </div>
                </article>
              ))}
            </section>

            <p className="footer-brand-note">
              {rtl ? 'هوية البنك الوطني · محرك أخبار السهم' : 'Prominent NBO styling · AlSahm News Engine'}
            </p>
          </>
        )}

        {tab !== 'news' && (
          <div className="placeholder-panel">
            <h3>{tab}</h3>
            <p>{rtl ? 'سطح الخدمات المصرفية — اضغط أخبار للعودة.' : 'Customer banking surface — tap News to return.'}</p>
            <button type="button" className="ghost-btn" onClick={() => setTab('news')}>
              {rtl ? 'افتح الأخبار' : 'Open News'}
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
        <NewsTabs tab={tab} setTab={setTab} lang={lang} />
      </nav>
    </div>
  )
}

function NewsTabs({ tab, setTab, lang }) {
  const rtl = lang === 'ar'
  const items = [
    { id: 'accounts', label: rtl ? 'حسابات' : 'Accounts', icon: WalletIcon },
    { id: 'products', label: rtl ? 'منتجات' : 'Products', icon: GridIcon },
    { id: 'services', label: rtl ? 'خدمات' : 'Services', icon: SparkIcon },
    { id: 'cards', label: rtl ? 'بطاقات' : 'Cards', icon: CardIcon },
    { id: 'news', label: rtl ? 'أخبار' : 'News', icon: NewsIcon },
  ]
  return items.map(({ id, label, icon: Icon }) => (
    <button
      key={id}
      type="button"
      className={`tab-btn ${tab === id ? 'is-active' : ''}`}
      onClick={() => setTab(id)}
    >
      <Icon />
      <span>{label}</span>
    </button>
  ))
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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

function WalletIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="6" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
    </svg>
  )
}

function GridIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  )
}

function SparkIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z" />
    </svg>
  )
}

function CardIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
    </svg>
  )
}

function NewsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 5h12v14H4z" />
      <path d="M16 8h4v11a2 2 0 0 1-2 2H6" />
      <path d="M7 9h6M7 13h6M7 17h4" />
    </svg>
  )
}
