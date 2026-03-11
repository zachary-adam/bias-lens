import { useRef, useEffect } from 'react'
import { ArrowUp, Loader2 } from 'lucide-react'

const MAX_CHARS = 2000

export default function InputArea({ value, onChange, onSubmit, isAnalyzing }) {
  const textareaRef = useRef(null)

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 200) + 'px'
  }, [value])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      onSubmit()
    }
  }

  const canSubmit = value.trim().length > 0 && !isAnalyzing
  const charsLeft = MAX_CHARS - value.length

  return (
    <div
      className="shrink-0 px-4 pb-5 pt-3"
      style={{ background: 'var(--bg-base)' }}
    >
      <div className="max-w-2xl mx-auto">
        <div
          className="relative flex items-end gap-3 rounded-2xl px-4 py-3.5"
          style={{
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-strong)',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value.slice(0, MAX_CHARS))}
            onKeyDown={handleKeyDown}
            placeholder="Paste any text to analyze its ideological framing…"
            rows={1}
            disabled={isAnalyzing}
            style={{
              flex: 1,
              color: 'var(--text-primary)',
              caretColor: 'var(--accent)',
              maxHeight: '200px',
              overflowY: 'auto',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              resize: 'none',
              padding: 0,
              fontSize: '14px',
              lineHeight: '1.65',
              fontFamily: 'inherit',
            }}
          />

          <div className="flex items-center gap-2 shrink-0 pb-0.5">
            {value.length > MAX_CHARS * 0.8 && (
              <span
                className="text-[10px] tabular-nums"
                style={{ color: charsLeft < 100 ? '#dc2626' : 'var(--text-muted)' }}
              >
                {charsLeft}
              </span>
            )}
            <button
              onClick={onSubmit}
              disabled={!canSubmit}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-150"
              style={{
                background: canSubmit ? 'var(--text-primary)' : 'rgba(0,0,0,0.07)',
                color: canSubmit ? 'white' : 'var(--text-muted)',
                cursor: canSubmit ? 'pointer' : 'not-allowed',
              }}
            >
              {isAnalyzing ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <ArrowUp size={13} />
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between mt-2 px-1">
          <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
            <kbd className="px-1 py-0.5 rounded text-[9px]" style={{ background: 'rgba(0,0,0,0.06)', color: 'var(--text-muted)' }}>Enter</kbd>{' '}
            to analyze &nbsp;·&nbsp;{' '}
            <kbd className="px-1 py-0.5 rounded text-[9px]" style={{ background: 'rgba(0,0,0,0.06)', color: 'var(--text-muted)' }}>Shift+Enter</kbd>{' '}
            for newline
          </p>
          <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
            Multi-model ensemble · MIT License
          </p>
        </div>
      </div>
    </div>
  )
}
