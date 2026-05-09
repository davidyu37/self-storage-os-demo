import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const PREVIEW_ROWS = [
  { feature: 'Cloud-native platform', storable: 'Partial', ours: 'Yes' },
  { feature: 'Dynamic pricing', storable: 'Add-on ($$$)', ours: 'Included' },
  { feature: 'Data portability', storable: 'No', ours: 'Yes' },
  { feature: 'Price for 500-unit facility', storable: '$400-600/mo', ours: '$199-299/mo' },
]

export function PricingPreview() {
  return (
    <section className="bg-navy-900 py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">How We Compare</h2>
          <p className="text-slate-400">Half the price. Better features. Your data always yours.</p>
        </div>
        <div className="bg-navy-800 rounded-2xl border border-navy-600 overflow-hidden">
          <div className="grid grid-cols-3 bg-navy-700 px-6 py-4">
            <div className="text-slate-400 text-sm font-medium">Feature</div>
            <div className="text-slate-400 text-sm font-medium text-center">Storable</div>
            <div className="text-brand-500 text-sm font-medium text-center">Self-Storage OS</div>
          </div>
          {PREVIEW_ROWS.map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-3 px-6 py-4 ${
                i !== PREVIEW_ROWS.length - 1 ? 'border-b border-navy-700' : ''
              }`}
            >
              <div className="text-slate-300 text-sm">{row.feature}</div>
              <div className="text-slate-500 text-sm text-center">{row.storable}</div>
              <div className="text-green-400 text-sm text-center font-medium">{row.ours}</div>
            </div>
          ))}
          <div className="px-6 py-5 bg-navy-700/50 text-center border-t border-navy-700">
            <Link
              href="/demo"
              className="inline-flex items-center gap-1 text-brand-500 hover:text-brand-400 text-sm font-medium transition-colors"
            >
              See full comparison in the demo
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
