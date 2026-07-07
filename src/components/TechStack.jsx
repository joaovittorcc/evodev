import { useReveal } from '../hooks/useReveal'

function TechStack() {
  const ref = useReveal()
  const technologies = [
    { name: 'React.js', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Tailwind CSS', category: 'Styling' },
    { name: 'RESTful / GraphQL', category: 'API' },
    { name: 'Supabase · Neon · PostgreSQL', category: 'Banco de Dados' },
    { name: 'Amazon AWS', category: 'Cloud & Infra' },
    { name: 'Vercel + domínio próprio', category: 'Deploy' },
  ]

  return (
    <section ref={ref} id="stack" className="reveal scroll-mt-20 max-w-6xl mx-auto py-14 px-4 sm:py-32">
      <div className="bg-white/5 border border-white/10 rounded-xl p-12 sm:p-16 backdrop-blur-sm">
        <h2 className="text-4xl sm:text-5xl font-bold text-white text-center mb-10 sm:mb-16">
          Stack Tecnológico
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="bg-white/[0.08] border border-white/10 rounded-lg p-6 text-center
                transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]
                hover:bg-white/[0.12] hover:border-[#378ADD]/50 hover:-translate-y-0.5
                hover:shadow-[0_4px_20px_rgba(55,138,221,0.22)]"
            >
              <div className="text-[#378ADD] text-sm font-semibold mb-2">
                {tech.category}
              </div>
              <div className="text-white text-sm font-medium">
                {tech.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechStack
