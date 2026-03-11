import { PanelLeft, Settings } from 'lucide-react'

const ORCID_ICON = (
  <svg viewBox="0 0 256 256" width="13" height="13" fill="currentColor">
    <path d="M128 0C57.3 0 0 57.3 0 128s57.3 128 128 128 128-57.3 128-128S198.7 0 128 0zM86.3 186.2H70.9V105.2h15.4v81zm-7.7-92.1c-4.9 0-8.9-4-8.9-8.9s4-8.9 8.9-8.9 8.9 4 8.9 8.9-4 8.9-8.9 8.9zM185.5 186.2h-15.4v-39.3c0-9.4-.2-21.4-13.1-21.4-13.1 0-15.1 10.2-15.1 20.7v40h-15.4v-81h14.8v11.1h.2c2.1-3.9 7.1-8 14.6-8 15.6 0 18.5 10.3 18.5 23.6v54.3z"/>
  </svg>
)

const LINKEDIN_ICON = (
  <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const GITHUB_ICON = (
  <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
)

function NavLink({ href, icon, label, title }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={title}
      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors"
      style={{ color: 'var(--text-secondary)' }}
      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.05)'; e.currentTarget.style.color = 'var(--text-primary)' }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)' }}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </a>
  )
}

export default function Header({ setSidebarOpen, onSettings }) {
  return (
    <header
      className="flex items-center justify-between px-4 py-3 shrink-0"
      style={{
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg-elevated)',
      }}
    >
      {/* Left: sidebar toggle + logo */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen((v) => !v)}
          className="p-1.5 rounded-lg transition-colors"
          style={{ color: 'var(--text-muted)' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.05)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          title="Toggle history"
        >
          <PanelLeft size={16} />
        </button>

        <div className="flex items-center gap-2.5">
          {/* ZA monogram */}
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 select-none"
            style={{
              background: 'var(--text-primary)',
              color: 'white',
            }}
          >
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '-0.5px', lineHeight: 1 }}>ZA</span>
          </div>

          <span className="font-semibold text-[15px] tracking-tight" style={{ color: 'var(--text-primary)' }}>
            FrameScope
          </span>
          <span
            className="text-[10px] font-medium px-1.5 py-0.5 rounded-full"
            style={{
              background: 'rgba(201,100,66,0.1)',
              color: 'var(--accent)',
              border: '1px solid rgba(201,100,66,0.2)',
            }}
          >
            BETA
          </span>
        </div>
      </div>

      {/* Right: author links + settings */}
      <div className="flex items-center gap-0.5">
        <NavLink
          href="https://orcid.org/0009-0002-6044-1054"
          icon={ORCID_ICON}
          label="ORCID"
          title="Zachary Adam — ORCID 0009-0002-6044-1054"
        />
        <NavLink
          href="https://github.com/zachary-adam"
          icon={GITHUB_ICON}
          label="GitHub"
          title="github.com/zachary-adam"
        />
        <NavLink
          href="https://www.linkedin.com/in/zachary-adam-3343b73b3"
          icon={LINKEDIN_ICON}
          label="LinkedIn"
          title="linkedin.com/in/zachary-adam-3343b73b3"
        />

        <div style={{ width: '1px', height: '16px', background: 'var(--border-strong)', margin: '0 4px' }} />

        <button
          onClick={onSettings}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors"
          style={{ color: 'var(--text-secondary)' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.05)'; e.currentTarget.style.color = 'var(--text-primary)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)' }}
          title="API key settings"
        >
          <Settings size={13} />
          <span className="hidden sm:inline">Settings</span>
        </button>
      </div>
    </header>
  )
}
