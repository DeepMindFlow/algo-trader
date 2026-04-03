import MetricCard from '../components/MetricCard'
import WalkForwardChart from '../components/WalkForwardChart'
import ModelComparisonTable from '../components/ModelComparisonTable'
import { walkForwardData, modelResults } from '../data/mockData'

export default function WalkForward() {
    return (
        <div className="bg-[#0f1117] min-h-screen p-4">
            <div className="flex items-center justify-between mb-4">
                <span className="text-slate-100 font-semibold text-sm">Walk-Forward Validation</span>
                <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">Windows: <span className="text-slate-300">7</span></span>
                    <span className="text-xs text-slate-500">Method: <span className="text-indigo-400">Rolling retrain</span></span>
                </div>
            </div>

            <div className="grid grid-cols-4 gap-2 mb-4">
                <MetricCard label="Avg Sharpe (LSTM+Att)" value="1.64" sub="across 7 windows" valueColor="text-blue-400" />
                <MetricCard label="Worst Window" value="0.34" sub="2020 crash — expected" valueColor="text-red-400" />
                <MetricCard label="Best Window" value="1.82" sub="2016–17" valueColor="text-green-400" />
                <MetricCard label="Consistent > 1.0" value="6 / 7" sub="windows above target" valueColor="text-green-400" />
            </div>

            <div className="mb-4">
                <WalkForwardChart data={walkForwardData} />
            </div>

            <div className="mb-4">
                <ModelComparisonTable data={modelResults} />
            </div>

            <div className="bg-[#0a0c10] border-t border-slate-800 py-2 px-3 flex gap-6 text-[10px] text-slate-500">
                <span>S&P 500 universe</span>
                <span>30-day window</span>
                <span>Walk-forward 2016–2024</span>
                <span>No lookahead bias</span>
            </div>
        </div>
    )
}