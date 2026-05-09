'use client'

import { useEffect, useState } from 'react'
import { COMPARISON_ROWS, ComparisonValue } from '@/lib/data'
import { Check, X, Minus } from 'lucide-react'

function ComparisonCell({ value }: { value: ComparisonValue }) {
  if (value === true) {
    return (
      <span className="flex items-center justify-center gap-1 text-green-400 font-medium">
        <Check className="w-4 h-4" />
        Yes
      </span>
    )
  }
  if (value === false) {
    return (
      <span className="flex items-center justify-center gap-1 text-red-400">
        <X className="w-4 h-4" />
        No
      </span>
    )
  }
  if (value === null) {
    return (
      <span className="flex items-center justify-center text-slate-600">
        <Minus className="w-4 h-4" />
      </span>
    )
  }
  const isPositive = value === 'Yes, opt-in' || value === 'White-glove, free' || value === '$199-299/mo'
  const isNegative = value === 'Forced, opaque pricing' || value === 'Add-on ($$$)' || value === 'Partial'
  return (
    <span
      className={`text-sm ${
        isPositive ? 'text-green-400 font-medium' : isNegative ? 'text-yellow-400' : 'text-slate-300'
      }`}
    >
      {value}
    </span>
  )
}

export function StepComparison() {
  const [visibleRows, setVisibleRows] = useState(0)
  const [showCallout, setShowCallout] = useState(false)

  useEffect(() => {
    if (visibleRows < COMPARISON_ROWS.length) {
      const timer = setTimeout(() => setVisibleRows((v) => v + 1), 350)
      return () => clearTimeout(timer)
    }
    const timer = setTimeout(() => setShowCallout(true), 500)
    return () => clearTimeout(timer)
  }, [visibleRows])

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl font-bold text-white mb-2">How We Stack Up</h2>
        <p className="text-slate-400 text-sm">
          Purpose-built for independent operators, priced accordingly.
        </p>
      </div>

      <div className="bg-navy-800 rounded-2xl border border-navy-600 overflow-hidden mb-6">
        <div className="grid grid-cols-4 bg-navy-700 px-6 py-4 border-b border-navy-600">
          <div className="text-slate-400 text-sm font-medium">Feature</div>
          <div className="text-slate-400 text-sm font-medium text-center">Storable</div>
          <div className="text-slate-400 text-sm font-medium text-center">Cubby</div>
          <div className="text-brand-500 text-sm font-medium text-center">Self-Storage OS</div>
        </div>

        {COMPARISON_ROWS.map((row, i) => (
          <div
            key={row.feature}
            className={`grid grid-cols-4 px-6 py-4 border-b border-navy-700 last:border-b-0 transition-all duration-300 ${
              i < visibleRows ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
            }`}
          >
            <div className="text-slate-300 text-sm flex items-center">{row.feature}</div>
            <div className="flex items-center justify-center">
              <ComparisonCell value={row.storable} />
            </div>
            <div className="flex items-center justify-center">
              <ComparisonCell value={row.cubby} />
            </div>
            <div className="flex items-center justify-center">
              <ComparisonCell value={row.ours} />
            </div>
          </div>
        ))}
      </div>

      <div
        className={`bg-brand-500/10 border border-brand-500/30 rounded-xl p-6 text-center transition-all duration-500 ${
          showCallout ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <p className="text-white font-semibold text-lg mb-1">
          Half the price. No lock-in. White-glove migration included.
        </p>
        <p className="text-slate-400 text-sm">
          Switch from Storable and we move your data for free.
        </p>
      </div>
    </div>
  )
}
