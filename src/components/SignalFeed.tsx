import type { Signal } from '../types'

interface SignalFeedProps {
    signals: Signal[]
    selectedTicker: string
    onSelectTicker: (ticker: string) => void
}

function ConfidenceBar({ value, direction }: { value: number; direction: string }) {
    const color =
        direction === 'BUY' ? 'bg-green-500' :
            direction === 'SELL' ? 'bg-red-500' : 'bg-slate-500'
    return (
        <div className="flex-1 h-[3px] bg-slate-700 rounded-full overflow-hidden">
            <div className={`h-full ${color} rounded-full`} style={{ width: `${value * 100}%` }} />
        </div>
    )
}

function DirectionBadge({ direction }: { direction: string }) {
    const styles =
        direction === 'BUY' ? 'bg-green-900 text-green-400' :
            direction === 'SELL' ? 'bg-red-900 text-red-400' : 'bg-slate-800 text-slate-400'
    return (
        <span className={`text-[9px] font-bold px-2 py-[2px] rounded ${styles}`}>
      {direction === 'BUY' ? '▲' : direction === 'SELL' ? '▼' : '—'} {direction}
    </span>
    )
}

export default function SignalFeed({ signals, selectedTicker, onSelectTicker }: SignalFeedProps) {
    return (
        <div className="bg-[#1a1e24] border border-slate-800 rounded-lg p-3">
            <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-3">
                Signal Feed — S&P 500
            </div>
            {signals.map((s) => (
                <div
                    key={s.ticker}
                    onClick={() => onSelectTicker(s.ticker)}
                    className={`flex items-center gap-2 py-[6px] border-b border-slate-900 last:border-0 cursor-pointer rounded px-1 transition-colors ${
                        selectedTicker === s.ticker
                            ? 'bg-slate-700/40 border-l-2 border-l-indigo-400'
                            : 'hover:bg-slate-800/40'
                    }`}
                >
                    <span className="text-xs font-bold text-slate-100 w-10">{s.ticker}</span>
                    <DirectionBadge direction={s.direction} />
                    <ConfidenceBar value={s.confidence} direction={s.direction} />
                    <span className={`text-[10px] font-semibold w-8 text-right ${
                        s.direction === 'BUY' ? 'text-green-400' :
                            s.direction === 'SELL' ? 'text-red-400' : 'text-slate-400'
                    }`}>
            {Math.round(s.confidence * 100)}%
          </span>
                </div>
            ))}
        </div>
    )
}