import { useState, useCallback } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import EmptyState from './components/EmptyState'
import LoadingState from './components/LoadingState'
import ResultsView from './components/ResultsView'
import InputArea from './components/InputArea'
import SettingsPanel from './components/SettingsPanel'
import { analyzeText as runAnalysis } from './utils/analysis'

export default function App() {
  const [input, setInput]           = useState('')
  const [isAnalyzing, setAnalyzing] = useState(false)
  const [results, setResults]       = useState(null)
  const [history, setHistory]       = useState([])
  const [sidebarOpen, setSidebar]   = useState(true)
  const [settingsOpen, setSettings] = useState(false)

  const handleAnalyze = useCallback(async () => {
    const text = input.trim()
    if (!text || isAnalyzing) return

    setInput('')
    setAnalyzing(true)
    setResults(null)

    try {
      const result = await runAnalysis(text)
      setResults(result)
      setHistory((prev) => [{ text, result, timestamp: new Date() }, ...prev].slice(0, 50))
    } catch (err) {
      console.error('Analysis failed:', err)
    } finally {
      setAnalyzing(false)
    }
  }, [input, isAnalyzing])

  return (
    <div className="flex flex-col h-full" style={{ background: 'var(--bg-base)' }}>
      <Header
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebar}
        onSettings={() => setSettings(true)}
      />

      <div className="flex flex-1 overflow-hidden">
        {sidebarOpen && (
          <Sidebar history={history} onSelect={(item) => setResults(item.result)} />
        )}

        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            {!results && !isAnalyzing && (
              <EmptyState onExample={(text) => setInput(text)} />
            )}
            {isAnalyzing && <LoadingState />}
            {results && !isAnalyzing && <ResultsView results={results} />}
          </div>

          <InputArea
            value={input}
            onChange={setInput}
            onSubmit={handleAnalyze}
            isAnalyzing={isAnalyzing}
          />
        </main>
      </div>

      <SettingsPanel open={settingsOpen} onClose={() => setSettings(false)} />
    </div>
  )
}
