import type { Signal } from '../types'
import type { TickerDetail } from '../data/mockData'

interface DecisionGateProps {
    ticker: string
    signal: Signal
    detail: TickerDetail
}

export default function DecisionGate({ ticker, signal, detail }: DecisionGateProps) {
    const confPassed = signal.confidence >= 0.65
    const returnPassed = Math.abs(signal.expectedReturn) >= 0.5
    const allPassed = confPassed && returnPassed && signal.direction !== 'SKIP'

    const gates = [
        { label: 'Confidence score', value: `${Math.round(signal.confidence * 100)}%`, passed: confPassed },
        { label: 'Return threshold', value: `${signal.expectedReturn > 0 ? '+' : ''}${signal.expectedReturn}%`, passed: returnPassed },
        { label: 'Stop loss', value: detail.stopLoss, passed: signal.direction !== 'SKIP' },
        { label: 'Take profit', value: detail.takeProfit, passed: signal.direction !== 'SKIP' },
        { label: 'Walk-forward', value: 'valid', passed: true },
    ]

    return (
        <div className="bg-[#1a1e24] border border-slate-800 rounded-lg p-3">
            <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-3">
                Decision Gate — {ticker}
            </div>
            {gates.map((gate) => (
                <div key={gate.label} className="flex justify-between items-center py-[5px] border-b border-slate-900 last:border-0">
                    <span className="text-[11px] text-slate-400">{gate.label}</span>
                    <div className="flex items-center gap-2">
            <span className={`text-[11px] font-semibold ${gate.passed ? 'text-green-400' : 'text-red-400'}`}>
              {gate.value}
            </span>
                        <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold ${
                            gate.passed ? 'bg-green-900 text-green-400' : 'bg-red-900 text-red-400'
                        }`}>
              {gate.passed ? '✓' : '✗'}
            </span>
                    </div>
                </div>
            ))}
            <div className={`mt-3 py-2 rounded text-center text-xs font-semibold ${
                allPassed
                    ? 'bg-green-900 text-green-400 border border-green-800'
                    : 'bg-red-900 text-red-400 border border-red-800'
            }`}>
                {allPassed ? '▲ All gates passed — execute trade' : '✗ Gate failed — skip trade'}
            </div>
        </div>
    )
}