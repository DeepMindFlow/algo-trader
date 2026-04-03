import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

interface MetricCardProps {
    label: string
    value: string
    sub?: string
    valueColor?: string
}

export default function MetricCard({ label, value, sub, valueColor = 'text-slate-100' }: MetricCardProps) {
    const numRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const el = numRef.current
        if (!el) return
        const numeric = parseFloat(value.replace(/[^0-9.-]/g, ''))
        if (isNaN(numeric)) return
        const prefix = value.match(/^[^0-9-]*/)?.[0] ?? ''
        const suffix = value.match(/[^0-9.]+$/)?.[0] ?? ''
        const decimals = (value.split('.')[1]?.replace(/[^0-9]/g, '') ?? '').length
        const obj = { val: 0 }
        gsap.to(obj, {
            val: numeric,
            duration: 1.5,
            ease: 'power2.out',
            onUpdate: () => {
                el.textContent = prefix + obj.val.toFixed(decimals) + suffix
            }
        })
    }, [value])

    return (
        <div className="bg-[#111417] border border-slate-800 rounded-lg p-3">
            <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-1">{label}</div>
            <div ref={numRef} className={`text-lg font-semibold ${valueColor}`}>{value}</div>
            {sub && <div className={`text-[9px] mt-1 ${valueColor}`}>{sub}</div>}
        </div>
    )
}