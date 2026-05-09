'use client'

import { useState } from 'react'
import { UNIT_TYPES } from '@/lib/data'
import { Check } from 'lucide-react'

type SubStep = 0 | 1 | 2

const SUB_STEP_LABELS = ['Select Unit', 'Sign Lease', 'Move In']

export function StepTenantFlow() {
  const [subStep, setSubStep] = useState<SubStep>(0)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [signed, setSigned] = useState(false)

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <div className="flex items-center gap-3 mb-10">
        {SUB_STEP_LABELS.map((label, i) => (
          <div key={label} className="flex items-center gap-3">
            {i > 0 && <div className="w-8 h-px bg-navy-600" />}
            <span
              className={`text-sm font-medium ${
                i === subStep ? 'text-brand-500' : i < subStep ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {label}
            </span>
          </div>
        ))}
      </div>

      {subStep === 0 && (
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Choose a unit</h2>
          <p className="text-slate-400 text-sm mb-6">Austin North facility</p>
          <div className="grid grid-cols-2 gap-4">
            {UNIT_TYPES.map((unit) => (
              <button
                key={unit.size}
                onClick={() => setSelectedSize(unit.size)}
                className={`bg-navy-800 border rounded-xl p-5 text-left transition-all ${
                  selectedSize === unit.size
                    ? 'border-brand-500 bg-brand-500/5'
                    : 'border-navy-600 hover:border-navy-500'
                }`}
              >
                <div className="text-white font-bold text-xl mb-0.5">{unit.size}</div>
                <div className="text-slate-400 text-sm mb-3">{unit.label}</div>
                <div className="text-brand-500 font-semibold">${unit.price}/mo</div>
                <div className="text-slate-500 text-xs mt-1">{unit.available} available</div>
              </button>
            ))}
          </div>
          <button
            disabled={!selectedSize}
            onClick={() => setSubStep(1)}
            className="mt-6 w-full bg-brand-500 hover:bg-brand-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Continue
          </button>
        </div>
      )}

      {subStep === 1 && (
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Sign your lease</h2>
          <p className="text-slate-400 text-sm mb-6">
            Month-to-month rental agreement for unit {selectedSize} at Austin North
          </p>
          <div className="bg-navy-800 border border-navy-600 rounded-xl p-6 mb-6 text-slate-400 text-sm leading-7">
            <p className="text-slate-300 font-semibold mb-3">Storage Unit Rental Agreement</p>
            <p>
              This agreement is entered into between Self-Storage OS (Facility: Austin North) and
              the tenant named below. The tenant agrees to rent storage unit {selectedSize} on a
              month-to-month basis at the agreed monthly rate, payable on the first of each month.
              Access to the facility is granted upon successful payment. Either party may terminate
              this agreement with 30 days written notice.
            </p>
          </div>
          <button
            onClick={() => setSigned(true)}
            className={`w-full border-2 border-dashed rounded-xl p-6 text-center transition-all mb-4 ${
              signed
                ? 'border-green-500 bg-green-500/5'
                : 'border-navy-600 hover:border-brand-500 cursor-pointer'
            }`}
          >
            {signed ? (
              <span className="text-green-400 font-medium flex items-center justify-center gap-2">
                <Check className="w-4 h-4" />
                Signed electronically
              </span>
            ) : (
              <span className="text-slate-500">Click to sign electronically</span>
            )}
          </button>
          <button
            disabled={!signed}
            onClick={() => setSubStep(2)}
            className="w-full bg-brand-500 hover:bg-brand-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Continue to Payment
          </button>
        </div>
      )}

      {subStep === 2 && (
        <div className="text-center">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">You&apos;re all set.</h2>
          <p className="text-slate-400 mb-10">Payment confirmed. Your unit is ready.</p>
          <div className="bg-navy-800 border border-brand-500/30 rounded-2xl p-10">
            <div className="text-slate-400 text-sm mb-3">Your Gate Access Code</div>
            <div className="text-7xl font-bold text-white tracking-widest mb-4">4821</div>
            <div className="text-slate-500 text-sm">
              Unit {selectedSize} at Austin North. Move in any time.
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
