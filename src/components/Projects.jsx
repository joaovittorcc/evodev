import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import Modal from './Modal'
import DemoPlaceholder from './demo/DemoPlaceholder'
import LandingDemo from './demo/LandingDemo'
import CatalogDemo from './demo/CatalogDemo'

/*
  Como adicionar um projeto:
  1. Suba o print em public/projetos/ (ex: public/projetos/barbearia.png)
  2. Preencha image: '/projetos/barbearia.png'
  3. demoKey identifica qual componente de demo abrir (ver demoComponents abaixo)

  Para plugar uma demo de verdade:
  - Crie o componente em src/components/demo/ (ex: LandingDemo.jsx)
  - Importe aqui e troque a entrada correspondente no objeto demoComponents
*/
const projects = [
  {
    title: 'Landing Page — Demo',
    description: 'Página de captura para um serviço local, com foco em agendamento e conversão via WhatsApp.',
    tags: ['React', 'Tailwind', 'Vercel'],
    image: '/projetos/bella-studio.png',
    demoKey: 'landing',
  },
  {
    title: 'Vitrine / Catálogo — Demo',
    description: 'Catálogo digital de produtos com busca e layout responsivo, pronto para negócios sem loja online.',
    tags: ['React', 'Tailwind', 'Supabase'],
    image: '/projetos/construmax.png',
    demoKey: 'vitrine',
  },
  {
    title: 'E-commerce — Demo',
    description: 'Loja completa com carrinho e checkout integrado, pensada para pequenos lojistas.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    image: '',
    demoKey: 'ecommerce',
  },
]

// Troque cada entrada pelo componente real assim que a demo estiver pronta.
const demoComponents = {
  landing: LandingDemo,
  vitrine: CatalogDemo,
  ecommerce: DemoPlaceholder,
}

function ProjectCard({ title, description, tags, image, onOpenDemo }) {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-lg
      transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]
      hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(55,138,221,0.28)]">
      {/* Prévia */}
      <div className="aspect-video bg-gradient-to-br from-[#042C53] to-[#0C447C] overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={`Prévia do projeto ${title}`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/50 text-sm font-medium">
            Prévia em breve
          </div>
        )}
      </div>

      {/* Conteúdo */}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-[#042C53] mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">{description}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium text-[#378ADD] bg-[#378ADD]/10 px-2.5 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenDemo}
          className="block w-full text-center text-sm font-semibold text-white bg-[#042C53] px-4 py-2.5 rounded-lg
            transition-colors duration-200 hover:bg-[#0C447C]"
        >
          Ver demo interativa
        </button>
      </div>
    </div>
  )
}

function Projects() {
  const ref = useReveal()
  const [openProject, setOpenProject] = useState(null)
  const DemoComponent = openProject ? demoComponents[openProject.demoKey] : null

  return (
    <section ref={ref} id="projetos" className="reveal scroll-mt-20 max-w-6xl mx-auto py-14 px-4 sm:py-32">
      <h2 className="text-4xl sm:text-5xl font-bold text-white text-center mb-4">
        Projetos
      </h2>

      <p className="text-white/70 text-center max-w-2xl mx-auto mb-10 sm:mb-16 leading-relaxed">
        Alguns dos trabalhos e demonstrações que mostram o tipo de site que entrego.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            {...project}
            onOpenDemo={() => setOpenProject(project)}
          />
        ))}
      </div>

      <Modal isOpen={!!openProject} onClose={() => setOpenProject(null)}>
        {DemoComponent && <DemoComponent label={openProject.title} />}
      </Modal>
    </section>
  )
}

export default Projects
