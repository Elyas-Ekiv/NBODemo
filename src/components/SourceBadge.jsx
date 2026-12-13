export default function SourceBadge({ source, lang }) {
  const isMsx = source === 'msx'
  return (
    <span className={`source-badge ${isMsx ? 'is-msx' : 'is-editorial'}`}>
      {isMsx
        ? lang === 'ar'
          ? 'إفصاح مسقط الرسمي'
          : 'Official MSX disclosure'
        : lang === 'ar'
          ? 'ملخص تحريري · السهم'
          : 'AlSahm editorial'}
    </span>
  )
}
