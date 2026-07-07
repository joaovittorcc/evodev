import { whatsappUrl } from '../config'

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#processo', label: 'Processo' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#stack', label: 'Stack' },
  { href: '#contato', label: 'Contato' },
]

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#042C53]/70 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto flex h-16 items-center justify-between px-4">
        <a href="#topo" className="text-white font-bold tracking-wide">
          Evodev
        </a>

        <div className="hidden sm:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/80 transition-colors duration-200 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-[#378ADD] px-4 py-2 text-sm font-semibold text-white
            transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-600"
        >
          Fale comigo
        </a>
      </nav>
    </header>
  )
}

export default Nav
