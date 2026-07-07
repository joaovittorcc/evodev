import ServiceCard from './ServiceCard'
import { useReveal } from '../hooks/useReveal'

function Services() {
  const ref = useReveal()
  const services = [
    {
      title: 'Landing Page',
      description: 'Páginas de alta conversão otimizadas para resultados',
      price: 'R$ 300',
      priceNote: 'Valor base',
      deadline: '5-7 dias',
      note: '*Customizável conforme escopo',
      icon: '📱'
    },
    {
      title: 'Vitrine / Catálogo',
      description: 'Showcases profissionais do seu negócio online',
      price: 'R$ 800',
      priceNote: 'Valor base',
      deadline: '7-10 dias',
      note: '*Mais popular',
      isPopular: true,
      icon: '🖼️'
    },
    {
      title: 'E-commerce',
      description: 'Lojas online completas com pagamento integrado',
      price: 'R$ 1.5K+',
      priceNote: 'Valor base',
      deadline: '14-20 dias',
      note: '*Conforme complexidade',
      icon: '🛒'
    }
  ]

  return (
    <section ref={ref} className="reveal max-w-6xl mx-auto py-20 px-4 sm:py-32">
      <h2 className="text-4xl sm:text-5xl font-bold text-white text-center mb-16">
        Serviços
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  )
}

export default Services
