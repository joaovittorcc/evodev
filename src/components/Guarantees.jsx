const guarantees = [
  { title: 'Código é seu', description: 'Sem amarras — o projeto e o domínio ficam no seu nome.' },
  { title: 'Revisões incluídas', description: 'Ajustes durante o desenvolvimento até ficar do seu jeito.' },
  { title: 'Suporte pós-entrega', description: 'Fico disponível depois do site no ar para dúvidas e ajustes.' },
]

function CheckIcon() {
  return (
    <svg className="w-5 h-5 flex-shrink-0 text-[#378ADD]" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}

function Guarantees() {
  return (
    <section className="max-w-6xl mx-auto px-4 pb-14 sm:pb-20">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {guarantees.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-3 bg-white/[0.05] border border-white/10 rounded-xl p-5"
          >
            <CheckIcon />
            <div>
              <div className="text-white font-semibold text-sm mb-1">{item.title}</div>
              <div className="text-white/70 text-xs leading-relaxed">{item.description}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Guarantees
