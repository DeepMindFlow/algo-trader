import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import type { EquityPoint } from '../types'

interface Props {
    data: EquityPoint[]
}

export default function EquityCurve({ data }: Props) {
    return (
        <div className="bg-[#1a1e24] border border-slate-800 rounded-lg p-3">
            <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-3">
                Equity curve — portfolio value over time
            </div>
            <div className="flex gap-4 mb-3">
                <span className="flex items-center gap-1 text-[10px] text-slate-400"><span className="w-2.5 h-2.5 rounded-sm bg-indigo-400 inline-block"></span>LSTM + Attention</span>
                <span className="flex items-center gap-1 text-[10px] text-slate-400"><span className="w-2.5 h-2.5 rounded-sm bg-green-400 inline-block"></span>Vanilla LSTM</span>
                <span className="flex items-center gap-1 text-[10px] text-slate-400"><span className="w-2.5 h-2.5 rounded-sm bg-red-400 inline-block"></span>Vanilla RNN</span>
                <span className="flex items-center gap-1 text-[10px] text-slate-400"><span className="w-2.5 h-2.5 rounded-sm bg-slate-500 inline-block"></span>Buy & Hold</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e2130" />
                    <XAxis dataKey="year" tick={{ fill: '#475569', fontSize: 9 }} />
                    <YAxis tick={{ fill: '#475569', fontSize: 9 }} tickFormatter={v => `$${Math.round(v / 1000)}k`} />
                    <Tooltip
                        contentStyle={{ background: '#1a1e24', border: '1px solid #334155', borderRadius: 6, fontSize: 11 }}
                        labelStyle={{ color: '#94a3b8' }}
                    />
                    <Line type="monotone" dataKey="lstmAttention" stroke="#818cf8" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="vanillaLstm" stroke="#4ade80" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="vanillaRnn" stroke="#f87171" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="buyAndHold" stroke="#475569" strokeWidth={1} dot={false} strokeDasharray="4 4" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}