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

- 📊 **Dashboard** com gráficos (recharts): KPIs, funil, origem dos leads e
  evolução mensal (leads criados + receita ganha)
- 🔐 **Autenticação** (login/cadastro) com JWT
- 🗂️ **Kanban de leads** com **drag-and-drop** entre etapas + **visão em lista** (toggle)
- 🔀 **Múltiplos pipelines** com seletor e **gerenciador de etapas** (criar, renomear,
  reordenar, recolorir, probabilidade, rotting) em Configurações
- ✅ **Atividades & Tarefas** por negócio (timeline no card) + **Agenda** com tarefas
  atrasadas/hoje/próximas; contador de tarefas e badge de "parado" no card
- 🕒 **Histórico** do negócio (audit log) · 🤝 **imóveis recomendados** pelo orçamento
  · 👥 **Equipe** (lista de membros + admin adiciona corretor)
- 🔔 **Notificações** (sino com contador) · 📥 **importação de leads via CSV**
  · ⚡ **Automações** (gatilho → ação: criar tarefa ou notificar)
- ➕ CRUD de negócios em **formulário com abas** (Contato / Negócio / Notas):
  empresa, prioridade, orçamento, previsão de fechamento, **tags**, imóvel
- 🏠 **Listagem de imóveis** com filtros (tipo, finalidade, preço, busca)
- 📊 Métricas do funil (total, ganhos, conversão, pipeline)
- 💬 **Widget de chat** flutuante conectado ao assistente de IA

---

## 🧰 Tecnologias e versões

- **Node.js** 20+ (recomendado 22)
- **Next.js** 16 (App Router) · **React** 19 · **TypeScript** 5
- **Tailwind CSS** 4 (design system próprio)
- **TanStack Query** 5 — orquestração de requisições (cache, mutations otimistas)
- **Framer Motion** 12 — animações e micro-interações
- **Recharts** 3 — gráficos do dashboard
- **sonner** — toasts de feedback
- **@dnd-kit** — drag-and-drop do Kanban (acessível)
- **lucide-react** — ícones
- **Storybook** 9 (builder Vite) — documentação dos componentes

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

### 👤 Login de demonstração

Após semear o backend (`npm run db:seed`), use:

| E-mail | Senha |
|---|---|
| `demo@si.com` | `123456` |

> Por segurança, **a interface não exibe nem pré-preenche** essas credenciais —
> elas existem apenas no seed de demonstração e estão documentadas aqui.

---

## 🔐 Variáveis de ambiente

| Variável | Descrição | Exemplo |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | URL base da API do backend (lida no navegador) | `http://localhost:3001/api` |

> Por ser `NEXT_PUBLIC_*`, é embutida em tempo de build. Na imagem Docker, é
> passada como `build arg`.

---

## 🗂️ Arquitetura (feature-based)

Cada domínio é uma **feature** autocontida (`api/`, `components/`, `hooks/`,
`types`). O que é genérico vive em `shared/`. As rotas em `app/` apenas compõem
as features.

```
src/
├── app/                          # rotas Next (finas) + providers
│   ├── login/ · register/        # páginas públicas
│   ├── (app)/board · properties  # rotas protegidas (guard de auth)
│   └── providers.tsx             # QueryClientProvider + AuthProvider
├── features/
│   ├── auth/                     # login/cadastro, sessão (hooks TanStack)
│   ├── analytics/                # dashboard, gráficos (recharts)
│   ├── pipelines/                # pipelines/etapas, gerenciador (Configurações)
│   ├── activities/               # atividades/tarefas, timeline, agenda
│   ├── leads/                    # Kanban, lista, cards, modal em abas, stats
│   ├── properties/               # grid, filtros, card com imagem
│   └── chat/                     # widget animado + useChat
│       └── {api,components,hooks,types}
└── shared/
    ├── ui/                       # design system (Button, Input, Badge, Modal…)
    ├── api/                      # cliente HTTP, query-keys
    ├── components/               # AppShell (sidebar)
    └── lib/                      # cn(), formatadores
```

**Decisões de arquitetura**
- **TanStack Query** centraliza o estado de servidor: `useQuery` para leitura e
  `useMutation` com **atualização otimista** (ex.: mover card no Kanban reflete
  instantâneo e faz rollback em erro).
- **Design system** próprio em `shared/ui`, documentado no Storybook.
- **@dnd-kit + Framer Motion** no Kanban para drag acessível e fluido.

---

## 📕 Storybook

Documentação interativa dos componentes do design system.

```bash
npm run storybook        # dev em http://localhost:6006
npm run build-storybook  # build estático em storybook-static/
```

Stories cobrem Button, Input, Select, Badge, Avatar, Card, Skeleton, EmptyState,
TagsInput, Modal, LeadCard e PropertyCard.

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
