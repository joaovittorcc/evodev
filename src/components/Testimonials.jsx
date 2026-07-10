import { useReveal } from '../hooks/useReveal'

/*
  Como adicionar um depoimento real:
  Troque quote, name e role. Remova o placeholder assim que tiver seu primeiro cliente.
  Ex: { quote: 'Site ficou incrível, entrega rápida e...', name: 'Maria Silva', role: 'Dona da Barbearia XYZ' }
*/
const testimonials = [
  {
    quote: 'Em breve: o feedback do seu primeiro cliente aqui.',
    name: 'Seu próximo cliente',
    role: 'Aguardando depoimento',
    placeholder: true,
  },
  {
    quote: 'Em breve: o feedback do seu segundo cliente aqui.',
    name: 'Seu próximo cliente',
    role: 'Aguardando depoimento',
    placeholder: true,
  },
]

function Avatar({ name }) {
  const initial = name.trim().charAt(0).toUpperCase()
  return (
    <div className="flex-shrink-0 w-11 h-11 rounded-full bg-[#378ADD]/10 text-[#378ADD]
      flex items-center justify-center font-semibold">
      {initial}
    </div>
  )
}

function TestimonialCard({ quote, name, role, placeholder }) {
  return (
    <div className={`bg-white rounded-xl p-7 shadow-lg ${placeholder ? 'border-2 border-dashed border-gray-200' : ''}`}>
      <p className={`text-sm leading-relaxed mb-6 ${placeholder ? 'text-gray-400 italic' : 'text-gray-600'}`}>
        “{quote}”
      </p>
      <div className="flex items-center gap-3">
        <Avatar name={name} />
        <div>
          <div className="text-sm font-semibold text-[#042C53]">{name}</div>
          <div className="text-xs text-gray-500">{role}</div>
        </div>
      </div>
    </div>
  )
}

function Testimonials() {
  const ref = useReveal()

  return (
    <section ref={ref} id="depoimentos" className="reveal scroll-mt-20 max-w-4xl mx-auto py-14 px-4 sm:py-32">
      <h2 className="text-4xl sm:text-5xl font-bold text-white text-center mb-4">
        O que dizem os clientes
      </h2>

      <p className="text-white/70 text-center max-w-2xl mx-auto mb-10 sm:mb-16 leading-relaxed">
        A satisfação de quem já trabalhou comigo.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {testimonials.map((item, index) => (
          <TestimonialCard key={index} {...item} />
        ))}
      </div>
    </section>
  )
}

export default Testimonials
