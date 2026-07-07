# Evodev Studio - Portfolio Website

Portfolio profissional desenvolvido com React, Tailwind CSS e Vite.

## 🚀 Setup Local

### Pré-requisitos
- Node.js 16+ instalado

### Instalação

```bash
# Clonar o repositório
git clone <seu-repo>
cd evodev-portfolio

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev
```

Acesse `http://localhost:5173` no seu navegador.

## 🏗️ Build para Produção

```bash
npm run build
npm run preview
```

## 🌐 Deploy no Vercel (RECOMENDADO)

### Opção 1: Via GitHub (Automático)

1. **Criar conta no GitHub** (se não tiver): github.com
2. **Criar novo repositório privado** chamado `evodev-portfolio`
3. **Fazer push do código**:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/seu-usuario/evodev-portfolio.git
git push -u origin main
```

4. **Acessar Vercel**: vercel.com
5. **Fazer login com GitHub**
6. **Clicar em "New Project"**
7. **Selecionar o repositório `evodev-portfolio`**
8. **Clicar em "Deploy"**

Pronto! Seu site estará online em minutos 🎉

### Opção 2: Deploy Manual (Rápido)

1. Acessar vercel.com
2. Fazer login
3. Clicar em "Upload Project"
4. Selecionar a pasta `evodev-portfolio`
5. Clicar em "Deploy"

## 📝 Customizações

### Mudar Cores
Editar em `src/App.jsx` e `src/components/Hero.jsx`:
- `bg-gradient-to-br from-[#042C53] to-[#0C447C]` = fundo azul
- `bg-[#378ADD]` = azul primário
- `text-[#042C53]` = azul escuro

### Editar Serviços
Abrir `src/components/Services.jsx` e ajustar o array `services`:
```javascript
const services = [
  {
    title: 'Seu Serviço',
    description: 'Descrição aqui',
    price: 'R$ XXX',
    deadline: 'X dias',
    note: 'Anotação',
    icon: '🎯'
  },
  // ... mais serviços
]
```

### Alterar Contato
Buscar por:
- `5562996442988` (WhatsApp)
- `joaovittorcast68@gmail.com` (Email)

E substituir pelos seus dados.

## 📱 Responsividade

O site é totalmente responsivo:
- ✅ Mobile (até 640px)
- ✅ Tablet (640px a 1024px)
- ✅ Desktop (1024px+)

## 🔧 Estrutura do Projeto

```
evodev-portfolio/
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── TechStack.jsx
│   │   ├── CTA.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 💡 Dicas

1. **Links nas propostas**: Use a URL do Vercel (ex: `https://evodev.vercel.app`)
2. **Atualizações**: Qualquer commit no GitHub atualiza automaticamente o site
3. **Domínio customizado**: Vercel oferece opção de adicionar domínio próprio
4. **Analytics**: Configure Google Analytics adicionando script no `index.html`

## 🎨 Tecnologias

- React 18
- Vite
- Tailwind CSS
- JavaScript (ES6+)

## 📞 Suporte

Para dúvidas no deploy ou customizações, consulte:
- Docs Vercel: vercel.com/docs
- Docs Tailwind: tailwindcss.com/docs
- Docs Vite: vitejs.dev/guide

---

**Desenvolvido com ❤️ para Evodev Studio**
