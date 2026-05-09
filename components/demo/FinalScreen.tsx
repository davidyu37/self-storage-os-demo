'use client'

import { useState } from 'react'

export function FinalScreen() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const mailtoHref = `mailto:hello@selfstorageos.com?subject=${encodeURIComponent(`Investor Interest from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nI am interested in learning more about Self-Storage OS.`)}`

  return (
    <div className="min-h-[calc(100vh-65px)] flex items-center justify-center px-6 py-16">
      <div className="max-w-lg w-full text-center">
        <div className="w-16 h-16 bg-brand-500/10 rounded-2xl flex items-center justify-center mx-auto mb-8">
          <div className="w-8 h-8 bg-brand-500 rounded" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-3">Interested in Self-Storage OS?</h2>
        <p className="text-slate-400 mb-10">
          We are in early conversations with investors and design partners. Let&apos;s talk.
        </p>
        <div className="bg-navy-800 border border-navy-600 rounded-2xl p-8 text-left">
          <div className="space-y-4">
            <div>
              <label className="text-slate-400 text-sm block mb-1.5">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full bg-navy-700 border border-navy-600 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brand-500 transition-colors text-sm"
              />
            </div>
            <div>
              <label className="text-slate-400 text-sm block mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full bg-navy-700 border border-navy-600 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-brand-500 transition-colors text-sm"
              />
            </div>
            <a
              href={mailtoHref}
              className="block w-full bg-brand-500 hover:bg-brand-600 text-white font-semibold text-center py-3 rounded-lg transition-colors mt-2"
            >
              Request a Conversation
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
