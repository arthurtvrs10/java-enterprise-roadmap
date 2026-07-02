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


---

## 📌 Documentação V2 adicionada

Esta versão adiciona uma camada mais completa para quem vai realmente executar os projetos.

Documentos principais:

```txt
docs/MAPA_DO_REPOSITORIO.md
docs/MATRIZ_PROJETOS_E_CONCEITOS.md
docs/DEFINITION_OF_DONE.md
docs/RUBRICA_AVALIACAO.md
docs/BACKLOG_GERAL.md
docs/PADRAO_API_REST.md
docs/PADRAO_ERROS_API.md
docs/PADRAO_BANCO_DADOS.md
docs/PADRAO_SEGURANCA.md
docs/PADRAO_TESTES.md
docs/PADRAO_DOCKER_ENV.md
docs/PADRAO_FRONTEND.md
docs/GUIA_DE_CODE_REVIEW.md
docs/COMO_APRESENTAR_EM_ENTREVISTA.md
docs/FAQ_INICIANTES.md
docs/EXEMPLO_README_PROJETO_COMPLETO.md
```

Cada projeto agora também deve possuir:

```txt
docs/enunciado-do-desafio.md
docs/task-list.md
docs/checklist-de-entrega.md
docs/o-que-pesquisar.md
docs/criterios-de-avaliacao.md
```



## 🟢 Camada V3 para iniciantes

Esta versão foi reforçada para pessoas com pouco ou nenhum conhecimento.

Além da estrutura dos projetos, agora existem guias que explicam:

- como começar do zero;
- o que estudar antes de codar;
- onde estudar;
- quais fontes oficiais consultar;
- como pesquisar dúvidas;
- como ler documentação;
- como resolver erros;
- como dividir cada projeto em tarefas pequenas;
- como saber se realmente aprendeu;
- como apresentar o projeto no GitHub.

Documentos novos principais:

```txt
docs/TRILHA_ZERO_ABSOLUTO.md
docs/FONTES_OFICIAIS_DE_ESTUDO.md
docs/COMO_LER_DOCUMENTACAO_OFICIAL.md
docs/COMO_USAR_IA_SEM_COPIAR.md
docs/ROTEIRO_EXECUCAO_DE_UM_PROJETO.md
docs/PLANO_24_SEMANAS_INICIANTE.md
docs/CHECKPOINTS_DE_APRENDIZADO.md
docs/DIARIO_DE_ESTUDOS_TEMPLATE.md
docs/PERGUNTAS_ANTES_DE_CODAR.md
docs/COMO_RESOLVER_ERROS_NA_PRATICA.md
```

Também foram adicionados guias específicos:

```txt
tracks/java-springboot/docs/PASSO_A_PASSO_01_CRM_JAVA.md
tracks/java-springboot/docs/FONTES_DE_ESTUDO_JAVA.md
tracks/node-nestjs/docs/PASSO_A_PASSO_01_CRM_NESTJS.md
tracks/node-nestjs/docs/FONTES_DE_ESTUDO_NODE_NESTJS.md
apps/web-admin/docs/PASSO_A_PASSO_FRONTEND_INICIANTE.md
```


## Fontes oficiais usadas como referência

Este repositório aponta iniciantes para documentação oficial sempre que possível:

- Spring Boot Guides e Spring Boot Docs
- NestJS Docs
- React Learn
- TypeScript Handbook
- PostgreSQL Tutorial
- Docker Get Started e Docker Compose Quickstart
- Prisma Docs
- Jest Docs
- JUnit User Guide
- Apache Kafka Quickstart
- GitHub Actions Quickstart

Os links estão organizados em:

```txt
docs/FONTES_OFICIAIS_DE_ESTUDO.md
tracks/java-springboot/docs/FONTES_DE_ESTUDO_JAVA.md
tracks/node-nestjs/docs/FONTES_DE_ESTUDO_NODE_NESTJS.md
```

## 🌐 Site de apresentação

Esta versão também inclui um site elegante para apresentar o roadmap como portfólio.

O site fica em:

```txt
apps/roadmap-site/
```

Ele apresenta:

- identidade visual Tavares Devv;
- proposta do roadmap;
- trilhas Java + Spring Boot e Node.js + NestJS;
- níveis Júnior, Júnior+, Pleno e Sênior;
- projetos principais;
- foco em iniciantes;
- fontes de estudo;
- estrutura do repositório;
- call to action para GitHub.

Para rodar:

```bash
cd apps/roadmap-site
npm install
npm run dev
```

Ou pela raiz:

```bash
npm install
npm run site:dev
```
