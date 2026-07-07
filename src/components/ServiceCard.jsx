import { waLink } from '../config'

function ServiceCard({ title, description, price, deadline, isPopular }) {
  const wa = waLink(`Olá João! Tenho interesse no serviço de ${title}.`)

  return (
    <div className={`relative bg-white rounded-xl p-7 shadow-lg
      transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]
      hover:-translate-y-1.5 hover:scale-[1.02]
      hover:shadow-[0_0_0_1px_rgba(55,138,221,0.35),0_20px_25px_-5px_rgba(0,0,0,0.12),0_12px_40px_rgba(55,138,221,0.28)]
      ${isPopular ? 'ring-2 ring-[#378ADD]' : ''}`}>
      {isPopular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#378ADD] text-white
          text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full shadow">
          Mais popular
        </span>
      )}

      <h3 className="text-xl font-semibold text-[#042C53] mb-3">
        {title}
      </h3>

      <p className="text-gray-600 text-sm leading-relaxed mb-4">
        {description}
      </p>

      <div className="border-t border-gray-200 pt-4 mb-3">
        <div className="flex justify-between items-start">
          <div>
            <div className="text-xs text-gray-500 mb-1">A partir de</div>
            <div className="text-2xl font-bold text-[#042C53]">{price}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-500 mb-1">Prazo</div>
            <div className="text-sm font-semibold text-[#042C53]">{deadline}</div>
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-500 italic">
        Valor mínimo — ajustado conforme a complexidade do projeto.
      </p>

      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-5 block text-center w-full px-4 py-2.5 rounded-lg font-semibold text-sm
          transition-all duration-200
          ${isPopular
            ? 'bg-[#378ADD] text-white hover:bg-blue-600'
            : 'border-2 border-[#378ADD] text-[#378ADD] hover:bg-[#378ADD] hover:text-white'}`}
      >
        Solicitar orçamento
      </a>
    </div>
  )
}

export default ServiceCard
