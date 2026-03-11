import { Clock, ChevronRight } from 'lucide-react'

function getBiasColor(category) {
  if (category?.includes('left'))  return '#dc2626'
  if (category?.includes('right')) return '#2563eb'
  return '#059669'
}

function formatTime(date) {
  const diff = Date.now() - date
  if (diff < 60000)   return 'just now'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
  return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function truncate(text, n = 44) {
  return text.length > n ? text.slice(0, n) + '…' : text
}

export default function Sidebar({ history, onSelect }) {
  return (
    <aside
      className="w-60 flex-shrink-0 flex flex-col overflow-hidden"
      style={{
        borderRight: '1px solid var(--border)',
        background: 'var(--bg-surface)',
      }}
    >
      <div className="px-4 pt-4 pb-2 flex items-center gap-1.5">
        <Clock size={12} style={{ color: 'var(--text-muted)' }} />
        <span className="text-[11px] font-medium uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
          History
        </span>
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-4">
        {history.length === 0 ? (
          <p className="px-3 py-5 text-xs text-center" style={{ color: 'var(--text-muted)' }}>
            Analyses will appear here
          </p>
        ) : (
          <div className="flex flex-col gap-0.5">
            {history.map((item, i) => (
              <button
                key={i}
                onClick={() => onSelect(item)}
                className="w-full text-left px-3 py-2.5 rounded-lg group transition-colors"
                style={{ color: 'inherit' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.05)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {truncate(item.text)}
                </p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span
                    className="inline-block w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: getBiasColor(item.result.category) }}
                  />
                  <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                    {item.result.categoryDisplay}
                  </span>
                  <span className="text-[10px] ml-auto" style={{ color: 'var(--text-muted)' }}>
                    {formatTime(item.timestamp)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  )
}
