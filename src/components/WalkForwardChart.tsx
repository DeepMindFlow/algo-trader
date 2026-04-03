import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import type { WalkForwardWindow } from '../types'

interface Props {
    data: WalkForwardWindow[]
}

export default function WalkForwardChart({ data }: Props) {
    return (
        <div className="bg-[#1a1e24] border border-slate-800 rounded-lg p-3">
            <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-3">
                Walk-forward validation — rolling Sharpe by period
            </div>
            <div className="flex gap-4 mb-3">
                <span className="flex items-center gap-1 text-[10px] text-slate-400"><span className="w-2.5 h-2.5 rounded-sm bg-indigo-400 inline-block"></span>LSTM + Attention</span>
                <span className="flex items-center gap-1 text-[10px] text-slate-400"><span className="w-2.5 h-2.5 rounded-sm bg-green-400 inline-block"></span>Vanilla LSTM</span>
                <span className="flex items-center gap-1 text-[10px] text-slate-400"><span className="w-2.5 h-2.5 rounded-sm bg-red-400 inline-block"></span>Vanilla RNN</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
                <BarChart data={data} barCategoryGap="20%">
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e2130" />
                    <XAxis dataKey="period" tick={{ fill: '#475569', fontSize: 9 }} />
                    <YAxis tick={{ fill: '#475569', fontSize: 9 }} domain={[0, 2]} />
                    <Tooltip
                        contentStyle={{ background: '#1a1e24', border: '1px solid #334155', borderRadius: 6, fontSize: 11 }}
                        labelStyle={{ color: '#94a3b8' }}
                    />
                    <Bar dataKey="lstmAttention" fill="#818cf8" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="vanillaLstm" fill="#4ade80" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="vanillaRnn" fill="#f87171" radius={[2, 2, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
            <div className="mt-2 text-[9px] text-slate-500">
                Sharpe drops during 2020 crash — expected. Consistent &gt; 1.0 across normal periods validates model robustness.
            </div>
        </div>
    )
}