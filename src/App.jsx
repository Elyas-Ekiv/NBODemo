import { useCallback, useEffect, useState } from 'react'
import PhoneFrame from './components/PhoneFrame'
import WealthScreen from './components/WealthScreen'
import NewsScreen from './components/NewsScreen'
import TeamsBotScreen from './components/TeamsBotScreen'
import Toast from './components/Toast'
import './App.css'

const PILLARS = [
  {
    id: 'wealth',
    step: '01',
    title: { en: 'Wealth Management', ar: 'إدارة الثروة' },
    copy: {
      en: 'MSX / regional pulse + portfolio impact prompts',
      ar: 'نبض مسقط والإقليم + أثر المحفظة',
    },
  },
  {
    id: 'retail',
    step: '02',
    title: { en: 'Retail Market Bytes', ar: 'بايتات سوق التجزئة' },
    copy: {
      en: '“What does this mean to you?” → best-fit NBO offers',
      ar: '«ماذا يعني لك؟» ← عروض البنك المناسبة',
    },
  },
  {
    id: 'teams',
    step: '03',
    title: { en: 'Teams Intelligence Bot', ar: 'بوت ذكاء Teams' },
    copy: {
      en: 'Corporate · Retail Cards · Strategy role lenses',
      ar: 'شركات · بطاقات التجزئة · الاستراتيجية',
    },
  },
]

export default function App() {
  const [focused, setFocused] = useState(null)
  const [toast, setToast] = useState('')
  const [ready, setReady] = useState(false)
  const [lang, setLang] = useState('en')
  const rtl = lang === 'ar'

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(id)
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const t = setTimeout(() => setToast(''), 2200)
    return () => clearTimeout(t)
  }, [toast])

  const onToast = useCallback((message) => setToast(message), [])

  const toggleFocus = (id) => {
    setFocused((prev) => (prev === id ? null : id))
  }

  return (
    <div
      className={`demo-page ${ready ? 'is-ready' : ''} ${focused ? 'has-focus' : ''} ${rtl ? 'page-rtl' : ''}`}
      dir={rtl ? 'rtl' : 'ltr'}
    >
      <div className="ambient ambient-a" aria-hidden />
      <div className="ambient ambient-b" aria-hidden />
      <div className="grid-wash" aria-hidden />

      <div className="top-bar">
        <span className="hack-pill">
          {rtl ? 'هاكاثون البنك الوطني ٢٠٢٦ · عرض حي' : 'NBO Hackathon 2026 · Live Prototype'}
        </span>
        <div className="lang-toggle" role="group" aria-label="Language">
          <button type="button" className={lang === 'en' ? 'is-on' : ''} onClick={() => setLang('en')}>
            EN
          </button>
          <button type="button" className={lang === 'ar' ? 'is-on' : ''} onClick={() => setLang('ar')}>
            عربي
          </button>
        </div>
      </div>

      <header className="page-header">
        <div className="brand-row">
          <span className="brand-chip brand-chip--nbo">NBO</span>
          <span className="brand-x" aria-hidden>
            ×
          </span>
          <span className="brand-chip brand-chip--alsahm">
            AlSahm <em>السهم</em>
          </span>
        </div>
        <p className="eyebrow">
          {rtl ? 'محرك أخبار وذكاء السوق ثنائي السطح' : 'Dual-Surface Market Intelligence & News Engine'}
        </p>
        <h1>
          {rtl
            ? 'عُمان والإقليم والعالم — داخل تطبيق البنك وTeams'
            : 'Oman, Regional & Global Intelligence Inside NBO'}
        </h1>
        <p className="subtitle">
          {rtl
            ? 'بطاقات أخبار تغذي تطبيق العملاء ومساحة Microsoft Teams الداخلية — مع «ماذا يعني لك؟» وعروض مناسبة'
            : 'News cards powering the customer mobile app and internal Microsoft Teams — with “What does this mean to you?” and best-fit offers'}
        </p>
      </header>

      <section className="pillar-row" aria-label="Dual-surface pillars">
        {PILLARS.map((p) => (
          <article key={p.id} className="pillar-card">
            <span className="pillar-step">{p.step}</span>
            <h2>{p.title[lang]}</h2>
            <p>{p.copy[lang]}</p>
          </article>
        ))}
      </section>

      <main className="phones-stage">
        <PhoneFrame
          label={rtl ? 'الثروة والأسواق' : 'Wealth & Markets'}
          focused={focused === 'wealth'}
          onFocus={() => toggleFocus('wealth')}
          focusHint={rtl ? '· اضغط للتركيز' : '· tap to focus'}
          focusedHint={rtl ? '· مركّز' : '· focused'}
        >
          <WealthScreen onToast={onToast} lang={lang} />
        </PhoneFrame>

        <PhoneFrame
          label={rtl ? 'بايتات السوق اليومية' : 'Daily Market Bytes'}
          focused={focused === 'news'}
          onFocus={() => toggleFocus('news')}
          focusHint={rtl ? '· اضغط للتركيز' : '· tap to focus'}
          focusedHint={rtl ? '· مركّز' : '· focused'}
        >
          <NewsScreen onToast={onToast} lang={lang} />
        </PhoneFrame>

        <PhoneFrame
          label={rtl ? 'بوت الفرق الداخلي' : 'Internal Teams Bot'}
          focused={focused === 'teams'}
          onFocus={() => toggleFocus('teams')}
          focusHint={rtl ? '· اضغط للتركيز' : '· tap to focus'}
          focusedHint={rtl ? '· مركّز' : '· focused'}
        >
          <TeamsBotScreen onToast={onToast} lang={lang} />
        </PhoneFrame>
      </main>

      <section className="value-strip">
        <div>
          <strong>{rtl ? 'التصاق العملاء' : 'Customer stickiness'}</strong>
          <span>
            {rtl
              ? 'من أداة معاملات فقط إلى مركز ذكاء مالي يومي'
              : 'From transactional utility to a daily financial intelligence hub'}
          </span>
        </div>
        <div>
          <strong>{rtl ? 'بيع متقاطع' : 'Cross-sell'}</strong>
          <span>
            {rtl
              ? 'صناديق النقد · الصكوك · البطاقات · الادخار بجانب الخبر'
              : 'MMF · Sukuk · cards · savings beside the news that matters'}
          </span>
        </div>
        <div>
          <strong>{rtl ? 'فرق داخلية' : 'Internal teams'}</strong>
          <span>
            {rtl
              ? 'بوت مخصص للشركات وبطاقات التجزئة والاستراتيجية'
              : 'Role-tailored bot for Corporate, Retail Cards & Strategy'}
          </span>
        </div>
      </section>

      <footer className="page-footer">
        <p>
          {rtl
            ? 'تسليم مزدوج سلس: موجزات تطبيق العملاء + مساحة بوت Microsoft Teams · ذكاء عُمان والإقليم والعالم'
            : 'Seamless dual-surface delivery: customer app feeds + Microsoft Teams bot · Oman, regional & global intelligence'}
        </p>
        <p className="compliance">
          {rtl
            ? 'حوكمة مدمجة: فصل الملخص التحريري عن إفصاحات مسقط الرسمية · إطار تعليمي غير استشاري'
            : 'Built-in governance: editorial summaries separated from official MSX disclosures · educational / non-advisory framing'}
        </p>
        <p className="hint">
          {rtl
            ? 'بدّل EN/عربي · اضغط «ماذا يعني لك؟» · غيّر عدسات Teams'
            : 'Toggle EN/AR · tap “What does this mean to you?” · switch Teams lenses'}
        </p>
      </footer>

      <Toast message={toast} />
    </div>
  )
}
