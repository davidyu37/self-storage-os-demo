const STATS = [
  { value: '150-300%', label: 'Price increases since PE acquisition' },
  { value: 'Quarterly', label: 'Update cadence (was monthly with features)' },
  { value: 'Forced', label: 'Payment processor migration' },
]

const QUOTES = [
  {
    text: "They continue to raise their costs every 1.5-2 years like clockwork. They don't care. The bottom line is they know it's difficult to switch.",
    source: 'Operator, SelfStorageTalk.com',
  },
  {
    text: 'One operator went from $200/month to $500+ per month, plus increased credit card processing fees, within a few years of the acquisition.',
    source: 'Operator account, industry forums',
  },
]

export function ProblemSection() {
  return (
    <section className="bg-navy-800 py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            A monopoly operators hate, but can&apos;t easily leave
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            In 2019, private equity firm EQT rolled up SiteLink, storEDGE, and Easy Storage Solutions
            into Storable. What followed was a textbook PE playbook.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-navy-700 border border-navy-600 rounded-xl p-6 text-center"
            >
              <div className="text-3xl font-bold text-brand-500 mb-2">{stat.value}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {QUOTES.map((quote) => (
            <blockquote
              key={quote.source}
              className="bg-navy-700 border-l-4 border-brand-500 rounded-r-xl p-6"
            >
              <p className="text-slate-300 italic mb-3 leading-relaxed">&ldquo;{quote.text}&rdquo;</p>
              <cite className="text-slate-500 text-sm not-italic">{quote.source}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
