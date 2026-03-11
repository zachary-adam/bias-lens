const EXAMPLES = [
  {
    label: 'Progressive',
    text: 'The billionaire class has rigged the system against working people through corporate welfare, union-busting, and tax evasion.',
  },
  {
    label: 'Conservative',
    text: 'Government overreach and radical left policies are destroying American liberty. We must stand up for constitutional freedoms.',
  },
  {
    label: 'Neutral',
    text: 'The Federal Reserve raised interest rates by 25 basis points, citing persistent inflation above its 2% annual target.',
  },
  {
    label: 'Progressive',
    text: 'Climate change is an existential threat demanding immediate systemic transformation of our fossil-fuel-dependent economy.',
  },
  {
    label: 'Conservative',
    text: 'The mainstream media refuses to cover stories that matter to real Americans while pushing a progressive agenda.',
  },
  {
    label: 'Neutral',
    text: 'Researchers published findings on income mobility trends, finding regional variation correlated with educational attainment.',
  },
]

const LABEL_COLORS = {
  Progressive: '#dc2626',
  Conservative: '#2563eb',
  Neutral: '#059669',
}

export default function EmptyState({ onExample }) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 py-10 animate-fade-in">
      <div className="w-full max-w-2xl">

        {/* Heading */}
        <div className="flex flex-col items-center mb-10">
          <svg viewBox="0 0 32 32" width="36" height="36" fill="none" className="mb-5">
            <path
              d="M16 2v28M2 16h28M6.34 6.34l19.32 19.32M25.66 6.34L6.34 25.66"
              stroke="#c96442" strokeWidth="2.2" strokeLinecap="round"
            />
          </svg>
          <h1 className="text-2xl font-semibold tracking-tight mb-2.5" style={{ color: 'var(--text-primary)' }}>
            How biased is it?
          </h1>
          <p className="text-sm text-center max-w-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Paste any text and FrameScope uses a three-model ensemble — GPT-4o,
            Gemini 1.5 Pro, and Mistral-7B — to detect ideological framing.
          </p>
        </div>

        {/* Examples */}
        <p
          className="text-[11px] font-medium uppercase tracking-widest text-center mb-3"
          style={{ color: 'var(--text-muted)' }}
        >
          Try an example
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {EXAMPLES.map((ex, i) => {
            const color = LABEL_COLORS[ex.label]
            return (
              <button
                key={i}
                onClick={() => onExample(ex.text)}
                className="text-left px-4 py-3.5 rounded-xl transition-all duration-150"
                style={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow-sm)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)'
                  e.currentTarget.style.borderColor = 'rgba(0,0,0,0.14)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
                  e.currentTarget.style.borderColor = 'var(--border)'
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                    style={{
                      background: `${color}12`,
                      color,
                      border: `1px solid ${color}25`,
                    }}
                  >
                    {ex.label}
                  </span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  "{ex.text.slice(0, 88)}{ex.text.length > 88 ? '…' : ''}"
                </p>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
