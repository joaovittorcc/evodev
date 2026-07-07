import { contact } from '../config'

function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-4 py-12 border-t border-white/10 text-center text-gray-400 text-sm">
      <p>© 2026 {contact.studio} • {contact.name} • {contact.location}</p>
    </footer>
  )
}

export default Footer
