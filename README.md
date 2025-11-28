# 🎨 Meliuz Ad Generator

Gerador automático de anúncios para Black Friday usando IA do Google Gemini. Carregue uma imagem de produto ou logo e deixe a IA criar um anúncio profissional e atrativo!

## ✨ Features

- 🤖 **Geração com IA**: Usa Google Gemini 2.5 Flash para criar slogans, CTAs e escolher cores
- 🎭 **4 Templates**: Moderno, Minimalista, Neon e Vintage
- ✏️ **Edição Inline**: Clique nos textos para editar slogan, desconto e CTA
- 📦 **Export GIF**: Exporte seus anúncios como GIF animado
- 📚 **Histórico Inteligente**: Salva automaticamente com sistema de favoritos
- 🎉 **Animações**: Confetti celebration, skeleton loading e transições suaves
- 🔔 **Toast Notifications**: Feedback visual para todas as ações
- 📱 **Responsivo**: Funciona perfeitamente em desktop e mobile

## 🚀 Tecnologias

- **React 18** + **TypeScript**
- **Vite** - Build ultra rápido
- **Tailwind CSS** - Estilização utilitária
- **Framer Motion** - Animações fluidas
- **Google Gemini AI** - Geração de conteúdo
- **Canvas Confetti** - Efeitos de celebração
- **Lucide React** - Ícones modernos

## 📋 Pré-requisitos

- Node.js 18+ 
- Chave de API do Google Gemini ([obtenha aqui](https://aistudio.google.com/app/apikey))

## 🛠️ Instalação

```bash
# Clone o repositório
git clone <repo-url>
cd meliuz-ad-generator

# Instale as dependências
npm install

# Configure a API Key
echo "VITE_GEMINI_API_KEY=sua_chave_aqui" > .env

# Inicie o servidor de desenvolvimento
npm run dev
```

## 🎯 Como Usar

1. **Upload da Imagem**: Clique na área de upload e selecione um logo ou imagem de produto
2. **Escolha o Template**: Selecione entre Moderno, Minimalista, Neon ou Vintage
3. **Gere o Anúncio**: Clique em "Gerar Anúncio com IA" e aguarde a mágica acontecer 🎉
4. **Edite (Opcional)**: Clique em qualquer texto do preview para personalizar
5. **Exporte**: Baixe como GIF animado para usar nas redes sociais
6. **Favorite**: Marque seus melhores anúncios com estrela no histórico

## 🎨 Templates Disponíveis

- **✨ Moderno**: Gradientes vibrantes e animações dinâmicas
- **🎯 Minimalista**: Design limpo e elegante em preto e branco
- **⚡ Neon**: Estilo futurista com efeitos de brilho neon
- **📜 Vintage**: Visual retrô com texturas e bordas decorativas

## 📦 Build para Produção

```bash
npm run build
npm run preview
```

## 🚀 Deploy

O projeto está configurado para deploy automático na Vercel:

```bash
# Deploy via Vercel CLI
vercel

# Ou conecte seu repositório GitHub à Vercel
```

Não esqueça de adicionar a variável de ambiente `VITE_GEMINI_API_KEY` nas configurações do projeto na Vercel!

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
