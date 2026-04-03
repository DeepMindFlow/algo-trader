import { ComposedChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import type { TickerDetail } from '../data/mockData'

const tickerData: Record<string, { date: string; open: number; close: number; high: number; low: number }[]> = {
    NVDA: [
        { date: 'Mon', open: 438, close: 441, high: 443, low: 436 },
        { date: 'Tue', open: 441, close: 438, high: 442, low: 436 },
        { date: 'Wed', open: 438, close: 445, high: 447, low: 437 },
        { date: 'Thu', open: 445, close: 442, high: 446, low: 440 },
        { date: 'Fri', open: 442, close: 450, high: 452, low: 440 },
        { date: 'Mon', open: 450, close: 448, high: 452, low: 446 },
        { date: 'Tue', open: 448, close: 455, high: 457, low: 446 },
        { date: 'Wed', open: 455, close: 452, high: 455, low: 451 },
        { date: 'Thu', open: 452, close: 458, high: 461, low: 450 },
        { date: 'Fri', open: 458, close: 461, high: 463, low: 456 },
        { date: 'Mon', open: 461, close: 467, high: 469, low: 459 },
        { date: 'Tue', open: 467, close: 465, high: 468, low: 464 },
    ],
    AAPL: [
        { date: 'Mon', open: 188, close: 190, high: 191, low: 187 },
        { date: 'Tue', open: 190, close: 189, high: 191, low: 188 },
        { date: 'Wed', open: 189, close: 191, high: 192, low: 188 },
        { date: 'Thu', open: 191, close: 190, high: 192, low: 189 },
        { date: 'Fri', open: 190, close: 192, high: 193, low: 189 },
        { date: 'Mon', open: 192, close: 191, high: 193, low: 190 },
        { date: 'Tue', open: 191, close: 193, high: 194, low: 190 },
        { date: 'Wed', open: 193, close: 192, high: 194, low: 191 },
        { date: 'Thu', open: 192, close: 193, high: 194, low: 191 },
        { date: 'Fri', open: 193, close: 192, high: 194, low: 191 },
        { date: 'Mon', open: 192, close: 193, high: 194, low: 191 },
        { date: 'Tue', open: 193, close: 192, high: 194, low: 191 },
    ],
    MSFT: [
        { date: 'Mon', open: 370, close: 373, high: 375, low: 369 },
        { date: 'Tue', open: 373, close: 371, high: 374, low: 370 },
        { date: 'Wed', open: 371, close: 375, high: 376, low: 370 },
        { date: 'Thu', open: 375, close: 373, high: 376, low: 372 },
        { date: 'Fri', open: 373, close: 377, high: 378, low: 372 },
        { date: 'Mon', open: 377, close: 375, high: 378, low: 374 },
        { date: 'Tue', open: 375, close: 378, high: 380, low: 374 },
        { date: 'Wed', open: 378, close: 376, high: 379, low: 375 },
        { date: 'Thu', open: 376, close: 379, high: 381, low: 375 },
        { date: 'Fri', open: 379, close: 378, high: 380, low: 377 },
        { date: 'Mon', open: 378, close: 380, high: 381, low: 377 },
        { date: 'Tue', open: 380, close: 379, high: 381, low: 378 },
    ],
    JPM: [
        { date: 'Mon', open: 160, close: 158, high: 161, low: 157 },
        { date: 'Tue', open: 158, close: 159, high: 160, low: 157 },
        { date: 'Wed', open: 159, close: 157, high: 160, low: 156 },
        { date: 'Thu', open: 157, close: 158, high: 159, low: 156 },
        { date: 'Fri', open: 158, close: 156, high: 159, low: 155 },
        { date: 'Mon', open: 156, close: 157, high: 158, low: 155 },
        { date: 'Tue', open: 157, close: 155, high: 158, low: 154 },
        { date: 'Wed', open: 155, close: 156, high: 157, low: 154 },
        { date: 'Thu', open: 156, close: 154, high: 157, low: 153 },
        { date: 'Fri', open: 154, close: 155, high: 156, low: 153 },
        { date: 'Mon', open: 155, close: 154, high: 156, low: 153 },
        { date: 'Tue', open: 154, close: 156, high: 157, low: 153 },
    ],
    TSLA: [
        { date: 'Mon', open: 168, close: 170, high: 171, low: 167 },
        { date: 'Tue', open: 170, close: 169, high: 171, low: 168 },
        { date: 'Wed', open: 169, close: 171, high: 172, low: 168 },
        { date: 'Thu', open: 171, close: 170, high: 172, low: 169 },
        { date: 'Fri', open: 170, close: 171, high: 173, low: 169 },
        { date: 'Mon', open: 171, close: 170, high: 172, low: 169 },
        { date: 'Tue', open: 170, close: 172, high: 173, low: 169 },
        { date: 'Wed', open: 172, close: 171, high: 173, low: 170 },
        { date: 'Thu', open: 171, close: 172, high: 173, low: 170 },
        { date: 'Fri', open: 172, close: 171, high: 173, low: 170 },
        { date: 'Mon', open: 171, close: 172, high: 174, low: 170 },
        { date: 'Tue', open: 172, close: 171, high: 173, low: 170 },
    ],
    META: [
        { date: 'Mon', open: 222, close: 220, high: 223, low: 219 },
        { date: 'Tue', open: 220, close: 221, high: 222, low: 219 },
        { date: 'Wed', open: 221, close: 219, high: 222, low: 218 },
        { date: 'Thu', open: 219, close: 220, high: 221, low: 218 },
        { date: 'Fri', open: 220, close: 218, high: 221, low: 217 },
        { date: 'Mon', open: 218, close: 219, high: 220, low: 217 },
        { date: 'Tue', open: 219, close: 217, high: 220, low: 216 },
        { date: 'Wed', open: 217, close: 218, high: 219, low: 216 },
        { date: 'Thu', open: 218, close: 216, high: 219, low: 215 },
        { date: 'Fri', open: 216, close: 217, high: 218, low: 215 },
        { date: 'Mon', open: 217, close: 216, high: 218, low: 215 },
        { date: 'Tue', open: 216, close: 219, high: 220, low: 215 },
    ],
    GS: [
        { date: 'Mon', open: 394, close: 392, high: 395, low: 391 },
        { date: 'Tue', open: 392, close: 393, high: 394, low: 391 },
        { date: 'Wed', open: 393, close: 391, high: 394, low: 390 },
        { date: 'Thu', open: 391, close: 392, high: 393, low: 390 },
        { date: 'Fri', open: 392, close: 390, high: 393, low: 389 },
        { date: 'Mon', open: 390, close: 391, high: 392, low: 389 },
        { date: 'Tue', open: 391, close: 389, high: 392, low: 388 },
        { date: 'Wed', open: 389, close: 390, high: 391, low: 388 },
        { date: 'Thu', open: 390, close: 388, high: 391, low: 387 },
        { date: 'Fri', open: 388, close: 389, high: 390, low: 387 },
        { date: 'Mon', open: 389, close: 388, high: 390, low: 387 },
        { date: 'Tue', open: 388, close: 390, high: 391, low: 387 },
    ],
    AMZN: [
        { date: 'Mon', open: 124, close: 126, high: 127, low: 123 },
        { date: 'Tue', open: 126, close: 125, high: 127, low: 124 },
        { date: 'Wed', open: 125, close: 127, high: 128, low: 124 },
        { date: 'Thu', open: 127, close: 126, high: 128, low: 125 },
        { date: 'Fri', open: 126, close: 128, high: 129, low: 125 },
        { date: 'Mon', open: 128, close: 127, high: 129, low: 126 },
        { date: 'Tue', open: 127, close: 129, high: 130, low: 126 },
        { date: 'Wed', open: 129, close: 128, high: 130, low: 127 },
        { date: 'Thu', open: 128, close: 129, high: 130, low: 127 },
        { date: 'Fri', open: 129, close: 128, high: 130, low: 127 },
        { date: 'Mon', open: 128, close: 129, high: 131, low: 127 },
        { date: 'Tue', open: 129, close: 127, high: 130, low: 126 },
    ],
}

interface Props {
    ticker: string
    detail: TickerDetail
}

interface CustomCandleProps {
    x?: number
    y?: number
    width?: number
    height?: number
    payload?: {
        open: number
        close: number
        high: number
        low: number
        color: string
    }
}

function CustomCandle(props: CustomCandleProps) {
    const { x = 0, width = 0, payload } = props
    if (!payload) return null
    const { open, close, high, low, color } = payload
    const allVals = [open, close, high, low]
    const minVal = Math.min(...allVals)
    const maxVal = Math.max(...allVals)
    const range = maxVal - minVal || 1
    const chartHeight = 160
    const toY = (v: number) => chartHeight - ((v - minVal) / range) * chartHeight
    const bodyTop = toY(Math.max(open, close))
    const bodyBottom = toY(Math.min(open, close))
    const bodyHeight = Math.max(bodyBottom - bodyTop, 2)
    const centerX = x + width / 2
    return (
        <g>
            <line x1={centerX} y1={toY(high)} x2={centerX} y2={bodyTop} stroke={color} strokeWidth={1} />
            <rect x={x + 2} y={bodyTop} width={width - 4} height={bodyHeight} fill={color} />
            <line x1={centerX} y1={bodyBottom} x2={centerX} y2={toY(low)} stroke={color} strokeWidth={1} />
        </g>
    )
}

export default function CandlestickChart({ ticker, detail }: Props) {
    const raw = tickerData[ticker] ?? tickerData['NVDA']
    const data = raw.map(d => ({
        ...d,
        bodyLow: Math.min(d.open, d.close),
        bodyHigh: Math.max(d.open, d.close),
        color: d.close >= d.open ? '#4ade80' : '#f87171',
    }))

    const slValue = parseFloat(detail.stopLoss.replace('$', ''))
    const tpValue = parseFloat(detail.takeProfit.replace('$', ''))
    const direction = data[data.length - 1].close >= data[data.length - 1].open ? 'BUY' : 'SELL'

    return (
        <div className="bg-[#1a1e24] border border-slate-800 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
                <div className="text-[9px] text-slate-500 uppercase tracking-wider">
                    {ticker} — 30 day price window
                </div>
                <div className="flex gap-2">
          <span className="text-[10px] px-2 py-[2px] rounded bg-amber-900 text-amber-400 border border-amber-800">
            SL {detail.stopLoss}
          </span>
                    <span className="text-[10px] px-2 py-[2px] rounded bg-green-900 text-green-400 border border-green-800">
            TP {detail.takeProfit}
          </span>
                    <span className="text-[10px] px-2 py-[2px] rounded bg-indigo-900 text-indigo-400 border border-indigo-800">
            {direction === 'BUY' ? '▲' : '▼'} {direction}
          </span>
                </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
                <ComposedChart data={data} barCategoryGap="10%">
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e2130" />
                    <XAxis dataKey="date" tick={{ fill: '#475569', fontSize: 9 }} />
                    <YAxis domain={['auto', 'auto']} tick={{ fill: '#475569', fontSize: 9 }} tickFormatter={(v: number) => `$${v}`} />
                    <Tooltip
                        contentStyle={{ background: '#1a1e24', border: '1px solid #334155', borderRadius: 6, fontSize: 11 }}
                        labelStyle={{ color: '#94a3b8' }}
                        itemStyle={{ color: '#fbbf24' }}
                    />
                    <ReferenceLine y={slValue} stroke="#fbbf24" strokeDasharray="4 4" label={{ value: 'SL', fill: '#fbbf24', fontSize: 9 }} />
                    <ReferenceLine y={tpValue} stroke="#4ade80" strokeDasharray="4 4" label={{ value: 'TP', fill: '#4ade80', fontSize: 9 }} />
                    <Bar dataKey="bodyHigh" shape={<CustomCandle />} isAnimationActive={false} />
                </ComposedChart>
            </ResponsiveContainer>
        </div>
    )
}