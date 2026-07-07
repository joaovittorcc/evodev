function Hero() {
  const whatsappUrl = "https://wa.me/5562996442988?text=Olá%20João!%20Gostaria%20de%20conversar%20sobre%20um%20projeto.";
  
  return (
    <section className="max-w-6xl mx-auto text-center py-20 px-4 sm:py-32">
      <div className="text-white">
        <div className="text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4 opacity-80">
          Evodev Studio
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
          className="inline-block bg-[#378ADD] hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold text-base transition-colors duration-200"
        >
          Iniciar Projeto
        </a>
      </div>
    </section>
  )
}

export default Hero
