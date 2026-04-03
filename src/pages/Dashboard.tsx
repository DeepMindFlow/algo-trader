import { useState } from 'react'
import MetricCard from '../components/MetricCard'
import SignalFeed from '../components/SignalFeed'
import DecisionGate from '../components/DecisionGate'
import CandlestickChart from '../components/CandlestickChart'
import { signals, tickerDetails } from '../data/mockData'
import ConfidenceMeter from '../components/ConfidenceMeter'
export default function Dashboard() {
    const [selectedTicker, setSelectedTicker] = useState('NVDA')

    const detail = tickerDetails[selectedTicker]
    const signal = signals.find(s => s.ticker === selectedTicker) ?? signals[0]
    const isUp = signal.direction === 'BUY'

    return (
        <div className="bg-[#0f1117] min-h-screen p-4">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <span className="text-slate-100 font-semibold text-sm">{selectedTicker}</span>
                    <span className={`font-semibold ${isUp ? 'text-green-400' : 'text-red-400'}`}>
            {detail.price}
          </span>
                    <span className={`text-xs ${isUp ? 'text-green-400' : 'text-red-400'}`}>
            {detail.change} {isUp ? '▲' : '▼'}
          </span>
                </div>
                <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">
            Model: <span className="text-indigo-400">LSTM + Attention</span>
          </span>
                    <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-green-900 text-green-400 border border-green-800">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
            Live
          </span>
                </div>
            </div>

            <div className="grid grid-cols-5 gap-2 mb-4">
                <MetricCard label="Total Return" value="+24.3%" sub="vs B&H +11.2%" valueColor="text-green-400" />
                <MetricCard label="Sharpe Ratio" value="1.74" sub="target > 1.0" valueColor="text-blue-400" />
                <MetricCard label="Win Rate" value="63.4%" sub="487 / 768 trades" />
                <MetricCard label="Max Drawdown" value="-8.1%" sub="Mar 2022" valueColor="text-red-400" />
                <MetricCard label="Profit Factor" value="2.31" sub="wins / losses" valueColor="text-green-400" />
            </div>

            <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                    <SignalFeed
                        signals={signals}
                        selectedTicker={selectedTicker}
                        onSelectTicker={setSelectedTicker}
                    />
                </div>
                <div className="col-span-1">
                    <div className="mb-3">
                        <CandlestickChart ticker={selectedTicker} detail={detail} />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        <MetricCard label="Open" value={`$${detail.open}`} />
                        <MetricCard label="High" value={`$${detail.high}`} />
                        <MetricCard label="Volume" value={detail.volume} />
                    </div>
                    <ConfidenceMeter confidence={signal.confidence} ticker={selectedTicker} />
                </div>
                <div className="col-span-1">
                    <DecisionGate
                        ticker={selectedTicker}
                        signal={signal}
                        detail={detail}
                    />
                </div>
            </div>

            <div className="mt-3 bg-[#0a0c10] border-t border-slate-800 py-2 px-3 flex gap-6 text-[10px] text-slate-500">
                <span>Portfolio <span className="text-slate-300">$124,312</span></span>
                <span>P&L today <span className="text-green-400">+$1,847</span></span>
                <span>Open positions <span className="text-slate-300">7</span></span>
                <span>Signals fired <span className="text-slate-300">23</span></span>
            </div>
        </div>
    )
}