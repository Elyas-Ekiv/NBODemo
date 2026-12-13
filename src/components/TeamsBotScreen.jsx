import { useState } from 'react'
import StatusBar from './StatusBar'
import { TEAMS_WORKSPACES, t } from '../data/content'

export default function TeamsBotScreen({ onToast, lang }) {
  const [workspace, setWorkspace] = useState('corporate')
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState([])
  const rtl = lang === 'ar'

  const ws = TEAMS_WORKSPACES.find((w) => w.id === workspace)

  const send = () => {
    const text = draft.trim()
    if (!text) return
    setMessages((m) => [...m, { role: 'user', text }])
    setDraft('')
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: 'bot',
          text: rtl
            ? `السهم: تم تسجيله لـ ${t(ws.short, lang)}. سأرفق إشارات عُمان والإقليم في موجزك التالي.`
            : `AlSahm: Noted for ${t(ws.short, lang)}. I'll attach relevant Oman / regional signals to your next brief.`,
        },
      ])
      onToast(rtl ? 'رد البوت' : 'Bot replied')
    }, 450)
  }

  return (
    <div className={`app-screen teams-screen ${rtl ? 'is-rtl' : ''}`}>
      <header className="teams-header">
        <StatusBar />
        <div className="teams-header-row">
          <button type="button" className="icon-btn" aria-label="Back" onClick={() => onToast(rtl ? 'تنقل Teams' : 'Teams navigation')}>
            {rtl ? '→' : '←'}
          </button>
          <div className="bot-identity">
            <div className="bot-avatar" aria-hidden>
              ✦
            </div>
            <div>
              <p className="bot-name">{rtl ? 'بوت البنك الداخلي' : 'NBO Internal Bot'}</p>
              <p className="bot-sub">{rtl ? 'ذكاء السهم' : 'AlSahm Intelligence'}</p>
            </div>
          </div>
          <div className="header-actions">
            <button type="button" aria-label="Call" onClick={() => onToast(rtl ? 'مكالمة تجريبية' : 'Teams call (demo)')}>
              ◉
            </button>
            <button type="button" aria-label="Settings" onClick={() => onToast(rtl ? 'إعدادات البوت' : 'Bot settings')}>
              ⚙
            </button>
          </div>
        </div>
      </header>

      <div className="chip-row teams-chips" role="tablist" aria-label="Workspace">
        {TEAMS_WORKSPACES.map((w) => (
          <button
            key={w.id}
            type="button"
            role="tab"
            aria-selected={workspace === w.id}
            className={`chip ${workspace === w.id ? 'is-active teams-active' : ''}`}
            onClick={() => {
              setWorkspace(w.id)
              setMessages([])
              onToast(t(w.short, lang))
            }}
          >
            {t(w.short, lang)}
          </button>
        ))}
      </div>

      <div className="screen-scroll teams-scroll">
        <p className="teams-channel-label">{t(ws.channel, lang)}</p>

        <article className="alert-card">
          <div className="alert-tags">
            {t(ws.alert.tags, lang).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <p className="alert-kicker">{t(ws.alert.subtitle, lang)}</p>
          <h3>{t(ws.alert.title, lang)}</h3>
          <ul>
            {t(ws.alert.bullets, lang).map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="action-row">
            {t(ws.alert.actions, lang).map((a) => (
              <button
                key={a}
                type="button"
                className="action-btn"
                onClick={() => onToast(rtl ? `${a} — تم` : `${a} — done`)}
              >
                {a}
              </button>
            ))}
          </div>
        </article>

        <article className="secondary-card">
          <h4>{t(ws.secondary.title, lang)}</h4>
          <p>{t(ws.secondary.body, lang)}</p>
        </article>

        {messages.map((m, i) => (
          <div key={`${m.role}-${i}`} className={`chat-bubble ${m.role}`}>
            {m.text}
          </div>
        ))}
      </div>

      <div className="composer">
        <button type="button" className="icon-btn" aria-label="Attach" onClick={() => onToast(rtl ? 'إرفاق ملف' : 'Attach file')}>
          +
        </button>
        <input
          type="text"
          placeholder={rtl ? 'اكتب رسالة' : 'Type a message'}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') send()
          }}
        />
        <button type="button" className="send-btn" aria-label="Send" onClick={send}>
          ➤
        </button>
      </div>
    </div>
  )
}
