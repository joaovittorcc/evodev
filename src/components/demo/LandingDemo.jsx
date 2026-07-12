import { useState } from 'react'

const DEMO_URL = 'https://bella-port.vercel.app/'

function LandingDemo() {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="h-full flex flex-col bg-[#E7E9EC]">
      {/* Barra de navegador fake */}
      <div className="flex items-center gap-3 pl-4 pr-14 py-2.5 bg-[#EDEEF0] border-b border-black/10">
        <div className="flex gap-1.5 shrink-0">
          <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
          <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        </div>

        <div className="flex-1 min-w-0 flex items-center gap-1.5 bg-white rounded-full px-3 py-1.5 text-xs text-gray-500 shadow-inner">
          <svg className="w-3 h-3 text-green-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="5" y="11" width="14" height="9" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <span className="truncate">bella-port.vercel.app</span>
        </div>

        <a
          href={DEMO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 flex items-center gap-1 text-xs font-semibold text-[#378ADD] hover:text-[#042C53] transition-colors"
        >
          Abrir em nova aba
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
          </svg>
        </a>
      </div>

      {/* Área da demo */}
      <div className="relative flex-1 min-h-0">
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#E7E9EC]">
            <div className="w-8 h-8 border-[3px] border-[#378ADD]/30 border-t-[#378ADD] rounded-full animate-spin" />
            <span className="text-xs text-gray-500">Carregando demo ao vivo…</span>
          </div>
        )}
        <iframe
          src={DEMO_URL}
          title="Demo — Landing Page Bella Studio"
          onLoad={() => setLoaded(true)}
          className="w-full h-full border-0"
        />
      </div>
    </div>
  )
}

export default LandingDemo
