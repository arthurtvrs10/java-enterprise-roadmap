# 🚀 Full Stack Enterprise Roadmap

> Um único repositório para estudar projetos de empresa em duas trilhas: **Java + Spring Boot** e **Node.js + NestJS**.

Este repositório foi criado para quem quer aprender desenvolvimento Full Stack de forma prática, construindo sistemas reais, documentados e organizados.

A ideia é manter tudo no mesmo GitHub, mas separado por trilhas.

---

## Estrutura principal

```txt
fullstack-enterprise-roadmap/
├── README.md
├── COMECE_AQUI.md
├── docs/
├── apps/
│   └── web-admin/
├── tracks/
│   ├── java-springboot/
│   │   ├── README.md
│   │   ├── docs/
│   │   └── projects/
│   └── node-nestjs/
│       ├── README.md
│       ├── docs/
│       └── projects/
├── templates/
├── diagrams/
├── postman/
├── scripts/
└── .github/
```

---

## Como escolher a trilha?

### Java + Spring Boot

Escolha esta trilha se você quer focar em vagas com:

- Java
- Spring Boot
- Spring Security
- JPA/Hibernate
- PostgreSQL
- Kafka
- Microsserviços corporativos
- Bancos, fintechs e grandes empresas

### Node.js + NestJS

Escolha esta trilha se você quer focar em vagas com:

- Node.js
- TypeScript
- NestJS
- Prisma ou TypeORM
- PostgreSQL
- Redis
- BullMQ
- Kafka
- APIs modernas e startups

---

## Posso fazer as duas?

Sim, mas não ao mesmo tempo.

Ordem recomendada:

```txt
1. Escolha uma trilha principal.
2. Faça os projetos 01 a 05 dessa trilha.
3. Crie o frontend compartilhado em apps/web-admin.
4. Faça testes e Docker.
5. Depois compare com a outra trilha.
```

Exemplo:

```txt
Java primeiro:
01 CRM Java
02 Auth Java
04 Produtos Java
05 Pedidos Java
web-admin
Depois: refazer 01 CRM em NestJS

Node primeiro:
01 CRM NestJS
02 Auth NestJS
04 Produtos NestJS
05 Pedidos NestJS
web-admin
Depois: refazer 01 CRM em Java
```

---

## Frontend compartilhado

O frontend fica em:

```txt
apps/web-admin/
```

Ele será usado para consumir APIs de qualquer trilha.

Você pode configurar variáveis de ambiente para escolher qual backend usar:

```txt
VITE_API_URL=http://localhost:8080
```

ou

```txt
VITE_API_URL=http://localhost:3000
```

---

## Níveis

| Nível | Objetivo |
|------|----------|
| Júnior | CRUD, REST, validações, banco, autenticação |
| Júnior+ | testes, filas, eventos, gateway, relatórios |
| Pleno | domínio complexo, WebSocket, pagamentos, cache, observabilidade |
| Sênior | SaaS, Saga, Outbox, workflow, plataforma distribuída |

---

## Regra principal

Não faça projeto bonito.

Faça projeto técnico:

- API funcional
- banco modelado
- regras de negócio
- autenticação
- testes
- Docker
- documentação
- commits bons
- frontend simples quando necessário
