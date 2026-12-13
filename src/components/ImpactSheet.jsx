import { OFFERS, t } from '../data/content'

export default function ImpactSheet({ open, onClose, impact, offerIds = [], lang, onToast }) {
  if (!open) return null

  const offers = offerIds.map((id) => OFFERS[id]).filter(Boolean)

  return (
    <div className="impact-sheet" role="dialog" aria-label={lang === 'ar' ? 'ماذا يعني لك' : 'What this means to you'}>
      <div className="impact-sheet-handle" />
      <div className="impact-sheet-head">
        <div>
          <p className="impact-kicker">
            {lang === 'ar' ? 'ماذا يعني لك؟' : 'What does this mean to you?'}
          </p>
          <p className="impact-sub">
            {lang === 'ar'
              ? 'طبقة أثر شخصية · عروض البنك الوطني المناسبة'
              : 'Personal impact layer · best-fit NBO offers'}
          </p>
        </div>
        <button type="button" className="impact-close" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>

      <p className="impact-body">{t(impact, lang)}</p>

      {offers.length > 0 && (
        <div className="offer-stack">
          <p className="offer-label">
            {lang === 'ar' ? 'عروض مناسبة من البنك الوطني العماني' : 'Best-fit NBO offers'}
          </p>
          {offers.map((offer) => (
            <button
              key={offer.id}
              type="button"
              className="offer-card"
              onClick={() =>
                onToast(
                  lang === 'ar'
                    ? `فتح ${t(offer.name, lang)} (عرض تجريبي)`
                    : `Opening ${t(offer.name, lang)} (demo)`,
                )
              }
            >
              <div>
                <strong>{t(offer.name, lang)}</strong>
                <span>{t(offer.blurb, lang)}</span>
              </div>
              <em>{t(offer.cta, lang)} →</em>
            </button>
          ))}
        </div>
      )}

      <p className="compliance-note">
        {lang === 'ar'
          ? 'تعليمي فقط · السهم ليس وسيطاً مرخّصاً أو مستشاراً استثمارياً · مع إسناد المصادر'
          : 'Educational only · AlSahm is not a licensed broker or investment advisor · source attributed'}
      </p>
    </div>
  )
}
