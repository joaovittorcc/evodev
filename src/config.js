// Dados de contato centralizados — altere aqui e reflete em todo o site.
export const contact = {
  name: 'João Vittor Coelho Castro',
  studio: 'Evodev Studio',
  location: 'Goiás',
  email: 'joaovittorcast68@gmail.com',
  phoneDisplay: '(62) 99644-1988',
  whatsappNumber: '5562996441988',
}

// Monta um link de WhatsApp com mensagem personalizada.
export const waLink = (text = 'Olá João! Gostaria de conversar sobre um projeto.') =>
  `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`

export const whatsappUrl = waLink()

export const mailtoUrl = `mailto:${contact.email}`

// Chave do Web3Forms (grátis em https://web3forms.com — cadastre seu e-mail e cole a Access Key aqui).
export const web3formsKey = 'COLE_SUA_ACCESS_KEY_AQUI'
