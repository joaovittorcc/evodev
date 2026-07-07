import { contact } from '../config'
import { useReveal } from '../hooks/useReveal'

function About() {
  const ref = useReveal()
  const highlights = [
    { value: '5-20 dias', label: 'Prazo de entrega' },
    { value: '100%', label: 'Remoto e ágil' },
    { value: 'Código', label: 'Limpo e escalável' },
  ]

  return (
    <section ref={ref} id="sobre" className="reveal scroll-mt-20 max-w-4xl mx-auto py-14 px-4 sm:py-32">
      <div className="bg-white rounded-xl p-10 sm:p-14 shadow-2xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#042C53] mb-4 text-center">
          Sobre
        </h2>

        <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto text-center mb-10">
          Sou <strong>{contact.name}</strong>, desenvolvedor web em {contact.location}.
          Transformo ideias em sites rápidos e modernos com React, Node.js e Tailwind CSS —
          focados em conversão e feitos para crescer junto com o seu negócio. Comunicação
          direta, entregas no prazo e código pensado para durar.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="text-center border border-gray-200 rounded-lg p-6"
            >
              <div className="text-2xl font-bold text-[#378ADD] mb-1">{item.value}</div>
              <div className="text-sm text-gray-500">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
