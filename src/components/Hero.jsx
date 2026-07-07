import { whatsappUrl } from '../config'

function Hero() {
  return (
    <section id="topo" className="max-w-6xl mx-auto text-center py-20 px-4 sm:py-32">
      <div className="text-white">
        <div className="flex items-center justify-center gap-4 mb-5">
          <span className="w-12 h-px bg-gradient-to-r from-transparent to-[#7FB7EA]/70" />
          <span className="animate-shimmer text-lg font-bold uppercase tracking-[0.28em]">
            Evodev Studio
          </span>
          <span className="w-12 h-px bg-gradient-to-l from-transparent to-[#7FB7EA]/70" />
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Sites modernos, escaláveis e centrados em resultados
        </h1>
        
        <p className="text-lg sm:text-xl opacity-90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Especializado em React.js, Node.js e Tailwind CSS. Soluções web que convertem.
        </p>
        
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#378ADD] text-white px-8 py-3 rounded-lg font-semibold text-base
            transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]
            hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(55,138,221,0.45)]
            active:translate-y-0 active:scale-[0.97]
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#378ADD] focus-visible:ring-offset-2"
        >
          Iniciar Projeto
        </a>
      </div>
    </section>
  )
}

export default Hero
