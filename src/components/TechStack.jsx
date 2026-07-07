function TechStack() {
  const technologies = [
    { name: 'React.js', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Tailwind CSS', category: 'Styling' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'Vercel/Netlify', category: 'Deploy' },
    { name: 'RESTful/GraphQL', category: 'API' },
  ]

  return (
    <section className="max-w-6xl mx-auto py-20 px-4 sm:py-32">
      <div className="bg-white/5 border border-white/10 rounded-xl p-12 sm:p-16 backdrop-blur-sm">
        <h2 className="text-4xl sm:text-5xl font-bold text-white text-center mb-16">
          Stack Tecnológico
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="bg-white/8 border border-white/10 rounded-lg p-6 text-center hover:bg-white/12 transition-colors duration-200"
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
