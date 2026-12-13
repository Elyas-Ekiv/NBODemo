export default function PhoneFrame({
  children,
  label,
  focused,
  onFocus,
  focusHint,
  focusedHint,
}) {
  return (
    <div className={`phone-wrap ${focused ? 'is-focused' : ''}`}>
      {label && (
        <button type="button" className="phone-label" onClick={onFocus}>
          {label}
          <span className="focus-hint">
            {focused ? focusedHint || '· focused' : focusHint || '· tap to focus'}
          </span>
        </button>
      )}
      <div className="phone">
        <div className="phone-glow" aria-hidden />
        <div className="phone-silhouette">
          <span className="phone-btn phone-btn--silent" aria-hidden />
          <span className="phone-btn phone-btn--vol-up" aria-hidden />
          <span className="phone-btn phone-btn--vol-down" aria-hidden />
          <span className="phone-btn phone-btn--power" aria-hidden />
          <div className="phone-bezel">
            <div className="phone-island" aria-hidden>
              <span className="island-cam" />
            </div>
            <div className="phone-screen">{children}</div>
            <div className="phone-home-indicator" />
          </div>
        </div>
        <div className="phone-reflection" aria-hidden />
      </div>
    </div>
  )
}
