import { useState } from 'react'
import { whatsappUrl } from '../config'
import { useScrollSpy } from '../hooks/useScrollSpy'

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#processo', label: 'Processo' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#stack', label: 'Stack' },
  { href: '#contato', label: 'Contato' },
]

const sectionIds = links.map((link) => link.href.slice(1))

function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const active = useScrollSpy(sectionIds)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#042C53]/70 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto flex h-16 items-center justify-between px-4">
        <a href="#topo" onClick={close} className="text-white font-bold tracking-wide">
          Evodev
        </a>

        {/* Links — desktop */}
        <div className="hidden sm:flex items-center gap-8">
          {links.map((link) => {
            const isActive = active === link.href.slice(1)
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative text-sm transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 right-0 h-0.5 rounded bg-[#378ADD] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            )
          })}
        </div>

        {/* CTA — desktop */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-block rounded-lg bg-[#378ADD] px-4 py-2 text-sm font-semibold text-white
            transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-600"
        >
          Fale comigo
        </a>

        {/* Hambúrguer — mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          className="sm:hidden flex items-center justify-center w-10 h-10 -mr-2 text-white
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#378ADD] rounded-lg"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Painel — mobile */}
      {open && (
        <div className="sm:hidden border-t border-white/10 bg-[#042C53]/95 backdrop-blur-md px-4 py-4">
          <div className="flex flex-col">
            {links.map((link) => {
              const isActive = active === link.href.slice(1)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  aria-current={isActive ? 'true' : undefined}
                  className={`py-3 transition-colors duration-200 ${
                    isActive ? 'text-white font-medium' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="mt-3 text-center rounded-lg bg-[#378ADD] px-4 py-3 text-sm font-semibold text-white
                transition-colors duration-200 hover:bg-blue-600"
            >
              Fale comigo
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Nav
