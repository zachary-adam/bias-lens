import { useState, useEffect } from 'react'
import { X, Eye, EyeOff, CheckCircle, AlertCircle, Info } from 'lucide-react'
import { getKeys, saveKeys } from '../utils/apiKeys'

const MODELS = [
  {
    key: 'openai',
    name: 'GPT-4o',
    provider: 'OpenAI',
    placeholder: 'sk-…',
    weight: '40%',
    docsUrl: 'https://platform.openai.com/api-keys',
    docsLabel: 'platform.openai.com',
    icon: (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
        <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494z" />
      </svg>
    ),
  },
  {
    key: 'gemini',
    name: 'Gemini 1.5 Pro',
    provider: 'Google',
    placeholder: 'AIza…',
    weight: '35%',
    docsUrl: 'https://aistudio.google.com/apikey',
    docsLabel: 'aistudio.google.com',
    icon: (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
        <path d="M11.04 0C9.78 4.93 5.81 8.84.88 10.08c4.93 1.24 8.9 5.14 10.16 10.08C12.28 15.22 16.22 11.32 21.12 10.08 16.22 8.84 12.28 4.93 11.04 0z" />
      </svg>
    ),
  },
  {
    key: 'hf',
    name: 'Mistral-7B',
    provider: 'HuggingFace',
    placeholder: 'hf_…',
    weight: '25%',
    docsUrl: 'https://huggingface.co/settings/tokens',
    docsLabel: 'huggingface.co/settings/tokens',
    icon: (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M4 6h16M4 10h12M4 14h14M4 18h10" />
      </svg>
    ),
  },
]

function KeyField({ model, value, onChange }) {
  const [show, setShow] = useState(false)
  const filled = value.trim().length > 0

  return (
    <div
      className="p-4 rounded-xl"
      style={{ background: 'var(--bg-base)', border: '1px solid var(--border)' }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: 'rgba(0,0,0,0.06)', color: 'var(--text-secondary)' }}
          >
            {model.icon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                {model.name}
              </p>
              <span
                className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
                style={{
                  background: filled ? 'rgba(5,150,105,0.1)' : 'rgba(0,0,0,0.06)',
                  color: filled ? '#059669' : 'var(--text-muted)',
                  border: `1px solid ${filled ? 'rgba(5,150,105,0.2)' : 'transparent'}`,
                }}
              >
                {filled ? '● Active' : '○ Demo mode'}
              </span>
            </div>
            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {model.provider} · ensemble weight {model.weight}
            </p>
          </div>
        </div>
      </div>

      <div
        className="flex items-center gap-2 rounded-lg px-3 py-2"
        style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-strong)' }}
      >
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={model.placeholder}
          className="flex-1 bg-transparent text-xs"
          style={{
            border: 'none',
            outline: 'none',
            color: 'var(--text-primary)',
            fontFamily: 'monospace',
            fontSize: '12px',
          }}
          autoComplete="off"
          spellCheck={false}
        />
        <button
          type="button"
          onClick={() => setShow(v => !v)}
          className="shrink-0 transition-colors"
          style={{ color: 'var(--text-muted)' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--text-secondary)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
        >
          {show ? <EyeOff size={13} /> : <Eye size={13} />}
        </button>
        {filled && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="shrink-0 text-[10px] transition-colors"
            style={{ color: 'var(--text-muted)' }}
            onMouseEnter={e => e.currentTarget.style.color = '#dc2626'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            Clear
          </button>
        )}
      </div>

      <a
        href={model.docsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 mt-2 text-[10px] transition-colors"
        style={{ color: 'var(--text-muted)' }}
        onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
        onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
      >
        Get API key → {model.docsLabel}
      </a>
    </div>
  )
}

export default function SettingsPanel({ open, onClose }) {
  const [keys, setKeys] = useState({ openai: '', gemini: '', hf: '' })
  const [saved, setSaved] = useState(false)

  // Load saved keys on open
  useEffect(() => {
    if (open) {
      setKeys(getKeys())
      setSaved(false)
    }
  }, [open])

  const handleSave = () => {
    saveKeys(keys)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const setKey = (k) => (v) => setKeys(prev => ({ ...prev, [k]: v }))

  if (!open) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40"
        style={{ background: 'rgba(0,0,0,0.25)', backdropFilter: 'blur(2px)' }}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className="fixed top-0 right-0 h-full z-50 flex flex-col overflow-hidden"
        style={{
          width: '400px',
          background: 'var(--bg-elevated)',
          borderLeft: '1px solid var(--border)',
          boxShadow: '-8px 0 32px rgba(0,0,0,0.1)',
          animation: 'slideInRight 0.22s ease',
        }}
      >
        <style>{`@keyframes slideInRight { from { transform: translateX(40px); opacity:0; } to { transform: translateX(0); opacity:1; } }`}</style>

        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 shrink-0"
          style={{ borderBottom: '1px solid var(--border)' }}
        >
          <div>
            <h2 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>API Keys</h2>
            <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Stored locally in your browser only
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
            style={{ color: 'var(--text-muted)' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.06)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <X size={15} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {/* Info banner */}
          <div
            className="flex gap-2.5 p-3.5 rounded-xl mb-5 text-xs leading-relaxed"
            style={{
              background: 'rgba(201,100,66,0.06)',
              border: '1px solid rgba(201,100,66,0.18)',
              color: 'var(--text-secondary)',
            }}
          >
            <Info size={13} className="shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
            <span>
              Keys are saved to <strong>localStorage</strong> and never leave your browser.
              Without keys, FrameScope runs in <strong>demo mode</strong> using a keyword heuristic.
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {MODELS.map(model => (
              <KeyField
                key={model.key}
                model={model}
                value={keys[model.key]}
                onChange={setKey(model.key)}
              />
            ))}
          </div>

          {/* How it works */}
          <div className="mt-5 p-4 rounded-xl" style={{ background: 'var(--bg-base)', border: '1px solid var(--border)' }}>
            <p className="text-[11px] font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>How it works</p>
            <ul className="flex flex-col gap-1.5">
              {[
                'Models without keys run in demo mode (keyword heuristic)',
                'Models with keys call the real API in parallel',
                'If a live API call fails, it falls back to demo automatically',
                'The ensemble score is always computed from all three',
              ].map((t, i) => (
                <li key={i} className="flex gap-2 text-[11px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  <span className="shrink-0 mt-0.5" style={{ color: 'var(--accent)' }}>·</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div
          className="px-5 py-4 shrink-0 flex items-center justify-between"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm transition-colors"
            style={{ color: 'var(--text-secondary)' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.05)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-all"
            style={{
              background: saved ? '#059669' : 'var(--text-primary)',
              color: 'white',
              cursor: 'pointer',
            }}
          >
            {saved ? (
              <>
                <CheckCircle size={14} />
                Saved
              </>
            ) : (
              'Save keys'
            )}
          </button>
        </div>
      </div>
    </>
  )
}
