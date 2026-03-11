import { getResponse } from '../data/responseBank'
import { getKeys } from './apiKeys'
import { classifyWithOpenAI, classifyWithGemini, classifyWithHuggingFace } from './realApi'

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// ── Mock fallback (keyword heuristic) ──────────────────────────────────────

const LEFT_MARKERS = [
  'progressive', 'social justice', 'inequality', 'corporate greed',
  'systemic racism', 'climate crisis', 'universal healthcare', 'tax the rich',
  'working class', 'marginalized', 'oppression', 'solidarity', 'immigrant rights',
  'wealth gap', 'billionaire', 'exploitation', 'collective', 'grassroots',
  'intersectional', 'structural', 'dismantl', 'defund', 'equity',
]
const RIGHT_MARKERS = [
  'traditional values', 'free market', 'government overreach', 'socialist',
  'border security', 'second amendment', 'law and order', 'patriot',
  'mainstream media', 'deep state', 'cancel culture', 'liberty', 'constitutional',
  'radical left', 'woke', 'big government', 'taxpayer', 'freedom',
  'founding fathers', 'america first', 'elites', 'regime', 'globalist',
]

function mockScore(text) {
  const lower = text.toLowerCase()
  let left = 0, right = 0
  LEFT_MARKERS.forEach(m  => { if (lower.includes(m)) left++ })
  RIGHT_MARKERS.forEach(m => { if (lower.includes(m)) right++ })
  const total = left + right
  if (total === 0) return (Math.random() - 0.5) * 0.25
  return Math.max(-1, Math.min(1, (right - left) / Math.max(total, 3)))
}

function addNoise(base, spread) {
  return Math.max(-1, Math.min(1, base + (Math.random() - 0.5) * spread))
}

function mockReasoning(score) {
  const abs = Math.abs(score)
  if (abs < 0.2) return 'Balanced linguistic framing with no dominant ideological indicators. [demo]'
  if (score < -0.6) return 'Progressive framing: collective action emphasis, systemic critique, redistributive language. [demo]'
  if (score < -0.2) return 'Mild left-leaning word choice and emphasis patterns detected. [demo]'
  if (score > 0.6)  return 'Conservative framing: individual liberty emphasis, traditional value appeals. [demo]'
  if (score > 0.2)  return 'Mild right-leaning framing via market-solution emphasis and individual agency language. [demo]'
  return 'Borderline classification; mixed ideological signals present. [demo]'
}

// ── Label helpers ──────────────────────────────────────────────────────────

function getLabel(score) {
  if (score <= -0.6) return 'strongly_left'
  if (score <= -0.2) return 'lean_left'
  if (score <=  0.2) return 'neutral'
  if (score <=  0.6) return 'lean_right'
  return 'strongly_right'
}

function getLabelDisplay(label) {
  return {
    strongly_left:  'Strongly Left',
    lean_left:      'Lean Left',
    neutral:        'Neutral',
    lean_right:     'Lean Right',
    strongly_right: 'Strongly Right',
  }[label] || label
}

// ── Per-model classification ───────────────────────────────────────────────

async function runModel(name, realFn, key, mockScoreBase, mockSpread) {
  if (key) {
    try {
      const result = await realFn()
      const score = Math.max(-1, Math.min(1, Number(result.bias_score) || 0))
      return {
        score,
        label: result.label || getLabel(score),
        labelDisplay: getLabelDisplay(result.label || getLabel(score)),
        confidence: Math.max(0, Math.min(1, Number(result.confidence) || 0.75)),
        reasoning: result.reasoning || '',
        source: 'live',
        error: null,
      }
    } catch (err) {
      // API failed — fall back to mock and surface the error
      const score = addNoise(mockScoreBase, mockSpread)
      return {
        score,
        label: getLabel(score),
        labelDisplay: getLabelDisplay(getLabel(score)),
        confidence: 0.55 + Math.random() * 0.2,
        reasoning: mockReasoning(score),
        source: 'error',
        error: err.message,
      }
    }
  }

  // No key — use mock
  const score = addNoise(mockScoreBase, mockSpread)
  return {
    score,
    label: getLabel(score),
    labelDisplay: getLabelDisplay(getLabel(score)),
    confidence: 0.55 + Math.random() * 0.3,
    reasoning: mockReasoning(score),
    source: 'demo',
    error: null,
  }
}

// ── Main export ────────────────────────────────────────────────────────────

export async function analyzeText(text) {
  const keys = getKeys()
  const base = mockScore(text)

  // Run all three models in parallel
  const [gpt4o, gemini, huggingface] = await Promise.all([
    runModel('GPT-4o', () => classifyWithOpenAI(text, keys.openai),   keys.openai, base, 0.22),
    runModel('Gemini', () => classifyWithGemini(text, keys.gemini),   keys.gemini, base, 0.28),
    runModel('HF',     () => classifyWithHuggingFace(text, keys.hf),  keys.hf,     base, 0.44),
  ])

  // Weighted ensemble: GPT-4o 0.40, Gemini 0.35, HuggingFace 0.25
  const ensembleScore = Math.max(-1, Math.min(1,
    gpt4o.score * 0.40 + gemini.score * 0.35 + huggingface.score * 0.25
  ))

  // Inter-model agreement
  const scores  = [gpt4o.score, gemini.score, huggingface.score]
  const mean    = scores.reduce((a, b) => a + b, 0) / 3
  const variance = scores.reduce((s, x) => s + (x - mean) ** 2, 0) / 3
  const ima     = Math.max(0, Math.min(1, 1 - Math.sqrt(variance) / 0.5))

  const category = getLabel(ensembleScore)

  return {
    text,
    ensembleScore,
    category,
    categoryDisplay: getLabelDisplay(category),
    ima,
    models: {
      gpt4o:       { name: 'GPT-4o',         weight: 0.40, ...gpt4o       },
      gemini:      { name: 'Gemini 1.5 Pro',  weight: 0.35, ...gemini      },
      huggingface: { name: 'Mistral-7B',      weight: 0.25, ...huggingface },
    },
    response: getResponse(category, ima),
    timestamp: new Date(),
  }
}
