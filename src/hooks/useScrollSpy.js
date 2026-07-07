import { useState, useEffect } from 'react'

// Retorna o id da seção atualmente em foco, com base na posição de rolagem.
export function useScrollSpy(ids, offset = 80) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const handler = () => {
      const scrollPos = window.scrollY + offset + 1
      let current = ids[0]

      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY
        if (top <= scrollPos) current = id
      }

      // Perto do fim da página, força a última seção.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        current = ids[ids.length - 1]
      }

      setActive(current)
    }

    handler()
    window.addEventListener('scroll', handler, { passive: true })
    window.addEventListener('resize', handler)
    return () => {
      window.removeEventListener('scroll', handler)
      window.removeEventListener('resize', handler)
    }
  }, [ids, offset])

  return active
}
