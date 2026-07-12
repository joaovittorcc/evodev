import { useEffect } from 'react'
import { createPortal } from 'react-dom'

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

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
      {/* Fundo — deixa o site por trás visível e escurecido */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Painel */}
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-[75vw] h-[75vh] bg-white rounded-xl sm:rounded-2xl
          shadow-2xl overflow-hidden flex flex-col animate-[modalIn_0.25s_ease-out]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar demonstração"
          className="absolute top-3 right-3 z-50 flex items-center justify-center w-10 h-10 rounded-full
            bg-white/90 text-gray-800 hover:bg-white transition-all duration-200 shadow-md border border-gray-200
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#378ADD] hover:scale-105 active:scale-95"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex-1 overflow-hidden">{children}</div>
      </div>
    </div>,
    document.body
  )
}

export default Modal

