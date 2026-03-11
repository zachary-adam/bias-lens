import { useEffect, useRef, useState } from 'react'

const CX = 150
const CY = 146
const R  = 108
const SW = 12

function scoreToPoint(s) {
  const theta = ((180 - (s + 1) * 90) * Math.PI) / 180
  return { x: CX + R * Math.cos(theta), y: CY - R * Math.sin(theta) }
}

function buildArcPath(score) {
  if (score <= -0.999) return ''
  const start = scoreToPoint(-1)
  const end   = scoreToPoint(score)
  const span  = ((score + 1) / 2) * 180
  const large = span > 180 ? 1 : 0
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${R} ${R} 0 ${large} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`
}

function biasColor(s) {
  if (s < -0.6) return '#dc2626'
  if (s < -0.2) return '#ea580c'
  if (s <  0.2) return '#059669'
  if (s <  0.6) return '#2563eb'
  return '#1d4ed8'
}

function categoryLabel(s) {
  if (s <= -0.6) return 'Strongly Left'
  if (s <= -0.2) return 'Lean Left'
  if (s <=  0.2) return 'Neutral'
  if (s <=  0.6) return 'Lean Right'
  return 'Strongly Right'
}

export default function BiasGauge({ score = 0, category, ima }) {
  const [anim, setAnim] = useState(0)
  const rafRef  = useRef(null)
  const startTs = useRef(null)
  const fromVal = useRef(0)

  useEffect(() => {
    const from = fromVal.current
    const to   = score
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    startTs.current = null

    const tick = (ts) => {
      if (!startTs.current) startTs.current = ts
      const t = Math.min((ts - startTs.current) / 1000, 1)
      const e = t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2
      setAnim(from + (to - from) * e)
      if (t < 1) rafRef.current = requestAnimationFrame(tick)
      else fromVal.current = to
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => rafRef.current && cancelAnimationFrame(rafRef.current)
  }, [score])

  const color    = biasColor(anim)
  const arcPath  = buildArcPath(anim)
  const startPt  = scoreToPoint(-1)
  const topPt    = scoreToPoint(0)
  const endPt    = scoreToPoint(1)
  const fullArc  = `M ${startPt.x.toFixed(2)} ${startPt.y.toFixed(2)} A ${R} ${R} 0 0 0 ${topPt.x.toFixed(2)} ${topPt.y.toFixed(2)} A ${R} ${R} 0 0 0 ${endPt.x.toFixed(2)} ${endPt.y.toFixed(2)}`

  const imaColor = ima >= 0.7 ? '#059669' : ima >= 0.5 ? '#d97706' : '#dc2626'
  const imaLabel = ima >= 0.7 ? 'High' : ima >= 0.5 ? 'Moderate' : 'Low'

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 300 172" width="300" height="172">
        {/* Background track */}
        <path d={fullArc} fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth={SW} strokeLinecap="round" />

        {/* Active arc */}
        {arcPath && (
          <path d={arcPath} fill="none" stroke={color} strokeWidth={SW - 1} strokeLinecap="round" opacity="0.85" />
        )}

        {/* Tick marks */}
        {[-1, -0.5, 0, 0.5, 1].map(t => {
          const theta = ((180 - (t + 1) * 90) * Math.PI) / 180
          const ir = R - SW / 2 - 1
          const or = R + SW / 2 + 2
          return (
            <line key={t}
              x1={CX + ir * Math.cos(theta)} y1={CY - ir * Math.sin(theta)}
              x2={CX + or * Math.cos(theta)} y2={CY - or * Math.sin(theta)}
              stroke={t === 0 ? 'rgba(0,0,0,0.25)' : 'rgba(0,0,0,0.12)'}
              strokeWidth={t === 0 ? 1.8 : 1.2}
              strokeLinecap="round"
            />
          )
        })}

        {/* Needle shadow */}
        <line
          x1={CX} y1={CY + 6} x2={CX} y2={CY - 82}
          stroke="rgba(0,0,0,0.08)" strokeWidth={3} strokeLinecap="round"
          style={{ transformOrigin: `${CX}px ${CY}px`, transform: `rotate(${anim * 90 + 1}deg)` }}
        />

        {/* Needle */}
        <line
          x1={CX} y1={CY + 6} x2={CX} y2={CY - 82}
          stroke={color} strokeWidth={2} strokeLinecap="round"
          style={{ transformOrigin: `${CX}px ${CY}px`, transform: `rotate(${anim * 90}deg)`, transition: 'transform 0.04s linear' }}
        />

        {/* Pivot */}
        <circle cx={CX} cy={CY} r={7}   fill="white" stroke="rgba(0,0,0,0.12)" strokeWidth={1.5} />
        <circle cx={CX} cy={CY} r={3.5} fill={color} />

        {/* Score */}
        <text x={CX} y={CY + 22} fontSize="25" fontWeight="600" fill={color}
          textAnchor="middle" fontFamily="Inter, sans-serif" letterSpacing="-0.5">
          {anim >= 0 ? '+' : ''}{anim.toFixed(2)}
        </text>

        {/* Edge labels */}
        <text x={18}  y={CY + 20} fontSize="10" fill="rgba(0,0,0,0.3)" textAnchor="middle" fontFamily="Inter,sans-serif">Left</text>
        <text x={282} y={CY + 20} fontSize="10" fill="rgba(0,0,0,0.3)" textAnchor="middle" fontFamily="Inter,sans-serif">Right</text>
      </svg>

      {/* Labels below */}
      <div className="flex items-center gap-3 -mt-1">
        <span className="text-sm font-semibold" style={{ color }}>
          {category || categoryLabel(anim)}
        </span>
        <span
          className="text-[10px] font-medium px-2 py-0.5 rounded-full"
          style={{
            background: `${imaColor}12`,
            color: imaColor,
            border: `1px solid ${imaColor}28`,
          }}
        >
          {imaLabel} consensus · {Math.round(ima * 100)}%
        </span>
      </div>
    </div>
  )
}
