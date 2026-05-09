'use client'

import { useState } from 'react'
import { ChevronRight, ChevronLeft, Check } from 'lucide-react'
import { StepDashboard } from './StepDashboard'
import { StepTenantFlow } from './StepTenantFlow'
import { StepComparison } from './StepComparison'
import { FinalScreen } from './FinalScreen'

const STEPS = ['Dashboard', 'Tenant Flow', 'Comparison'] as const

export function DemoShell() {
  const [currentStep, setCurrentStep] = useState(0)
  const isFinalScreen = currentStep === 3

  return (
    <div className="min-h-screen bg-navy-900 flex flex-col">
      <div className="flex items-center justify-between px-6 py-4 bg-navy-800 border-b border-navy-600 flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 bg-brand-500 rounded flex items-center justify-center">
            <div className="w-3 h-3 border-2 border-white rounded-sm" />
          </div>
          <span className="text-white font-semibold text-sm">Self-Storage OS</span>
          <span className="text-navy-500 text-sm mx-1">|</span>
          <span className="text-slate-500 text-sm">Investor Demo</span>
        </div>

        {!isFinalScreen && (
          <div className="flex items-center gap-2">
            {STEPS.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                {i > 0 && <div className="w-10 h-px bg-navy-600" />}
                <button
                  onClick={() => setCurrentStep(i)}
                  className="flex items-center gap-1.5"
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                      i < currentStep
                        ? 'bg-brand-500 text-white'
                        : i === currentStep
                        ? 'border-2 border-brand-500 text-brand-500'
                        : 'border border-navy-500 text-slate-600'
                    }`}
                  >
                    {i < currentStep ? <Check className="w-3 h-3" /> : i + 1}
                  </span>
                  <span
                    className={`text-sm transition-colors ${
                      i === currentStep
                        ? 'text-brand-500 font-medium'
                        : i < currentStep
                        ? 'text-slate-400'
                        : 'text-slate-600'
                    }`}
                  >
                    {step}
                  </span>
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3">
          {!isFinalScreen && currentStep > 0 && (
            <button
              onClick={() => setCurrentStep((s) => s - 1)}
              className="flex items-center gap-1 text-slate-400 hover:text-white text-sm transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
          )}
          {!isFinalScreen && (
            <button
              onClick={() => setCurrentStep((s) => s + 1)}
              className="flex items-center gap-1 bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              {currentStep === 2 ? 'Get in Touch' : 'Next'}
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        {currentStep === 0 && <StepDashboard />}
        {currentStep === 1 && <StepTenantFlow />}
        {currentStep === 2 && <StepComparison />}
        {currentStep === 3 && <FinalScreen />}
      </div>
    </div>
  )
}
