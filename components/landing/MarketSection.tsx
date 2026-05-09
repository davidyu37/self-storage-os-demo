import { MARKET_STATS } from '@/lib/data'

export function MarketSection() {
  return (
    <section className="bg-navy-900 py-24 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-4">The Market Opportunity</h2>
        <p className="text-slate-400 text-lg mb-16">
          Recession-resistant. Growing. Underserved by software.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MARKET_STATS.map((stat) => (
            <div key={stat.label} className="p-8">
              <div className="text-6xl font-bold text-white mb-4">{stat.value}</div>
              <div className="text-slate-400 leading-relaxed">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
