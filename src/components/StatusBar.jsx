export default function StatusBar({ dark = false }) {
  return (
    <div className={`status-bar ${dark ? 'status-bar--dark' : ''}`}>
      <span className="status-time">9:41</span>
      <div className="status-icons" aria-hidden>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
          <rect x="0" y="7" width="3" height="5" rx="0.6" />
          <rect x="4.5" y="5" width="3" height="7" rx="0.6" />
          <rect x="9" y="2.5" width="3" height="9.5" rx="0.6" />
          <rect x="13.5" y="0" width="3" height="12" rx="0.6" opacity="0.28" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
          <path d="M8 2.2c2.4 0 4.5 1.1 5.9 2.8l-1.4 1.4A5.8 5.8 0 0 0 8 4.4a5.8 5.8 0 0 0-4.5 2L2.1 5C3.5 3.3 5.6 2.2 8 2.2Zm0 3.2c1.4 0 2.6.6 3.4 1.5L10 8.4A2.7 2.7 0 0 0 8 7.6c-.8 0-1.5.3-2.1.8L4.6 6.9A4.7 4.7 0 0 1 8 5.4Zm0 3.2c.5 0 .9.2 1.2.5L8 10.3 6.8 9.1c.3-.3.7-.5 1.2-.5Z" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="currentColor">
          <rect x="0.6" y="1" width="20" height="10" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <rect x="2.2" y="2.6" width="15.2" height="6.8" rx="1.2" />
          <path d="M22.2 4.2c.9.6.9 2.9 0 3.6V4.2Z" opacity="0.45" />
        </svg>
      </div>
    </div>
  )
}
