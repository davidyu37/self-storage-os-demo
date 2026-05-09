'use client'

import { useState } from 'react'
import { FACILITIES, PORTFOLIO, DELINQUENT_TENANTS } from '@/lib/data'
import { AlertCircle } from 'lucide-react'

function OccupancyBar({ pct }: { pct: number }) {
  const color = pct >= 90 ? 'bg-green-500' : pct >= 80 ? 'bg-yellow-500' : 'bg-red-500'
  return (
    <div className="w-full bg-navy-600 rounded-full h-1.5 mt-2">
      <div className={`${color} h-1.5 rounded-full`} style={{ width: `${pct}%` }} />
    </div>
  )
}

function BadgePct({ pct }: { pct: number }) {
  const cls = pct >= 90 ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cls}`}>{pct}%</span>
  )
}

export function StepDashboard() {
  const [noticeSent, setNoticeSent] = useState<Set<string>>(new Set())

  function sendNotice(name: string) {
    setNoticeSent((prev) => new Set(prev).add(name))
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Portfolio Overview</h1>
        <p className="text-slate-400 text-sm mt-1">3 facilities under management</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-navy-800 border border-navy-600 rounded-xl p-5">
          <div className="text-slate-400 text-xs uppercase tracking-wide mb-1">Total Units</div>
          <div className="text-3xl font-bold text-white">{PORTFOLIO.totalUnits.toLocaleString()}</div>
        </div>
        <div className="bg-navy-800 border border-navy-600 rounded-xl p-5">
          <div className="text-slate-400 text-xs uppercase tracking-wide mb-1">Portfolio Occupancy</div>
          <div className="text-3xl font-bold text-green-400">{PORTFOLIO.occupancyPct}%</div>
        </div>
        <div className="bg-navy-800 border border-navy-600 rounded-xl p-5">
          <div className="text-slate-400 text-xs uppercase tracking-wide mb-1">Monthly Revenue</div>
          <div className="text-3xl font-bold text-white">${PORTFOLIO.mrr.toLocaleString()}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {FACILITIES.map((facility) => {
          const pct = Math.round((facility.occupied / facility.units) * 100)
          return (
            <div key={facility.id} className="bg-navy-800 border border-navy-600 rounded-xl p-5">
              <div className="flex items-start justify-between mb-1">
                <h3 className="text-white font-semibold">{facility.name}</h3>
                <BadgePct pct={pct} />
              </div>
              <p className="text-slate-500 text-xs mb-3">{facility.address}</p>
              <OccupancyBar pct={pct} />
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <div className="text-slate-500 text-xs mb-0.5">Occupied</div>
                  <div className="text-white text-sm font-medium">
                    {facility.occupied} / {facility.units}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 text-xs mb-0.5">Monthly Revenue</div>
                  <div className="text-white text-sm font-medium">
                    ${facility.monthlyRevenue.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="bg-navy-800 border border-navy-600 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-400" />
            <h3 className="text-white font-semibold">Delinquent Tenants</h3>
          </div>
          <span className="bg-red-500/10 text-red-400 text-xs font-semibold px-2 py-0.5 rounded-full">
            {PORTFOLIO.delinquent} past due
          </span>
        </div>
        <div className="divide-y divide-navy-700">
          {DELINQUENT_TENANTS.map((tenant) => (
            <div key={tenant.name} className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-slate-300 text-sm font-medium">{tenant.name}</span>
                <span className="text-slate-500 text-xs">Unit {tenant.unit}</span>
                <span className="text-red-400 text-xs">{tenant.daysLate}d late</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-slate-400 text-sm">${tenant.amount}</span>
                {noticeSent.has(tenant.name) ? (
                  <span className="text-green-400 text-xs font-medium">Notice sent</span>
                ) : (
                  <button
                    onClick={() => sendNotice(tenant.name)}
                    className="text-xs bg-navy-600 hover:bg-navy-500 text-slate-300 hover:text-white px-3 py-1 rounded transition-colors"
                  >
                    Send Notice
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
