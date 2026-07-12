import { useEffect } from 'react'

function Modal({ isOpen, onClose, children }) {
  useEffect(() => {
    if (!isOpen) return

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
      {/* Fundo — deixa o site por trás visível e escurecido */}
      <div
        className="absolute inset-0 bg-black/80"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Painel */}
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full h-full sm:w-[94vw] sm:h-[92vh] max-w-6xl bg-white rounded-xl sm:rounded-2xl
          shadow-2xl overflow-hidden flex flex-col animate-[modalIn_0.25s_ease-out]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar demonstração"
          className="absolute top-3 right-3 z-10 flex items-center justify-center w-9 h-9 rounded-full
            bg-black/10 text-gray-700 hover:bg-black/20 transition-colors duration-200
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#378ADD]"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex-1 overflow-hidden">{children}</div>
      </div>
    </div>
  )
}

export default Modal
