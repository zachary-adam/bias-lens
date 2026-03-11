import BiasGauge from './BiasGauge'
import ModelCards from './ModelCards'

function biasColor(score) {
  if (score < -0.6) return '#dc2626'
  if (score < -0.2) return '#ea580c'
  if (score <  0.2) return '#059669'
  if (score <  0.6) return '#2563eb'
  return '#1d4ed8'
}

function AgreementBar({ ima }) {
  const pct   = Math.round(ima * 100)
  const color = ima >= 0.7 ? '#059669' : ima >= 0.5 ? '#d97706' : '#dc2626'
  const label = ima >= 0.7 ? 'High' : ima >= 0.5 ? 'Moderate' : 'Low'
  return (
    <div
      className="flex flex-col gap-2 p-4 rounded-xl"
      style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
          Inter-Model Agreement
        </p>
        <span className="text-xs font-semibold" style={{ color }}>
          {label} · {pct}%
        </span>
      </div>
      <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.06)' }}>
        <div
          className="h-full rounded-full"
          style={{ width: `${pct}%`, background: color, transition: 'width 1s ease' }}
        />
      </div>
      <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
        {ima >= 0.7
          ? 'All three models agree on classification direction — high confidence.'
          : ima >= 0.5
          ? 'Models show some divergence; the text may contain mixed signals.'
          : 'Models disagree significantly. Human review recommended.'}
      </p>
    </div>
  )
}

function AnalysisResponse({ response }) {
  return (
    <div
      className="p-5 rounded-xl animate-fade-in"
      style={{
        background: 'rgba(201,100,66,0.04)',
        border: '1px solid rgba(201,100,66,0.15)',
      }}
    >
      <div className="flex items-center gap-2 mb-3">
        <svg viewBox="0 0 32 32" width="14" height="14" fill="none">
          <path d="M16 2v28M2 16h28M6.34 6.34l19.32 19.32M25.66 6.34L6.34 25.66"
            stroke="#c96442" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <p className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
          Analysis
        </p>
      </div>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        {response}
      </p>
    </div>
  )
}

export default function ResultsView({ results }) {
  const { text, ensembleScore, categoryDisplay, ima, models, response } = results
  const color = biasColor(ensembleScore)

  return (
    <div className="max-w-3xl mx-auto w-full px-5 py-8 flex flex-col gap-5 animate-fade-in">

      {/* Source text */}
      <div
        className="px-4 py-3.5 rounded-xl"
        style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}
      >
        <p className="text-[10px] font-medium uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>
          Analyzed Text
        </p>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          "{text}"
        </p>
      </div>

      {/* Gauge + stats */}
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_240px] gap-4 items-center">
        <div className="flex justify-center py-1">
          <BiasGauge score={ensembleScore} category={categoryDisplay} ima={ima} />
        </div>
        <div className="flex flex-col gap-3">
          <AgreementBar ima={ima} />
          <div
            className="p-4 rounded-xl"
            style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}
          >
            <p className="text-[10px] font-medium uppercase tracking-widest mb-1.5" style={{ color: 'var(--text-muted)' }}>
              Ensemble Score
            </p>
            <p className="text-2xl font-bold tracking-tight" style={{ color }}>
              {ensembleScore >= 0 ? '+' : ''}{ensembleScore.toFixed(4)}
            </p>
            <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
              GPT-4o · Gemini · Mistral-7B
            </p>
          </div>
        </div>
      </div>

      {/* Response */}
      <AnalysisResponse response={response} />

      {/* Model cards */}
      <div>
        <p className="text-[11px] font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>
          Individual Model Classifications
        </p>
        <ModelCards models={models} />
      </div>

      <p className="text-[11px] text-center pb-2 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
        FrameScope detects <em>how</em> text is framed, not whether its claims are true.
        For research and educational use.
      </p>
    </div>
  )
}
