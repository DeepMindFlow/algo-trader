import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

interface Props {
    confidence: number
    ticker: string
}

// Zone definitions — label, range, color, start and end as fractions
const ZONES = [
    { label: 'SELL zone', range: '0–35%', color: '#f87171', from: 0, to: 0.35 },
    { label: 'SKIP zone', range: '35–65%', color: '#64748b', from: 0.35, to: 0.65 },
    { label: 'BUY zone', range: '65–85%', color: '#fbbf24', from: 0.65, to: 0.85 },
    { label: 'STRONG BUY', range: '85–100%', color: '#4ade80', from: 0.85, to: 1.0 },
]

const ZONE_FILLS = ['#3b0a0a', '#1e293b', '#422006', '#052e16']

export default function ConfidenceMeter({ confidence, ticker }: Props) {
    const needleRef = useRef<SVGRectElement>(null)
    const numRef = useRef<HTMLSpanElement>(null)
    const tooltipRef = useRef<SVGGElement>(null)
    const tooltipTextRef = useRef<SVGTextElement>(null)
    const tooltipRangeRef = useRef<SVGTextElement>(null)

    // Track which zone the mouse is hovering over
    const [hoveredZone, setHoveredZone] = useState<typeof ZONES[0] | null>(null)

    const pct = confidence
    const passed = pct >= 0.65
    const color = pct >= 0.85 ? '#4ade80' : pct >= 0.65 ? '#fbbf24' : '#f87171'
    const label = pct >= 0.85 ? 'HIGH' : pct >= 0.65 ? 'MODERATE' : 'LOW'

    // SVG bar dimensions
    const BAR_W = 260
    const BAR_X = 20
    const BAR_Y = 40
    const BAR_H = 16

    // Get zone based on current confidence
    const getZone = (p: number) => ZONES.find(z => p >= z.from && p <= z.to) ?? ZONES[3]
    const zone = getZone(pct)

    useEffect(() => {
        if (!needleRef.current || !numRef.current) return

        const obj = { val: 0, needleX: BAR_X }

        gsap.to(obj, {
            val: pct * 100,
            needleX: BAR_X + pct * BAR_W,
            duration: 1.4,
            ease: 'power2.out',
            onUpdate: () => {
                const currentPct = obj.val / 100
                const currentZone = getZone(currentPct)
                const needleX = BAR_X + currentPct * BAR_W

                // Move needle
                if (needleRef.current) {
                    needleRef.current.setAttribute('x', String(needleX - 2))
                }

                // Update number
                if (numRef.current) {
                    numRef.current.textContent = obj.val.toFixed(0) + '%'
                }

                // Move floating tooltip with needle
                if (tooltipRef.current) {
                    tooltipRef.current.setAttribute(
                        'transform',
                        `translate(${needleX - 41}, ${BAR_Y - 32})`
                    )
                }

                // Update tooltip text
                if (tooltipTextRef.current) {
                    tooltipTextRef.current.textContent = currentZone.label
                    tooltipTextRef.current.setAttribute('fill', currentZone.color)
                }
                if (tooltipRangeRef.current) {
                    tooltipRangeRef.current.textContent = currentZone.range
                    tooltipRangeRef.current.setAttribute('fill', currentZone.color)
                }
            }
        })
    }, [confidence])

    return (
        <div className="bg-[#1a1e24] border border-slate-800 rounded-lg p-3">
            <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-3">
                Confidence meter — {ticker}
            </div>

            {/* Hover zone info banner — shows when mouse is over a zone */}
            <div className={`mb-2 px-3 py-1 rounded text-[10px] font-mono transition-all duration-200 ${
                hoveredZone
                    ? 'opacity-100'
                    : 'opacity-0'
            }`} style={{ background: '#0f1117', border: `1px solid ${hoveredZone?.color ?? '#334155'}` }}>
        <span style={{ color: hoveredZone?.color }}>
          {hoveredZone?.range} · {hoveredZone?.label}
        </span>
            </div>

            <svg viewBox="0 0 300 85" width="100%">

                {/* Render each zone as a separate hoverable rect */}
                {ZONES.map((z, i) => {
                    const zX = BAR_X + z.from * BAR_W
                    const zW = (z.to - z.from) * BAR_W
                    const isFirst = i === 0
                    const isLast = i === ZONES.length - 1
                    return (
                        <g key={z.label}>
                            {/* Zone colored background */}
                            <rect
                                x={zX} y={BAR_Y}
                                width={zW} height={BAR_H}
                                rx={isFirst || isLast ? 6 : 0}
                                fill={ZONE_FILLS[i]}
                                opacity="0.9"
                            />
                            {/* Invisible hover target — slightly taller for easier hovering */}
                            <rect
                                x={zX} y={BAR_Y - 4}
                                width={zW} height={BAR_H + 8}
                                fill="transparent"
                                style={{ cursor: 'crosshair' }}
                                onMouseEnter={() => setHoveredZone(z)}
                                onMouseLeave={() => setHoveredZone(null)}
                            />
                        </g>
                    )
                })}

                {/* SELL threshold dashed line at 35% */}
                <line
                    x1={BAR_X + BAR_W * 0.35} y1={BAR_Y - 8}
                    x2={BAR_X + BAR_W * 0.35} y2={BAR_Y + BAR_H + 4}
                    stroke="#f87171" strokeWidth="1.5" strokeDasharray="3 2"
                />

                {/* SELL downward triangle at 35% */}
                <polygon
                    points={`
            ${BAR_X + BAR_W * 0.35 - 5},${BAR_Y - 18}
            ${BAR_X + BAR_W * 0.35 + 5},${BAR_Y - 18}
            ${BAR_X + BAR_W * 0.35},${BAR_Y - 8}
          `}
                    fill="#f87171"
                />

                {/* SELL label */}
                <text
                    x={BAR_X + BAR_W * 0.35}
                    y={BAR_Y - 20}
                    textAnchor="middle"
                    fill="#f87171"
                    fontSize="7"
                    fontFamily="monospace"
                >
                    SELL
                </text>

                {/* BUY threshold dashed line at 65% */}
                <line
                    x1={BAR_X + BAR_W * 0.65} y1={BAR_Y - 8}
                    x2={BAR_X + BAR_W * 0.65} y2={BAR_Y + BAR_H + 4}
                    stroke="#4ade80" strokeWidth="1.5" strokeDasharray="3 2"
                />

                {/* BUY downward triangle at 65% */}
                <polygon
                    points={`
            ${BAR_X + BAR_W * 0.65 - 5},${BAR_Y - 18}
            ${BAR_X + BAR_W * 0.65 + 5},${BAR_Y - 18}
            ${BAR_X + BAR_W * 0.65},${BAR_Y - 8}
          `}
                    fill="#4ade80"
                />

                {/* BUY label */}
                <text
                    x={BAR_X + BAR_W * 0.65}
                    y={BAR_Y - 20}
                    textAnchor="middle"
                    fill="#4ade80"
                    fontSize="7"
                    fontFamily="monospace"
                >
                    BUY
                </text>

                {/* Animated needle — slides to confidence position, no fill bar */}
                <rect
                    ref={needleRef}
                    x={BAR_X - 2} y={BAR_Y - 6}
                    width={4} height={BAR_H + 12}
                    rx="2" fill="#f1f5f9"
                />

                {/* Floating tooltip that follows the needle */}
                <g
                    ref={tooltipRef}
                    transform={`translate(${BAR_X + pct * BAR_W - 41}, ${BAR_Y - 32})`}
                >
                    {/* Tooltip background */}
                    <rect
                        x={0} y={0}
                        width={82} height={20}
                        rx="3"
                        fill="#0f1117"
                        stroke="#334155"
                        strokeWidth="0.5"
                    />

                    {/* Zone label line */}
                    <text
                        ref={tooltipTextRef}
                        x={41} y={9}
                        textAnchor="middle"
                        fontSize="6.5"
                        fontFamily="monospace"
                        fontWeight="600"
                        fill={zone.color}
                    >
                        {zone.label}
                    </text>

                    {/* Zone range line */}
                    <text
                        ref={tooltipRangeRef}
                        x={41} y={17}
                        textAnchor="middle"
                        fontSize="6"
                        fontFamily="monospace"
                        fill={zone.color}
                    >
                        {zone.range}
                    </text>

                    {/* Triangle pointer */}
                    <polygon
                        points="38,20 44,20 41,25"
                        fill="#0f1117"
                        stroke="#334155"
                        strokeWidth="0.5"
                    />
                </g>

                {/* Scale labels */}
                <text x={BAR_X} y={BAR_Y + BAR_H + 14} fill="#475569" fontSize="7" fontFamily="monospace">0%</text>
                <text x={BAR_X + BAR_W * 0.5 - 8} y={BAR_Y + BAR_H + 14} fill="#475569" fontSize="7" fontFamily="monospace">50%</text>
                <text x={BAR_X + BAR_W - 14} y={BAR_Y + BAR_H + 14} fill="#475569" fontSize="7" fontFamily="monospace">100%</text>

                {/* MIN label */}
                <text x={BAR_X} y={BAR_Y - 22} fill="#475569" fontSize="7" fontFamily="monospace">MIN</text>

            </svg>

            {/* Confidence number and badge below */}
            <div className="flex items-center justify-between mt-1">
                <div className="flex items-center gap-2">
          <span ref={numRef} className="text-2xl font-bold font-mono" style={{ color }}>
            0%
          </span>
                    <span className="text-[10px] font-mono font-semibold" style={{ color }}>
            {label} CONFIDENCE
          </span>
                </div>
                <div className={`px-3 py-1 rounded text-[10px] font-semibold font-mono ${
                    passed
                        ? 'bg-green-900 text-green-400 border border-green-800'
                        : 'bg-red-900 text-red-400 border border-red-800'
                }`}>
                    {passed ? '✓ BUY SIGNAL' : '✗ BELOW THRESHOLD'}
                </div>
            </div>
        </div>
    )
}