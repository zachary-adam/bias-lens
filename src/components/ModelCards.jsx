import { AlertCircle } from 'lucide-react'

function biasColor(score) {
  if (score < -0.6) return '#dc2626'
  if (score < -0.2) return '#ea580c'
  if (score <  0.2) return '#059669'
  if (score <  0.6) return '#2563eb'
  return '#1d4ed8'
}

function badgeStyle(label) {
  const map = {
    strongly_left:  { bg: '#dc262612', color: '#dc2626', border: '#dc262620' },
    lean_left:      { bg: '#ea580c12', color: '#ea580c', border: '#ea580c20' },
    neutral:        { bg: '#05996912', color: '#059669', border: '#05996920' },
    lean_right:     { bg: '#2563eb12', color: '#2563eb', border: '#2563eb20' },
    strongly_right: { bg: '#1d4ed812', color: '#1d4ed8', border: '#1d4ed820' },
  }
  return map[label] || map.neutral
}

const MODEL_ICONS = {
  'GPT-4o': (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494z" />
    </svg>
  ),
  'Gemini 1.5 Pro': (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
      <path d="M11.04 0C9.78 4.93 5.81 8.84.88 10.08c4.93 1.24 8.9 5.14 10.16 10.08C12.28 15.22 16.22 11.32 21.12 10.08 16.22 8.84 12.28 4.93 11.04 0z" />
    </svg>
  ),
  'Mistral-7B': (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M4 6h16M4 10h12M4 14h14M4 18h10" />
    </svg>
  ),
}

const SOURCE_BADGE = {
  live:  { label: 'Live',  bg: 'rgba(5,150,105,0.1)',  color: '#059669', border: 'rgba(5,150,105,0.2)'  },
  demo:  { label: 'Demo',  bg: 'rgba(0,0,0,0.05)',     color: '#9ca3af', border: 'transparent'           },
  error: { label: 'Error', bg: 'rgba(220,38,38,0.08)', color: '#dc2626', border: 'rgba(220,38,38,0.2)'  },
}

function ScoreBar({ score }) {
  const pct   = ((score + 1) / 2) * 100
  const color = biasColor(score)
  return (
    <div className="relative h-1 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.06)' }}>
      <div
        className="absolute left-0 top-0 h-full rounded-full"
        style={{ width: `${pct}%`, background: color, transition: 'width 0.7s ease' }}
      />
      <div className="absolute top-0 h-full w-px" style={{ left: '50%', background: 'rgba(0,0,0,0.12)' }} />
    </div>
  )
}

function ModelCard({ model }) {
  const badge  = badgeStyle(model.label)
  const color  = biasColor(model.score)
  const src    = SOURCE_BADGE[model.source] || SOURCE_BADGE.demo

  return (
    <div
      className="flex flex-col gap-3 p-4 rounded-xl animate-fade-in"
      style={{
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: 'rgba(0,0,0,0.05)', color: 'var(--text-secondary)' }}
          >
            {MODEL_ICONS[model.name]}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{model.name}</p>
              <span
                className="text-[9px] font-medium px-1.5 py-0.5 rounded-full"
                style={{ background: src.bg, color: src.color, border: `1px solid ${src.border}` }}
              >
                {src.label}
              </span>
            </div>
            <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
              weight {model.weight}
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold tabular-nums" style={{ color }}>
          {model.score >= 0 ? '+' : ''}{model.score.toFixed(3)}
        </span>
      </div>

      <ScoreBar score={model.score} />

      <div className="flex items-center justify-between">
        <span
          className="text-[10px] font-medium px-2 py-0.5 rounded-full"
          style={{ background: badge.bg, color: badge.color, border: `1px solid ${badge.border}` }}
        >
          {model.labelDisplay}
        </span>
        <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
          {Math.round(model.confidence * 100)}% conf.
        </span>
      </div>

      {/* Error message */}
      {model.error && (
        <div
          className="flex items-start gap-1.5 px-2.5 py-2 rounded-lg text-[10px] leading-relaxed"
          style={{ background: 'rgba(220,38,38,0.06)', color: '#dc2626', border: '1px solid rgba(220,38,38,0.15)' }}
        >
          <AlertCircle size={11} className="shrink-0 mt-0.5" />
          <span>{model.error} — showing demo result</span>
        </div>
      )}

      <p
        className="text-[11px] leading-relaxed pt-2.5"
        style={{ color: 'var(--text-secondary)', borderTop: '1px solid var(--border)' }}
      >
        {model.reasoning}
      </p>
    </div>
  )
}

export default function ModelCards({ models }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <ModelCard model={models.gpt4o}       />
      <ModelCard model={models.gemini}      />
      <ModelCard model={models.huggingface} />
    </div>
  )
}
