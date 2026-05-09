import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function FooterCTA() {
  return (
    <section className="bg-brand-500 py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          Built for operators, not private equity.
        </h2>
        <p className="text-orange-100 text-lg mb-10">
          See the platform that independent self-storage operators have been waiting for.
        </p>
        <Link
          href="/demo"
          className="inline-flex items-center gap-2 bg-white text-brand-600 font-semibold text-lg px-8 py-4 rounded-lg hover:bg-orange-50 transition-colors"
        >
          Launch Demo
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  )
}
