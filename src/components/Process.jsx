import { useReveal } from '../hooks/useReveal'

const steps = [
  {
    number: '01',
    title: 'Briefing',
    description: 'Conversamos sobre sua ideia, objetivos e referências. Entendo o que o seu negócio precisa.',
  },
  {
    number: '02',
    title: 'Proposta',
    description: 'Envio escopo, prazo e valor fechado antes de começar. Sem surpresas no caminho.',
  },
  {
    number: '03',
    title: 'Desenvolvimento',
    description: 'Construo o site com atualizações no processo, pra você acompanhar e ajustar junto.',
  },
  {
    number: '04',
    title: 'Entrega',
    description: 'Publico no ar com o seu domínio, reviso os ajustes finais e deixo tudo pronto pra usar.',
  },
]

function Process() {
  const ref = useReveal()

  return (
    <section ref={ref} id="processo" className="reveal scroll-mt-20 max-w-6xl mx-auto py-14 px-4 sm:py-32">
      <h2 className="text-4xl sm:text-5xl font-bold text-white text-center mb-4">
        Como funciona
      </h2>

      <p className="text-white/70 text-center max-w-2xl mx-auto mb-10 sm:mb-16 leading-relaxed">
        Um processo simples e transparente, do primeiro contato até o site no ar.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step) => (
          <div
            key={step.number}
            className="bg-white/[0.05] border border-white/10 rounded-xl p-7
              transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]
              hover:bg-white/[0.08] hover:border-[#378ADD]/50 hover:-translate-y-1"
          >
            <div className="text-4xl font-bold text-[#378ADD] mb-4">{step.number}</div>
            <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
            <p className="text-white/70 text-sm leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Process
