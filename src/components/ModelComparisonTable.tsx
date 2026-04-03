import type { ModelResult } from '../types'

interface Props {
    data: ModelResult[]
}

export default function ModelComparisonTable({ data }: Props) {
    return (
        <div className="bg-[#1a1e24] border border-slate-800 rounded-lg p-3">
            <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-3">
                Model Comparison
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-[11px]">
                    <thead>
                    <tr className="border-b border-slate-700">
                        <th className="text-left text-slate-500 font-normal py-2 pr-3">Model</th>
                        <th className="text-center text-slate-500 font-normal py-2 px-2">Accuracy</th>
                        <th className="text-center text-slate-500 font-normal py-2 px-2">F1</th>
                        <th className="text-center text-slate-500 font-normal py-2 px-2">AUC</th>
                        <th className="text-center text-slate-500 font-normal py-2 px-2">Return</th>
                        <th className="text-center text-slate-500 font-normal py-2 px-2">Sharpe</th>
                        <th className="text-center text-slate-500 font-normal py-2 px-2">Max DD</th>
                    </tr>
                    </thead>
                    <tbody>
                    {data.map((row, i) => (
                        <tr key={row.model} className={`border-b border-slate-900 ${i === 0 ? 'bg-slate-800/30' : ''}`}>
                            <td className="py-2 pr-3 text-slate-100 font-medium">
                                {i === 0 && <span className="text-indigo-400 mr-1">★</span>}
                                {row.model}
                            </td>
                            <td className={`text-center py-2 px-2 ${i === 0 ? 'text-green-400' : 'text-slate-300'}`}>
                                {row.accuracy > 0 ? `${row.accuracy}%` : '—'}
                            </td>
                            <td className={`text-center py-2 px-2 ${i === 0 ? 'text-green-400' : 'text-slate-300'}`}>
                                {row.f1 > 0 ? row.f1.toFixed(2) : '—'}
                            </td>
                            <td className={`text-center py-2 px-2 ${i === 0 ? 'text-green-400' : 'text-slate-300'}`}>
                                {row.auc > 0 ? row.auc.toFixed(2) : '—'}
                            </td>
                            <td className="text-center py-2 px-2 text-green-400">+{row.totalReturn}%</td>
                            <td className={`text-center py-2 px-2 ${row.sharpe >= 1 ? 'text-green-400' : 'text-slate-300'}`}>
                                {row.sharpe.toFixed(2)}
                            </td>
                            <td className="text-center py-2 px-2 text-red-400">{row.maxDrawdown}%</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}