import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'

const faqs = [
  {
    question: 'Quais são as formas de pagamento?',
    answer:
      'Aceito Pix e transferência, com parcelamento combinado. Normalmente 50% para iniciar o projeto e 50% na entrega.',
  },
  {
    question: 'O que eu preciso te enviar para começar?',
    answer:
      'Textos, logo e imagens que você já tiver, além de referências de sites que gosta. Se ainda não tem tudo pronto, eu te oriento no que falta.',
  },
  {
    question: 'Quantas revisões estão incluídas?',
    answer:
      'Cada projeto inclui rodadas de ajustes até ficar do seu jeito, dentro do escopo que combinamos na proposta.',
  },
  {
    question: 'Em quanto tempo o site fica pronto?',
    answer:
      'Depende do tipo: landing page em 5-7 dias, catálogo em 7-10 e e-commerce em 14-20. O prazo exato do seu projeto vai na proposta.',
  },
  {
    question: 'E se eu não gostar do resultado?',
    answer:
      'Você acompanha o desenvolvimento e aprova o caminho antes da entrega final, então não tem surpresa. Meu objetivo é você satisfeito com o site.',
  },
  {
    question: 'O site fica no meu nome e domínio?',
    answer:
      'Sim. O site e o domínio são seus, sem amarras. Se quiser, ainda cuido da hospedagem e das configurações pra você.',
  },
]

function FaqItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 text-left px-6 py-5
          transition-colors duration-200 hover:bg-gray-50"
      >
        <span className="text-base font-semibold text-[#042C53]">{question}</span>
        <svg
          className={`w-5 h-5 flex-shrink-0 text-[#378ADD] transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  )
}

function FAQ() {
  const ref = useReveal()
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section ref={ref} id="faq" className="reveal scroll-mt-20 max-w-3xl mx-auto py-14 px-4 sm:py-32">
      <h2 className="text-4xl sm:text-5xl font-bold text-white text-center mb-4">
        Perguntas frequentes
      </h2>

      <p className="text-white/70 text-center max-w-2xl mx-auto mb-10 sm:mb-16 leading-relaxed">
        As dúvidas mais comuns antes de começar um projeto.
      </p>

      <div className="flex flex-col gap-4">
        {faqs.map((faq, index) => (
          <FaqItem
            key={faq.question}
            {...faq}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>
    </section>
  )
}

export default FAQ
