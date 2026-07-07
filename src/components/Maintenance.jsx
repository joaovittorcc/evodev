import { useReveal } from '../hooks/useReveal'
import { waLink } from '../config'

const included = [
  'Atualizações e pequenos ajustes de conteúdo',
  'Backup e monitoramento do site no ar',
  'Correções de bugs e suporte prioritário',
  'Ajustes de SEO e desempenho ao longo do tempo',
]

function CheckIcon() {
  return (
    <svg className="w-5 h-5 flex-shrink-0 text-[#378ADD]" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}

function Maintenance() {
  const ref = useReveal()
  const wa = waLink('Olá João! Tenho interesse no plano de manutenção mensal.')

  return (
    <section ref={ref} id="manutencao" className="reveal scroll-mt-20 max-w-4xl mx-auto py-14 px-4 sm:py-32">
      <h2 className="text-4xl sm:text-5xl font-bold text-white text-center mb-4">
        Manutenção mensal
      </h2>

      <p className="text-white/70 text-center max-w-2xl mx-auto mb-10 sm:mb-16 leading-relaxed">
        Seu site sempre no ar, atualizado e seguro — sem dor de cabeça.
        Ideal para quem quer tranquilidade depois da entrega.
      </p>

      <div className="bg-white rounded-xl p-8 sm:p-12 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-8">
          <div>
            <div className="text-sm text-gray-500 mb-1">A partir de</div>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-bold text-[#042C53]">R$ 150</span>
              <span className="text-gray-500 font-medium">/mês</span>
            </div>
          </div>
          <div className="text-sm text-gray-500 italic">
            Sem fidelidade — cancele quando quiser.
          </div>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {included.map((item) => (
            <li key={item} className="flex items-start gap-3 text-gray-600 text-sm leading-relaxed">
              <CheckIcon />
              {item}
            </li>
          ))}
        </ul>

        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center w-full bg-[#378ADD] text-white px-6 py-3 rounded-lg font-semibold
            transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]
            hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(55,138,221,0.45)]
            active:translate-y-0 active:scale-[0.99]
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#378ADD] focus-visible:ring-offset-2"
        >
          Quero manter meu site cuidado
        </a>
      </div>
    </section>
  )
}

export default Maintenance
