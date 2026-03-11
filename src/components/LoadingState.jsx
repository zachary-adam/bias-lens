const MODELS = [
  { name: 'GPT-4o',         provider: 'OpenAI',      delay: '0s'   },
  { name: 'Gemini 1.5 Pro', provider: 'Google',      delay: '0.15s' },
  { name: 'Mistral-7B',     provider: 'HuggingFace', delay: '0.3s'  },
]

export default function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 py-10 animate-fade-in">
      <div className="w-full max-w-sm">

        <div className="flex flex-col items-center mb-8">
          <div className="relative w-10 h-10 mb-4 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full animate-pulse-ring"
              style={{ background: 'rgba(201,100,66,0.15)' }}
            />
            <svg viewBox="0 0 32 32" width="22" height="22" fill="none">
              <path
                d="M16 2v28M2 16h28M6.34 6.34l19.32 19.32M25.66 6.34L6.34 25.66"
                stroke="#c96442" strokeWidth="2.2" strokeLinecap="round"
              />
            </svg>
          </div>
          <h2 className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
            Analyzing text
          </h2>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            Running parallel model inference…
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          {MODELS.map((model, i) => (
            <div
              key={i}
              className="flex items-center gap-3.5 px-4 py-3 rounded-xl"
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <svg
                viewBox="0 0 18 18"
                className="w-4 h-4 shrink-0 animate-spin"
                style={{ animationDuration: '1.2s', animationDelay: model.delay }}
              >
                <circle cx="9" cy="9" r="6" fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth="1.8" />
                <path d="M9 3 A6 6 0 0 1 15 9" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" />
              </svg>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                    {model.name}
                  </span>
                  <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                    {model.provider}
                  </span>
                </div>
                <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.05)' }}>
                  <div className="h-full rounded-full shimmer-bg" style={{ width: '100%' }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-[11px] mt-5" style={{ color: 'var(--text-muted)' }}>
          Aggregating via weighted consensus…
        </p>
      </div>
    </div>
  )
}
