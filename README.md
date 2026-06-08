# SI · Frontend (Interface Web)

Interface web do CRM imobiliário da **SI - Soluções Imobiliárias**. Onde o corretor
faz login, gerencia os **leads em um Kanban**, navega pelo **portfólio de imóveis**
e conversa com o **assistente de IA**.

Parte de um sistema de 3 serviços:

| Serviço | Repositório | Stack |
|---|---|---|
| Backend | `si-backend` | NestJS + Prisma + PostgreSQL |
| **Frontend (este)** | `si-frontend` | Next.js |
| Microsserviço de IA | `si-ai-service` | FastAPI + Groq |

---

## ✨ Funcionalidades

- 🔐 **Autenticação** (login/cadastro) com JWT
- 🗂️ **Kanban de leads** com **drag-and-drop** entre os estágios do funil
- ➕ CRUD de leads (criar, editar, mover, excluir) com imóvel de interesse
- 🏠 **Listagem de imóveis** com filtros (tipo, finalidade, busca textual)
- 📊 Métricas do funil (total, ganhos, conversão, pipeline)
- 💬 **Widget de chat** flutuante conectado ao assistente de IA

---

## 🧰 Tecnologias e versões

- **Node.js** 20+ (recomendado 22)
- **Next.js** 16 (App Router)
- **React** 19
- **Tailwind CSS** 4
- **TypeScript** 5

## 📦 Requisitos

- Node.js 20+ e npm 9+
- O **backend** rodando (por padrão em `http://localhost:3001/api`)

---

## ▶️ Como executar localmente

```bash
# 1. Instale as dependências
npm install

# 2. Configure a URL da API
cp .env.example .env.local
#   NEXT_PUBLIC_API_URL=http://localhost:3001/api

# 3. Suba em modo dev
npm run dev
```

Aplicação em **http://localhost:3000**.

> Para produção: `npm run build && npm start` (gera saída `standalone`, usada na
> imagem Docker).

**Login de demonstração:** `demo@si.com` / `123456` (após semear o backend).

---

## 🔐 Variáveis de ambiente

| Variável | Descrição | Exemplo |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | URL base da API do backend (lida no navegador) | `http://localhost:3001/api` |

> Por ser `NEXT_PUBLIC_*`, é embutida em tempo de build. Na imagem Docker, é
> passada como `build arg`.

---

## 🗂️ Estrutura

```
src/
├── app/
│   ├── login/ · register/        # páginas públicas
│   ├── (app)/                    # rotas protegidas (guard de auth)
│   │   ├── board/                # Kanban de leads
│   │   └── properties/           # portfólio de imóveis
│   └── layout.tsx                # AuthProvider + fontes
├── components/                   # Navbar, KanbanBoard, LeadCard, LeadModal, ChatWidget…
└── lib/
    ├── api.ts                    # cliente HTTP (fetch + JWT)
    ├── auth-context.tsx          # contexto de autenticação
    └── types.ts                  # tipos e rótulos
```

---

## 🔗 Integração entre os serviços

O frontend conversa **apenas com o backend** (REST), enviando o JWT no header
`Authorization`. O chat também passa pelo backend, que injeta o contexto e
encaminha para a IA.

```
Frontend (Next.js :3000)
   │  fetch + Bearer JWT
   ▼
Backend (NestJS :3001/api) ──► PostgreSQL
   │
   └──► Microsserviço de IA (FastAPI :8000) ──► Groq/Llama 3
```

---

## 🐳 Rodando os 3 serviços juntos

Veja o `docker-compose.yml` na orquestração (repositório `si-backend`): um único
`docker compose up --build` sobe banco + backend + IA + frontend.
