import ServiceCard from './ServiceCard'
import { useReveal } from '../hooks/useReveal'

function Services() {
  const ref = useReveal()
  const services = [
    {
      title: 'Landing Page',
      description: 'Páginas de alta conversão otimizadas para resultados',
      price: 'R$ 300',
      deadline: '5-7 dias',
    },
    {
      title: 'Vitrine / Catálogo',
      description: 'Showcases profissionais do seu negócio online',
      price: 'R$ 800',
      deadline: '7-10 dias',
      isPopular: true,
    },
    {
      title: 'E-commerce',
      description: 'Lojas online completas com pagamento integrado',
      price: 'R$ 1.500',
      deadline: '14-20 dias',
    },
  ]

  return (
    <section ref={ref} id="servicos" className="reveal scroll-mt-20 max-w-6xl mx-auto py-14 px-4 sm:py-32">
      <h2 className="text-4xl sm:text-5xl font-bold text-white text-center mb-4">
        Serviços
      </h2>

      <p className="text-white/70 text-center max-w-2xl mx-auto mb-10 sm:mb-16 leading-relaxed">
        Valores mínimos para começar. O preço final varia conforme a complexidade e o
        escopo de cada projeto — me chama pra um orçamento sob medida.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  )
}

export default Services
