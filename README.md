# 🚀 Java Enterprise Roadmap — Do Júnior ao Sênior

> Roadmap prático de projetos Full Stack Java inspirado em problemas reais de empresas, organizado para desenvolver habilidades exigidas em vagas de Desenvolvedor(a) Full Stack Java.

Este repositório foi criado para estudar engenharia de software aplicada, saindo de projetos simples até arquiteturas distribuídas com microsserviços, Kafka, Redis, testes, CI/CD e observabilidade.

O objetivo **não é criar telas bonitas**.  
O objetivo é criar sistemas funcionais, bem organizados, testáveis, documentados e próximos do que empresas esperam de um desenvolvedor.

---



---

## 🟢 Novo aqui? Comece por estes arquivos

Se você está começando do zero ou tem pouca experiência, **não comece abrindo direto os projetos**.

Leia nesta ordem:

1. [`COMECE_AQUI.md`](./COMECE_AQUI.md)
2. [`docs/INSTALACAO_AMBIENTE.md`](./docs/INSTALACAO_AMBIENTE.md)
3. [`docs/COMANDOS_ESSENCIAIS.md`](./docs/COMANDOS_ESSENCIAIS.md)
4. [`docs/GLOSSARIO_TECNICO.md`](./docs/GLOSSARIO_TECNICO.md)
5. [`docs/COMO_PESQUISAR.md`](./docs/COMO_PESQUISAR.md)
6. [`docs/COMO_ESTUDAR_CADA_PROJETO.md`](./docs/COMO_ESTUDAR_CADA_PROJETO.md)
7. [`docs/COMO_IMPLEMENTAR_UM_ENDPOINT.md`](./docs/COMO_IMPLEMENTAR_UM_ENDPOINT.md)
8. [`docs/PLANO_DE_ESTUDO_90_DIAS.md`](./docs/PLANO_DE_ESTUDO_90_DIAS.md)
9. [`docs/ERROS_COMUNS.md`](./docs/ERROS_COMUNS.md)

A ideia é que qualquer pessoa consiga entender:

- o que instalar;
- o que estudar antes;
- o que pesquisar;
- como criar o projeto;
- como dividir as tarefas;
- como saber se terminou;
- como documentar o aprendizado.


## 🎯 Objetivo do repositório

Este repositório existe para praticar, projeto por projeto, os conhecimentos exigidos em vagas Full Stack Java, como:

- Java moderno
- Spring Boot
- APIs REST
- Segurança com JWT
- Banco de dados relacional
- Docker
- Testes automatizados
- Kafka
- Microsserviços
- Redis
- Observabilidade
- CI/CD
- React com TypeScript
- Organização de código
- Documentação técnica
- Git e Pull Requests
- Arquitetura limpa
- DDD
- Event-driven architecture

---

## 🧠 Filosofia do projeto

Este roadmap não é uma coleção de clones visuais.

Aqui você deve evitar gastar tempo com:

- Layout bonito demais
- Animações
- Gradientes
- Telas premium
- Componentes visuais desnecessários

Você deve focar em:

- Regra de negócio
- Modelagem de dados
- Organização do backend
- Segurança
- Integração entre sistemas
- Testes
- Logs
- Métricas
- Documentação
- Decisões técnicas
- Evolução progressiva

Uma tela simples com tabela, formulário, loading, erro e paginação vale muito mais do que um layout bonito sem engenharia.

---

## 🧱 Estrutura do repositório

```txt
java-enterprise-roadmap/
├── README.md
├── CHANGELOG.md
├── LICENSE
├── .gitignore
├── .editorconfig
├── Makefile
├── docker-compose.yml
├── docs/
│   ├── ROADMAP_COMPLETO.md
│   ├── ORDEM_DE_ESTUDO.md
│   ├── PADRAO_DE_PROJETO.md
│   ├── CHECKLIST_TECNICO.md
│   ├── GIT_E_COMMITS.md
│   ├── FRONTEND_ESTRATEGIA.md
│   ├── ARQUITETURA_E_DOCUMENTACAO.md
│   └── O_QUE_VOU_APRENDER.md
├── templates/
│   ├── README_PROJETO_TEMPLATE.md
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── ADR_TEMPLATE.md
├── .github/
│   ├── workflows/
│   │   ├── backend-ci.yml
│   │   ├── frontend-ci.yml
│   │   └── docker-build.yml
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   ├── feature_request.md
│   │   └── study_task.md
│   └── pull_request_template.md
├── scripts/
│   ├── start-all.sh
│   ├── stop-all.sh
│   ├── reset-database.sh
│   └── run-tests.sh
├── postman/
│   └── collections/
├── diagrams/
│   ├── architecture/
│   ├── database/
│   └── event-flow/
├── apps/
│   └── web-admin/
│       ├── README.md
│       ├── src/
│       ├── package.json
│       └── Dockerfile
└── projects/
    ├── 01-crm-clientes/
    ├── 02-auth-jwt/
    ├── 03-file-storage/
    ├── 04-catalogo-produtos/
    ├── 05-sistema-pedidos/
    ├── 06-kafka-pedidos/
    ├── 07-notificacoes/
    ├── 08-api-gateway-microsservicos/
    ├── 09-dashboard-operacional/
    ├── 10-qualidade-testes/
    ├── 11-marketplace/
    ├── 12-chat-tempo-real/
    ├── 13-pagamentos-webhook/
    ├── 14-observabilidade/
    ├── 15-cache-redis/
    ├── 16-saas-multitenant/
    ├── 17-saga-outbox/
    ├── 18-workflow-engine/
    ├── 19-event-platform/
    └── 20-enterprise-platform/
```

---

## 🧩 Estratégia do frontend

Você **deve fazer frontend**, porque a vaga é Full Stack.  
Mas você **não precisa fazer um frontend bonito para cada projeto**.

A estratégia correta é criar um único frontend administrativo:

```txt
apps/web-admin/
```

Esse painel será usado para consumir os principais projetos:

- Autenticação
- Clientes
- Produtos
- Pedidos
- Dashboard
- Marketplace
- Chat
- SaaS

O frontend deve provar que você sabe:

- Criar rotas
- Fazer login
- Guardar token JWT
- Proteger rotas
- Chamar APIs
- Validar formulários
- Exibir loading
- Exibir erro
- Exibir estado vazio
- Criar tabelas
- Criar filtros
- Criar paginação
- Criar formulários
- Usar TypeScript
- Organizar componentes
- Testar fluxos básicos

Visual esperado:

```txt
Header
Sidebar
Tabela
Formulário
Botão
Filtro
Paginação
Mensagem de sucesso
Mensagem de erro
Modal simples
```

Nada de perder tempo com aparência.

---

## 🧭 Ordem recomendada

### Fase 1 — Backend base

1. CRM de Clientes
2. Autenticação JWT
3. Storage de Arquivos
4. Catálogo de Produtos
5. Sistema de Pedidos

Objetivo: dominar Java, Spring Boot, REST, banco, validação, segurança e transações.

---

### Fase 2 — Frontend administrativo

6. Criar `apps/web-admin`
7. Tela de login
8. Rotas protegidas
9. Tela de clientes
10. Tela de produtos
11. Tela de pedidos
12. Dashboard simples

Objetivo: provar conhecimento Full Stack com React + TypeScript.

---

### Fase 3 — Qualidade e empresa

13. Testes automatizados
14. CI/CD
15. Docker Compose
16. Postman collections
17. Documentação técnica

Objetivo: começar a trabalhar como em ambiente profissional.

---

### Fase 4 — Arquitetura moderna

18. Kafka
19. Notificações
20. API Gateway
21. Microsserviços
22. Redis
23. Observabilidade

Objetivo: aplicar conceitos de vaga sênior de forma progressiva.

---

### Fase 5 — Projetos avançados

24. Marketplace
25. Chat em tempo real
26. Pagamentos com webhook
27. SaaS multiempresa
28. Saga e Outbox
29. Workflow Engine
30. Plataforma final

Objetivo: consolidar arquitetura distribuída e engenharia de software.

---

## 📚 Projetos do roadmap

| Nº | Nível | Projeto | Foco |
|---:|-------|---------|------|
| 01 | Júnior | CRM de Clientes | CRUD, REST, JPA, validação |
| 02 | Júnior | Autenticação JWT | Security, JWT, roles |
| 03 | Júnior | Storage de Arquivos | Upload, download, segurança |
| 04 | Júnior | Catálogo de Produtos | Relacionamentos, filtros |
| 05 | Júnior | Sistema de Pedidos | Transações, estoque, status |
| 06 | Júnior+ | Kafka Pedidos | Producer, consumer, DLQ |
| 07 | Júnior+ | Notificações | Eventos, retry, histórico |
| 08 | Júnior+ | API Gateway | Microsserviços, gateway |
| 09 | Júnior+ | Dashboard Operacional | SQL, métricas, relatórios |
| 10 | Júnior+ | Qualidade e Testes | JUnit, Mockito, Testcontainers |
| 11 | Pleno | Marketplace | DDD, domínio complexo |
| 12 | Pleno | Chat em Tempo Real | WebSocket, STOMP |
| 13 | Pleno | Pagamentos com Webhook | Idempotência, integração |
| 14 | Pleno | Observabilidade | Logs, métricas, Grafana |
| 15 | Pleno | Cache Redis | Performance, TTL, invalidação |
| 16 | Sênior | SaaS Multiempresa | Multi-tenancy, RBAC |
| 17 | Sênior | Saga e Outbox | Consistência eventual |
| 18 | Sênior | Workflow Engine | Motor de regras |
| 19 | Sênior | Event Platform | Alta escala, eventos |
| 20 | Sênior | Enterprise Platform | Arquitetura completa |

---

## ✅ Checklist de qualidade por projeto

Cada projeto deve ter:

- [ ] README próprio
- [ ] Contexto de negócio
- [ ] Objetivo
- [ ] Requisitos funcionais
- [ ] Requisitos não funcionais
- [ ] Regras de negócio
- [ ] Casos de borda
- [ ] Endpoints documentados
- [ ] Modelo de banco documentado
- [ ] Decisões técnicas documentadas
- [ ] Backend com camadas separadas
- [ ] DTOs
- [ ] Validações
- [ ] Tratamento global de erros
- [ ] Testes unitários
- [ ] Testes de integração
- [ ] Docker Compose
- [ ] `.env.example`
- [ ] Collection Postman
- [ ] `aprendizados.md`
- [ ] Commits organizados

Projetos com frontend também devem ter:

- [ ] Tela simples
- [ ] Rotas
- [ ] Formulários
- [ ] Validação
- [ ] Loading
- [ ] Error state
- [ ] Empty state
- [ ] Paginação
- [ ] Filtros
- [ ] Consumo de API
- [ ] Autenticação JWT
- [ ] Rotas protegidas
- [ ] Teste E2E básico

---

## 🧪 Stack principal

### Backend

- Java 21
- Spring Boot
- Spring Web
- Spring Security
- Spring Data JPA
- Spring Validation
- Spring Cloud Gateway
- Spring Boot Actuator

### Frontend

- React
- TypeScript
- Vite
- React Router
- TanStack Query
- React Hook Form
- Zod
- Axios ou Fetch
- CSS simples
- Vitest
- Cypress

### Banco e infraestrutura

- PostgreSQL
- Redis
- Apache Kafka
- Docker
- Docker Compose

### Testes

- JUnit
- Mockito
- MockMvc
- Testcontainers
- Vitest
- Cypress

### Observabilidade

- Prometheus
- Grafana
- ELK ou Loki
- Micrometer
- Correlation ID

### CI/CD

- GitHub Actions
- Build
- Testes
- Docker build

---

## 🧠 O que este repositório demonstra para recrutadores

Este repositório demonstra que você praticou:

- Desenvolvimento backend com Java e Spring Boot
- Desenvolvimento frontend com React e TypeScript
- Integração frontend-backend
- Autenticação e autorização
- Modelagem de banco
- Testes automatizados
- Dockerização
- Git e versionamento
- CI/CD
- Microsserviços
- Mensageria com Kafka
- Cache com Redis
- Logs e métricas
- Documentação técnica
- Arquitetura de software
- Evolução de projeto real

---

## 🚀 Como começar

```bash
git clone https://github.com/SEU_USUARIO/java-enterprise-roadmap.git
cd java-enterprise-roadmap
```

Para iniciar a infraestrutura base:

```bash
make start
```

Para rodar testes:

```bash
make test
```

Para parar os containers:

```bash
make stop
```

---

## 🌱 Estratégia de branches

Use uma branch por entrega:

```bash
git checkout -b feature/01-crm-backend
git checkout -b feature/02-auth-backend
git checkout -b feature/web-admin-auth
git checkout -b feature/06-kafka-orders
```

Commits bons:

```bash
feat(customer): create customer entity and repository
feat(customer): add customer registration endpoint
test(customer): add service validation tests
docs(customer): document business rules
```

Evite:

```bash
git commit -m "teste"
git commit -m "arrumei"
git commit -m "final"
```

---

## 🏁 Resultado esperado

Ao concluir este roadmap, você terá um portfólio técnico que mostra evolução real:

1. CRUD com regras de negócio
2. Autenticação e segurança
3. Upload de arquivos
4. Produtos e pedidos
5. Frontend funcional
6. Testes automatizados
7. Kafka
8. Microsserviços
9. Redis
10. Observabilidade
11. Arquitetura distribuída
12. Plataforma completa

Este repositório deve contar uma história:

> Comecei com sistemas simples, evoluí para aplicações Full Stack e depois implementei conceitos usados em empresas com arquitetura moderna.
