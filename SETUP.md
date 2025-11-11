# 🎯 Acolhimento IA - Guia de Setup

## 📋 Requisitos

- **Node.js** 18+ 
- **pnpm** (gerenciador de pacotes)

## 🚀 Instalação e Execução

### 1. Descompacte o arquivo ZIP

```bash
unzip acolhimento-ia.zip
cd kanban-react-portfolio
```

### 2. Instale as dependências

```bash
pnpm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```bash
VITE_OPENAI_API_KEY=sua_chave_openai_aqui
```

**Como obter a chave OpenAI:**
1. Acesse https://platform.openai.com/api-keys
2. Crie uma nova chave de API
3. Cole a chave no arquivo `.env.local`

### 4. Inicie o servidor de desenvolvimento

```bash
pnpm run dev
```

O projeto estará disponível em: **http://localhost:3000**

## 📱 Funcionalidades

✅ **Autenticação** - Login com nome de usuário  
✅ **Chat com IA** - Psicóloga cristã com respostas empáticas  
✅ **Versículo do Dia** - Versículos bíblicos personalizados  
✅ **Reflexão Diária** - Reflexões espirituais  
✅ **Versículos Favoritos** - Salve seus versículos preferidos  
✅ **Notificações Push** - Lembretes diários  
✅ **Histórico de Conversas** - Acesse conversas anteriores  
✅ **Design Responsivo** - Funciona em todos os dispositivos  

## 🎨 Design

- **Tema**: Azul e Verde (Esperança e Paz)
- **Componentes**: shadcn/ui
- **Styling**: Tailwind CSS
- **Ícones**: lucide-react

## 📁 Estrutura do Projeto

```
kanban-react-portfolio/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.tsx          # Página de login
│   │   │   ├── Chat.tsx           # Interface de chat
│   │   │   ├── Dashboard.tsx      # Dashboard principal
│   │   │   └── NotFound.tsx       # Página 404
│   │   ├── contexts/
│   │   │   ├── ChatContext.tsx    # Gerenciamento de conversas
│   │   │   ├── AppContext.tsx     # Contexto global
│   │   │   └── ThemeContext.tsx   # Tema da aplicação
│   │   ├── components/
│   │   │   └── ui/                # Componentes shadcn/ui
│   │   ├── hooks/
│   │   │   ├── useNotifications.ts # Hook de notificações
│   │   │   └── useMobile.tsx      # Detecção de mobile
│   │   ├── App.tsx                # Componente principal
│   │   └── main.tsx               # Entrada da aplicação
│   ├── index.html
│   └── public/
├── package.json
├── vite.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
pnpm run dev

# Build para produção
pnpm run build

# Preview do build
pnpm run preview

# Linting
pnpm run lint
```

## 🌐 Deploy

### Opção 1: Netlify (Recomendado)

1. Faça push do projeto para GitHub
2. Acesse https://netlify.com
3. Conecte seu repositório GitHub
4. Configure as variáveis de ambiente (VITE_OPENAI_API_KEY)
5. Deploy automático!

### Opção 2: Vercel

1. Instale o Vercel CLI: `npm i -g vercel`
2. Execute: `vercel`
3. Configure as variáveis de ambiente
4. Deploy concluído!

## 🔐 Segurança

⚠️ **IMPORTANTE**: Nunca compartilhe sua chave OpenAI publicamente!

- Use variáveis de ambiente (`.env.local`)
- Adicione `.env.local` ao `.gitignore`
- Regenere a chave se ela for exposta

## 📞 Suporte

Para dúvidas ou problemas:
- Visite: https://ricardoamorim.netlify.app/
- Documentação OpenAI: https://platform.openai.com/docs

## 📄 Licença

Desenvolvido por Ricardo Amorim Web

---

**Versão**: 1.0.0  
**Última atualização**: Novembro 2025
