export const tracks = [
  {
    name: "Java + Spring Boot",
    tag: "Corporate Backend",
    description:
      "Trilha focada em APIs REST, Spring Security, JPA, PostgreSQL, Kafka, Redis, testes e microsserviços usados em ambientes corporativos.",
    stack: ["Java", "Spring Boot", "Spring Security", "JPA", "PostgreSQL", "Kafka"],
    gradient: "from-violet to-blue"
  },
  {
    name: "Node.js + NestJS",
    tag: "Modern TypeScript API",
    description:
      "Trilha focada em Node.js, TypeScript, NestJS, Prisma, Redis, BullMQ, WebSocket, Kafka e arquitetura modular.",
    stack: ["Node.js", "TypeScript", "NestJS", "Prisma", "Redis", "BullMQ"],
    gradient: "from-blue to-magenta"
  }
];

export const levels = [
  {
    level: "Júnior",
    focus: "Fundamentos sólidos",
    description:
      "CRUD, REST, validação, banco de dados, DTOs, autenticação básica e organização em camadas."
  },
  {
    level: "Júnior+",
    focus: "Ambiente de empresa",
    description:
      "Testes, filas, eventos, gateway, documentação, Docker, relatórios e qualidade de entrega."
  },
  {
    level: "Pleno",
    focus: "Domínio e performance",
    description:
      "Marketplace, chat em tempo real, pagamentos com webhook, observabilidade, cache e domínio complexo."
  },
  {
    level: "Sênior",
    focus: "Arquitetura distribuída",
    description:
      "SaaS multiempresa, Saga, Outbox, workflow engine, event platform e arquitetura completa."
  }
];

export const projects = [
  {
    number: "01",
    name: "CRM de Clientes",
    level: "Júnior",
    description: "CRUD completo com validações, paginação, filtros, banco e documentação.",
    concepts: ["REST", "DTO", "Validação", "PostgreSQL"]
  },
  {
    number: "02",
    name: "Autenticação JWT",
    level: "Júnior",
    description: "Login, senha criptografada, roles, rotas protegidas e autorização.",
    concepts: ["JWT", "Security", "RBAC", "Guards"]
  },
  {
    number: "05",
    name: "Sistema de Pedidos",
    level: "Júnior",
    description: "Pedidos com itens, estoque, status, transações e cálculo de total.",
    concepts: ["Transações", "Estoque", "Status", "Domínio"]
  },
  {
    number: "06",
    name: "Filas e Eventos",
    level: "Júnior+",
    description: "Processamento assíncrono com workers, retry, DLQ e idempotência.",
    concepts: ["Kafka", "BullMQ", "Redis", "Retry"]
  },
  {
    number: "11",
    name: "Marketplace",
    level: "Pleno",
    description: "Compradores, vendedores, produtos, pedidos, avaliações e regras complexas.",
    concepts: ["DDD", "Agregados", "Regras", "Modelagem"]
  },
  {
    number: "16",
    name: "SaaS Multiempresa",
    level: "Sênior",
    description: "Multi-tenancy, planos, permissões, isolamento de dados e billing.",
    concepts: ["SaaS", "RBAC", "Tenant", "Security"]
  },
  {
    number: "17",
    name: "Saga e Outbox",
    level: "Sênior",
    description: "Consistência eventual, eventos confiáveis e compensação de falhas.",
    concepts: ["Saga", "Outbox", "Kafka", "Eventos"]
  },
  {
    number: "20",
    name: "Enterprise Platform",
    level: "Sênior",
    description: "Arquitetura final com gateway, serviços, Kafka, Redis, CI/CD e observabilidade.",
    concepts: ["Microservices", "CI/CD", "Observability", "Scale"]
  }
];

export const learning = [
  "APIs REST",
  "Autenticação JWT",
  "Banco de Dados",
  "Testes Automatizados",
  "Docker",
  "Frontend React",
  "Kafka",
  "Redis",
  "Microsserviços",
  "Observabilidade",
  "CI/CD",
  "Arquitetura"
];

export const beginnerFeatures = [
  "Passo a passo por projeto",
  "Fontes oficiais de estudo",
  "Guias de pesquisa",
  "Checklist de entrega",
  "Plano de 24 semanas",
  "Diário de estudos",
  "Critérios de avaliação",
  "Como apresentar em entrevista"
];
