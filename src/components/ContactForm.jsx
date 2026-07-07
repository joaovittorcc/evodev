import { useState } from 'react'
import { web3formsKey } from '../config'

const inputClass =
  'w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 placeholder-gray-400 ' +
  'outline-none transition-colors duration-200 ' +
  'focus:border-[#378ADD] focus:ring-2 focus:ring-[#378ADD]/30'

function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus('sending')

    const formData = new FormData(event.target)
    formData.append('access_key', web3formsKey)
    formData.append('subject', 'Novo contato pelo site Evodev')
    formData.append('from_name', 'Site Evodev')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()
      if (data.success) {
        setStatus('success')
        event.target.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="text-center py-8">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#378ADD]/10">
          <svg className="h-7 w-7 text-[#378ADD]" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-[#042C53] mb-2">Mensagem enviada!</h3>
        <p className="text-gray-600 text-sm mb-6">
          Obrigado pelo contato. Retorno pra você o mais rápido possível.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="text-sm font-semibold text-[#378ADD] hover:underline"
        >
          Enviar outra mensagem
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
      {/* Honeypot anti-spam (invisível para humanos) */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input name="name" type="text" required placeholder="Seu nome" className={inputClass} />
        <input name="email" type="email" required placeholder="Seu e-mail" className={inputClass} />
      </div>

      <textarea
        name="message"
        required
        rows={4}
        placeholder="Conte um pouco sobre o seu projeto"
        className={`${inputClass} resize-none`}
      />

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full bg-[#378ADD] text-white px-6 py-3 rounded-lg font-semibold
          transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]
          hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(55,138,221,0.45)]
          active:translate-y-0 active:scale-[0.99]
          disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#378ADD] focus-visible:ring-offset-2"
      >
        {status === 'sending' ? 'Enviando...' : 'Enviar mensagem'}
      </button>

      {status === 'error' && (
        <p className="text-sm text-red-500 text-center">
          Não consegui enviar agora. Tente novamente ou fale pelo WhatsApp abaixo.
        </p>
      )}
    </form>
  )
}

export default ContactForm
