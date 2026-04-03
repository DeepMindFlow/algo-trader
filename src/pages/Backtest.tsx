import MetricCard from '../components/MetricCard'
import EquityCurve from '../components/EquityCurve'
import ModelComparisonTable from '../components/ModelComparisonTable'
import { modelResults, equityData } from '../data/mockData'

export default function Backtest() {
    return (
        <div className="bg-[#0f1117] min-h-screen p-4">
            <div className="flex items-center justify-between mb-4">
                <span className="text-slate-100 font-semibold text-sm">Backtest Results</span>
                <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">Period: <span className="text-slate-300">2016–2024</span></span>
                    <span className="text-xs text-slate-500">Universe: <span className="text-indigo-400">S&P 500</span></span>
                </div>
            </div>

            <div className="grid grid-cols-5 gap-2 mb-4">
                <MetricCard label="Best Model Return" value="+24.3%" sub="LSTM + Attention" valueColor="text-green-400" />
                <MetricCard label="Best Sharpe" value="1.74" sub="LSTM + Attention" valueColor="text-blue-400" />
                <MetricCard label="Best Accuracy" value="63.4%" sub="LSTM + Attention" />
                <MetricCard label="Total Trades" value="768" sub="across test period" />
                <MetricCard label="Buy & Hold" value="+11.2%" sub="models beat baseline" valueColor="text-slate-400" />
            </div>

            <div className="mb-4">
                <EquityCurve data={equityData} />
            </div>

            <div className="mb-4">
                <ModelComparisonTable data={modelResults} />
            </div>

            <div className="bg-[#0a0c10] border-t border-slate-800 py-2 px-3 flex gap-6 text-[10px] text-slate-500">
                <span>Train/Val/Test <span className="text-slate-300">70% / 15% / 15%</span></span>
                <span>Window Size <span className="text-slate-300">30 days</span></span>
                <span>Starting Capital <span className="text-slate-300">$100,000</span></span>
                <span>Time-based split <span className="text-slate-300">No lookahead bias</span></span>
            </div>
        </div>
    )
}