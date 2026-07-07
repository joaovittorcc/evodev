// Dados de contato centralizados — altere aqui e reflete em todo o site.
export const contact = {
  name: 'João Vittor Coelho Castro',
  studio: 'Evodev Studio',
  location: 'Pires do Rio, GO',
  email: 'joaovittorcast68@gmail.com',
  phoneDisplay: '(62) 99644-1988',
  whatsappNumber: '5562996441988',
}

export const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
  'Olá João! Gostaria de conversar sobre um projeto.'
)}`

export const mailtoUrl = `mailto:${contact.email}`
