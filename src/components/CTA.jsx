import { contact, whatsappUrl, mailtoUrl } from '../config'
import { useReveal } from '../hooks/useReveal'
import ContactForm from './ContactForm'

function CTA() {
  const ref = useReveal()
  return (
    <section ref={ref} id="contato" className="reveal scroll-mt-20 max-w-2xl mx-auto py-14 px-4 sm:py-32">
      <div className="bg-white rounded-xl p-8 sm:p-12 shadow-2xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#042C53] mb-4 text-center">
          Pronto para começar?
        </h2>

        <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto leading-relaxed text-center">
          Conte sobre o seu projeto que eu retorno pra você.
        </p>

        <ContactForm />

        <div className="flex items-center gap-4 my-8">
          <span className="h-px flex-1 bg-gray-200" />
          <span className="text-xs uppercase tracking-wide text-gray-400">ou fale direto</span>
          <span className="h-px flex-1 bg-gray-200" />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto whitespace-nowrap bg-[#378ADD] text-white px-6 sm:px-8 py-3 rounded-lg font-semibold text-sm sm:text-base
              transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]
              hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(55,138,221,0.45)]
              active:translate-y-0 active:scale-[0.97]
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#378ADD] focus-visible:ring-offset-2"
          >
            WhatsApp: {contact.phoneDisplay}
          </a>

          <a
            href={mailtoUrl}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto whitespace-nowrap border-2 border-[#378ADD] text-[#378ADD] px-6 sm:px-8 py-3 rounded-lg font-semibold text-sm sm:text-base
              transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]
              hover:bg-[#378ADD] hover:text-white hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(55,138,221,0.35)]
              active:translate-y-0 active:scale-[0.97]
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#378ADD] focus-visible:ring-offset-2"
          >
            {contact.email}
          </a>
        </div>
      </div>
    </section>
  )
}

export default CTA
