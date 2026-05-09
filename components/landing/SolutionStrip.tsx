import type { ComponentType } from 'react'
import { Grid3X3, Users, CreditCard, TrendingUp, Key, Download } from 'lucide-react'
import { FEATURES, FeatureIcon } from '@/lib/data'

const ICON_MAP: Record<FeatureIcon, ComponentType<{ className?: string }>> = {
  grid: Grid3X3,
  users: Users,
  'credit-card': CreditCard,
  'trending-up': TrendingUp,
  key: Key,
  download: Download,
}

export function SolutionStrip() {
  return (
    <section className="bg-navy-800 py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">The Platform</h2>
          <p className="text-slate-400 text-lg">
            Everything an independent operator needs. Nothing they don&apos;t.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => {
            const Icon = ICON_MAP[feature.icon]
            return (
              <div
                key={feature.title}
                className="bg-navy-700 border border-navy-600 rounded-xl p-6 hover:border-brand-500/40 transition-colors"
              >
                <div className="w-10 h-10 bg-brand-500/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-brand-500" />
                </div>
                <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
