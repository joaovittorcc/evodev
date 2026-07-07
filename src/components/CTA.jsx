function CTA() {
  const whatsappUrl = "https://wa.me/5562996442988?text=Olá%20João!%20Gostaria%20de%20conversar%20sobre%20um%20projeto.";
  
  return (
    <section className="max-w-4xl mx-auto py-20 px-4 sm:py-32">
      <div className="bg-white rounded-xl p-12 sm:p-16 shadow-2xl text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#042C53] mb-4">
          Pronto para começar?
        </h2>
        
        <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
          Entre em contato e vamos transformar sua ideia em realidade
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#378ADD] hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            <span>📱</span>
            WhatsApp: (62) 99644-2988
          </a>
          
          <a
            href="mailto:joaovittorcast68@gmail.com"
            className="inline-flex items-center justify-center gap-2 border-2 border-[#378ADD] text-[#378ADD] hover:bg-[#378ADD] hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            <span>✉️</span>
            joaovittorcast68@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}

export default CTA
