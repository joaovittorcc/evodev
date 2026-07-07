import { contact, whatsappUrl, mailtoUrl } from '../config'
import { useReveal } from '../hooks/useReveal'

function CTA() {
  const ref = useReveal()
  return (
    <section ref={ref} className="reveal max-w-4xl mx-auto py-20 px-4 sm:py-32">
      <div className="bg-white rounded-xl p-12 sm:p-16 shadow-2xl text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#042C53] mb-4">
          Pronto para começar?
        </h2>
        
        <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
          Entre em contato e vamos transformar sua ideia em realidade
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#378ADD] text-white px-8 py-3 rounded-lg font-semibold
              transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]
              hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(55,138,221,0.45)]
              active:translate-y-0 active:scale-[0.97]
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#378ADD] focus-visible:ring-offset-2"
          >
            <span>📱</span>
            WhatsApp: {contact.phoneDisplay}
          </a>

          <a
            href={mailtoUrl}
            className="inline-flex items-center justify-center gap-2 border-2 border-[#378ADD] text-[#378ADD] px-8 py-3 rounded-lg font-semibold
              transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]
              hover:bg-[#378ADD] hover:text-white hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(55,138,221,0.35)]
              active:translate-y-0 active:scale-[0.97]
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#378ADD] focus-visible:ring-offset-2"
          >
            <span>✉️</span>
            {contact.email}
          </a>
        </div>
      </div>
    </section>
  )
}

export default CTA
