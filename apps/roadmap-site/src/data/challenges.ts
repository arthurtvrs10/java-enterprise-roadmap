export type ChallengeTrack = "java-springboot" | "node-nestjs";

export type Challenge = {
  slug: string;
  id: string;
  number: string;
  title: string;
  level: "Júnior" | "Júnior+" | "Pleno" | "Sênior";
  track: ChallengeTrack;
  trackLabel: string;
  summary: string;
  context: string;
  objective: string;
  stack: string[];
  requirements: string[];
  businessRules: string[];
  edgeCases: string[];
  learning: string[];
  steps: string[];
  searchTerms: string[];
  acceptanceCriteria: string[];
};

type BaseChallenge = Omit<
  Challenge,
  "slug" | "track" | "trackLabel" | "stack" | "searchTerms"
> & {
  commonSearchTerms: string[];
};

const javaStack = [
  "Java 21",
  "Spring Boot",
  "Spring Web",
  "Spring Data JPA",
  "PostgreSQL",
  "Docker",
  "JUnit"
];

const nodeStack = [
  "Node.js",
  "TypeScript",
  "NestJS",
  "Prisma",
  "PostgreSQL",
  "Docker",
  "Jest"
];

const javaSearchBase = [
  "Spring Boot REST API",
  "Spring Boot DTO validation",
  "Spring Data JPA PostgreSQL",
  "Spring Boot exception handler",
  "JUnit Mockito Spring Boot"
];

const nodeSearchBase = [
  "NestJS modules controllers providers",
  "NestJS DTO validation class-validator",
  "Prisma NestJS PostgreSQL",
  "NestJS exception filter",
  "Jest Supertest NestJS"
];

const baseChallenges: BaseChallenge[] = [
  {
    id: "01-crm-clientes",
    number: "01",
    title: "CRM de Clientes",
    level: "Júnior",
    summary:
      "Sistema para substituir uma planilha de clientes por uma API com cadastro, busca, edição, filtros e validações.",
    context:
      "Uma empresa controla seus clientes em planilhas. Isso causa duplicidade de dados, falta de validação, dificuldade de busca e baixa confiabilidade das informações.",
    objective:
      "Criar uma API REST para gerenciar clientes com validação de CPF/e-mail únicos, paginação, filtros e tratamento de erros.",
    requirements: [
      "Cadastrar cliente",
      "Listar clientes com paginação",
      "Buscar cliente por ID",
      "Buscar cliente por nome",
      "Editar dados do cliente",
      "Inativar cliente",
      "Filtrar por status"
    ],
    businessRules: [
      "CPF deve ser único",
      "E-mail deve ser único",
      "Nome é obrigatório",
      "Cliente novo deve começar como ativo",
      "Cliente inexistente deve retornar erro 404",
      "Duplicidade deve retornar erro 409"
    ],
    edgeCases: [
      "Cadastrar CPF duplicado",
      "Cadastrar e-mail inválido",
      "Buscar cliente inexistente",
      "Enviar campos vazios",
      "Listar clientes sem resultado"
    ],
    learning: [
      "CRUD",
      "REST",
      "DTO",
      "Validação",
      "Paginação",
      "Tratamento de erros",
      "Banco relacional"
    ],
    steps: [
      "Criar projeto backend",
      "Configurar PostgreSQL",
      "Criar entidade/model Customer",
      "Criar DTOs de criação e atualização",
      "Criar service com regras de negócio",
      "Criar controller com endpoints REST",
      "Adicionar validações",
      "Criar tratamento global de erros",
      "Testar com Postman",
      "Criar testes unitários",
      "Documentar endpoints e aprendizados"
    ],
    commonSearchTerms: [
      "REST API CRUD clientes",
      "paginação API REST",
      "unique constraint email cpf",
      "global exception handler"
    ],
    acceptanceCriteria: [
      "A API cadastra clientes válidos",
      "A API bloqueia CPF e e-mail duplicados",
      "A listagem possui paginação",
      "Erros são retornados com status HTTP correto",
      "Existe documentação dos endpoints",
      "Existe pelo menos um teste para a regra de duplicidade"
    ]
  },
  {
    id: "02-auth-jwt",
    number: "02",
    title: "Autenticação JWT",
    level: "Júnior",
    summary:
      "Sistema de autenticação com login, senha criptografada, token JWT, papéis de acesso e rotas protegidas.",
    context:
      "O sistema precisa proteger dados privados e permitir que apenas usuários autenticados acessem determinadas rotas.",
    objective:
      "Criar autenticação com JWT, cadastro de usuários, login, roles e proteção de rotas.",
    requirements: [
      "Cadastrar usuário",
      "Criptografar senha",
      "Fazer login",
      "Gerar token JWT",
      "Acessar perfil autenticado",
      "Proteger rotas privadas",
      "Criar papéis ADMIN e USER"
    ],
    businessRules: [
      "E-mail do usuário deve ser único",
      "Senha nunca pode ser salva em texto puro",
      "Usuário sem token não acessa rota privada",
      "Usuário sem permissão recebe erro 403",
      "Token inválido recebe erro 401"
    ],
    edgeCases: [
      "Login com senha errada",
      "Login com e-mail inexistente",
      "Token expirado",
      "Token malformado",
      "Usuário comum acessando rota admin"
    ],
    learning: [
      "JWT",
      "Hash de senha",
      "Autenticação",
      "Autorização",
      "Roles",
      "Rotas protegidas",
      "401 vs 403"
    ],
    steps: [
      "Criar entidade/model User",
      "Criar cadastro de usuário",
      "Adicionar hash de senha",
      "Criar endpoint de login",
      "Gerar JWT",
      "Criar middleware/filter/guard de autenticação",
      "Criar controle de roles",
      "Proteger rotas",
      "Testar com Postman",
      "Criar testes de login e autorização"
    ],
    commonSearchTerms: [
      "JWT authentication API",
      "password hashing bcrypt",
      "role based access control",
      "401 Unauthorized 403 Forbidden"
    ],
    acceptanceCriteria: [
      "Login retorna token válido",
      "Senha é salva criptografada",
      "Rotas privadas exigem token",
      "Rotas admin exigem role correta",
      "Erros 401 e 403 funcionam corretamente"
    ]
  },
  {
    id: "03-file-storage",
    number: "03",
    title: "Storage de Arquivos",
    level: "Júnior",
    summary:
      "Módulo para upload, download, listagem e exclusão de arquivos com validações de tipo, tamanho e segurança.",
    context:
      "Usuários precisam anexar documentos, imagens ou comprovantes ao sistema. A empresa precisa armazenar esses arquivos com segurança.",
    objective:
      "Criar endpoints para upload, download e controle de arquivos vinculados a usuários ou clientes.",
    requirements: [
      "Enviar arquivo",
      "Baixar arquivo",
      "Listar arquivos",
      "Excluir arquivo",
      "Validar tamanho máximo",
      "Validar extensão e MIME type",
      "Salvar metadados no banco"
    ],
    businessRules: [
      "Apenas tipos permitidos podem ser enviados",
      "Arquivo não pode ultrapassar limite definido",
      "Nome salvo deve ser único",
      "Usuário só pode acessar arquivos permitidos",
      "Path traversal deve ser bloqueado"
    ],
    edgeCases: [
      "Upload sem arquivo",
      "Arquivo muito grande",
      "Arquivo com extensão proibida",
      "Download de arquivo inexistente",
      "Tentativa de acessar arquivo de outro usuário"
    ],
    learning: [
      "Upload",
      "Download",
      "Streams",
      "MIME type",
      "Segurança de arquivos",
      "Metadados"
    ],
    steps: [
      "Criar entidade/model File",
      "Criar endpoint de upload",
      "Validar tipo e tamanho",
      "Salvar arquivo em disco",
      "Salvar metadados no banco",
      "Criar endpoint de download",
      "Criar endpoint de listagem",
      "Criar endpoint de exclusão",
      "Testar arquivos válidos e inválidos"
    ],
    commonSearchTerms: [
      "file upload API",
      "validate file MIME type",
      "secure file download",
      "path traversal prevention"
    ],
    acceptanceCriteria: [
      "Upload salva arquivo e metadados",
      "Arquivos inválidos são recusados",
      "Download funciona com segurança",
      "Tentativas de path traversal são bloqueadas"
    ]
  },
  {
    id: "04-catalogo-produtos",
    number: "04",
    title: "Catálogo de Produtos",
    level: "Júnior",
    summary:
      "API para produtos, categorias, preços, estoque, busca, filtros e controle de disponibilidade.",
    context:
      "A equipe comercial precisa consultar produtos disponíveis, preços e estoque sem depender de controles manuais.",
    objective:
      "Criar uma API de catálogo com categorias, filtros, paginação e regras de estoque.",
    requirements: [
      "Cadastrar categoria",
      "Cadastrar produto",
      "Editar produto",
      "Inativar produto",
      "Filtrar por categoria",
      "Buscar por nome",
      "Filtrar por faixa de preço",
      "Atualizar estoque"
    ],
    businessRules: [
      "SKU deve ser único",
      "Preço não pode ser negativo",
      "Estoque não pode ser negativo",
      "Produto sem estoque fica indisponível",
      "Categoria com produtos não deve ser excluída diretamente"
    ],
    edgeCases: [
      "SKU duplicado",
      "Produto sem categoria",
      "Preço negativo",
      "Estoque negativo",
      "Categoria inexistente"
    ],
    learning: [
      "Relacionamentos",
      "Filtros",
      "Paginação",
      "Estoque",
      "Decimal/BigDecimal",
      "Modelagem"
    ],
    steps: [
      "Criar model/entidade Category",
      "Criar model/entidade Product",
      "Criar relacionamento produto-categoria",
      "Criar CRUD de categoria",
      "Criar CRUD de produto",
      "Adicionar filtros",
      "Adicionar paginação",
      "Criar validações de preço e estoque",
      "Documentar endpoints"
    ],
    commonSearchTerms: [
      "product catalog API",
      "one to many category product",
      "filter products by category",
      "pagination and filters API"
    ],
    acceptanceCriteria: [
      "Produto é cadastrado com categoria",
      "Filtros funcionam",
      "SKU duplicado é bloqueado",
      "Preço e estoque negativos são recusados"
    ]
  },
  {
    id: "05-sistema-pedidos",
    number: "05",
    title: "Sistema de Pedidos",
    level: "Júnior",
    summary:
      "Sistema para criar pedidos com itens, calcular total, controlar estoque, status e transações.",
    context:
      "Depois de cadastrar clientes e produtos, a empresa precisa registrar pedidos de compra com consistência.",
    objective:
      "Criar pedidos com itens, cálculo de total, validação de estoque e fluxo de status.",
    requirements: [
      "Criar pedido",
      "Adicionar itens ao pedido",
      "Calcular valor total",
      "Consultar pedido",
      "Listar pedidos por cliente",
      "Cancelar pedido",
      "Atualizar status",
      "Baixar estoque"
    ],
    businessRules: [
      "Pedido precisa ter pelo menos um item",
      "Produto precisa ter estoque suficiente",
      "Total deve ser calculado pelo backend",
      "Pedido cancelado não pode ser pago",
      "Operação deve ser transacional"
    ],
    edgeCases: [
      "Pedido sem itens",
      "Produto inexistente",
      "Estoque insuficiente",
      "Cancelar pedido já enviado",
      "Falha no meio da transação"
    ],
    learning: [
      "Transações",
      "Itens de pedido",
      "Controle de estoque",
      "Status de domínio",
      "Cálculo financeiro",
      "Consistência"
    ],
    steps: [
      "Criar model/entidade Order",
      "Criar model/entidade OrderItem",
      "Relacionar cliente, pedido e produto",
      "Criar fluxo de criação de pedido",
      "Validar estoque",
      "Calcular subtotal e total",
      "Atualizar estoque em transação",
      "Criar endpoints de consulta e cancelamento",
      "Criar testes de regras"
    ],
    commonSearchTerms: [
      "order items database model",
      "transaction stock control",
      "calculate order total backend",
      "order status workflow"
    ],
    acceptanceCriteria: [
      "Pedido válido é criado com itens",
      "Total é calculado pelo backend",
      "Estoque é atualizado corretamente",
      "Estoque insuficiente bloqueia pedido",
      "Transação evita inconsistência"
    ]
  },
  {
    id: "06-filas-eventos",
    number: "06",
    title: "Filas e Eventos",
    level: "Júnior+",
    summary:
      "Processamento assíncrono com eventos, filas, workers, retry, DLQ e idempotência básica.",
    context:
      "O sistema começou a crescer e algumas operações não devem travar a resposta da API.",
    objective:
      "Publicar eventos e processar tarefas em segundo plano com retry e controle de falhas.",
    requirements: [
      "Publicar evento ao criar pedido",
      "Consumir evento em worker",
      "Registrar processamento",
      "Implementar retry",
      "Enviar falhas para DLQ ou failed jobs",
      "Evitar processamento duplicado"
    ],
    businessRules: [
      "API não deve esperar processamento final",
      "Eventos devem ter identificador único",
      "Consumer/worker deve ser idempotente",
      "Falhas devem ser registradas"
    ],
    edgeCases: [
      "Fila indisponível",
      "Evento duplicado",
      "Worker caindo",
      "Mensagem malformada",
      "Processamento lento"
    ],
    learning: [
      "Mensageria",
      "Eventos",
      "Workers",
      "Retry",
      "DLQ",
      "Idempotência"
    ],
    steps: [
      "Configurar fila ou broker",
      "Criar evento de domínio",
      "Publicar evento",
      "Criar worker/consumer",
      "Processar evento",
      "Adicionar retry",
      "Registrar falhas",
      "Testar duplicidade"
    ],
    commonSearchTerms: [
      "message queue retry DLQ",
      "idempotent consumer pattern",
      "background worker API",
      "event driven architecture"
    ],
    acceptanceCriteria: [
      "Evento é publicado",
      "Worker consome evento",
      "Falhas possuem retry",
      "Duplicidade não gera processamento errado"
    ]
  },
  {
    id: "07-notificacoes",
    number: "07",
    title: "Notificações",
    level: "Júnior+",
    summary:
      "Serviço de notificações baseado em eventos com histórico, status, retry e envio fake de e-mail.",
    context:
      "Clientes precisam ser avisados sobre mudanças importantes sem que isso trave o sistema principal.",
    objective:
      "Criar um módulo/serviço de notificações desacoplado, consumindo eventos e registrando histórico.",
    requirements: [
      "Ouvir eventos de pedido",
      "Criar notificação",
      "Enviar e-mail fake",
      "Registrar histórico",
      "Reprocessar falhas",
      "Consultar notificações"
    ],
    businessRules: [
      "Notificação não deve duplicar",
      "Falha de notificação não cancela pedido",
      "Cada tentativa deve ser registrada",
      "Eventos importantes geram histórico"
    ],
    edgeCases: [
      "E-mail inválido",
      "Evento duplicado",
      "Cliente inexistente",
      "Falha no envio",
      "Fila indisponível"
    ],
    learning: [
      "Eventos",
      "Desacoplamento",
      "Retry",
      "Histórico",
      "Status",
      "Logs"
    ],
    steps: [
      "Criar model/entidade Notification",
      "Consumir evento",
      "Gerar mensagem",
      "Simular envio",
      "Atualizar status",
      "Registrar tentativas",
      "Criar consulta de histórico"
    ],
    commonSearchTerms: [
      "notification service event driven",
      "retry failed notification",
      "email fake service backend",
      "notification history database"
    ],
    acceptanceCriteria: [
      "Evento gera notificação",
      "Falha fica registrada",
      "Retry funciona",
      "Histórico pode ser consultado"
    ]
  },
  {
    id: "08-api-gateway-bff",
    number: "08",
    title: "API Gateway / BFF",
    level: "Júnior+",
    summary:
      "Camada de entrada para rotear requisições, centralizar autenticação e organizar comunicação entre frontend e APIs.",
    context:
      "Com vários serviços, o frontend não deve conhecer todos os endpoints internos.",
    objective:
      "Criar um Gateway/BFF para centralizar acesso às APIs e aplicar regras transversais.",
    requirements: [
      "Receber chamadas externas",
      "Roteá-las para serviços internos",
      "Validar autenticação",
      "Aplicar rate limit básico",
      "Registrar logs de requisição"
    ],
    businessRules: [
      "Gateway é o ponto de entrada",
      "Serviços internos não ficam expostos publicamente",
      "Token inválido deve ser rejeitado",
      "Timeouts devem ser tratados"
    ],
    edgeCases: [
      "Serviço interno fora",
      "Token inválido",
      "Rota inexistente",
      "Timeout",
      "Erro de comunicação"
    ],
    learning: [
      "Gateway",
      "BFF",
      "Roteamento",
      "Auth centralizada",
      "Rate limit",
      "Resiliência"
    ],
    steps: [
      "Criar projeto gateway",
      "Configurar rotas",
      "Adicionar validação JWT",
      "Adicionar logs",
      "Adicionar rate limit básico",
      "Testar serviço fora do ar"
    ],
    commonSearchTerms: [
      "API Gateway pattern",
      "BFF backend for frontend",
      "rate limiting API Gateway",
      "reverse proxy backend"
    ],
    acceptanceCriteria: [
      "Gateway roteia chamadas",
      "Token inválido é bloqueado",
      "Erro interno é tratado",
      "Rotas internas não são acessadas diretamente"
    ]
  },
  {
    id: "09-dashboard",
    number: "09",
    title: "Dashboard Operacional",
    level: "Júnior+",
    summary:
      "API de métricas e relatórios com agregações, filtros por período, totais, ticket médio e ranking.",
    context:
      "A diretoria precisa acompanhar indicadores de vendas, clientes e produtos.",
    objective:
      "Criar endpoints de dashboard calculando métricas a partir dos dados do sistema.",
    requirements: [
      "Total de pedidos",
      "Total vendido",
      "Ticket médio",
      "Produtos mais vendidos",
      "Clientes mais ativos",
      "Pedidos por status",
      "Receita por mês"
    ],
    businessRules: [
      "Pedidos cancelados não entram no faturamento",
      "Apenas pedidos pagos contam como venda",
      "Ticket médio deve evitar divisão por zero",
      "Relatórios pesados exigem filtro de data"
    ],
    edgeCases: [
      "Período sem vendas",
      "Produto sem vendas",
      "Cliente sem pedidos",
      "Grande volume de dados",
      "Filtro de data inválido"
    ],
    learning: [
      "SQL",
      "Agregações",
      "Relatórios",
      "Métricas",
      "Performance",
      "Dashboard"
    ],
    steps: [
      "Definir métricas",
      "Criar queries de agregação",
      "Criar endpoint de resumo",
      "Criar endpoint de ranking",
      "Adicionar filtros por data",
      "Testar períodos vazios",
      "Conectar no frontend"
    ],
    commonSearchTerms: [
      "SQL group by sum count avg",
      "dashboard API metrics",
      "query aggregation backend",
      "ticket médio cálculo"
    ],
    acceptanceCriteria: [
      "Métricas são calculadas corretamente",
      "Filtros por data funcionam",
      "Período vazio não quebra",
      "Dashboard pode consumir os endpoints"
    ]
  },
  {
    id: "10-testes",
    number: "10",
    title: "Qualidade e Testes",
    level: "Júnior+",
    summary:
      "Projeto dedicado a testes unitários, testes de integração, testes de API e pipeline CI.",
    context:
      "A equipe tem medo de alterar código porque não existe segurança automatizada.",
    objective:
      "Adicionar testes relevantes e pipeline básico para validar o projeto automaticamente.",
    requirements: [
      "Criar testes unitários",
      "Criar testes de API",
      "Criar testes de integração",
      "Testar regras principais",
      "Configurar pipeline CI",
      "Gerar documentação de testes"
    ],
    businessRules: [
      "Não testar apenas caminho feliz",
      "Testes devem cobrir erros",
      "Testes não devem depender de dados manuais",
      "Pipeline deve falhar se testes quebrarem"
    ],
    edgeCases: [
      "Banco indisponível",
      "Mock mal configurado",
      "Teste frágil",
      "Ambiente diferente do local",
      "Dados fixos quebrando teste"
    ],
    learning: [
      "Unit tests",
      "Integration tests",
      "API tests",
      "Mocks",
      "CI",
      "Qualidade"
    ],
    steps: [
      "Escolher projeto base para testar",
      "Criar testes de service",
      "Criar testes de controller/API",
      "Adicionar banco de teste",
      "Configurar pipeline",
      "Documentar como rodar"
    ],
    commonSearchTerms: [
      "unit testing service layer",
      "integration testing API",
      "testcontainers database",
      "GitHub Actions run tests"
    ],
    acceptanceCriteria: [
      "Testes rodam localmente",
      "Pipeline executa testes",
      "Regras principais estão cobertas",
      "Falhas importantes são detectadas"
    ]
  },
  {
    id: "11-marketplace",
    number: "11",
    title: "Marketplace",
    level: "Pleno",
    summary:
      "Domínio complexo com compradores, vendedores, produtos, pedidos, avaliações e permissões.",
    context:
      "A empresa quer criar uma plataforma onde vendedores anunciam produtos e compradores realizam compras.",
    objective:
      "Modelar e implementar um marketplace com regras de domínio mais próximas de sistemas reais.",
    requirements: [
      "Cadastrar vendedor",
      "Cadastrar comprador",
      "Vendedor cadastra produto",
      "Comprador realiza pedido",
      "Comprador avalia produto",
      "Comprador favorita produto",
      "Vendedor visualiza vendas"
    ],
    businessRules: [
      "Vendedor não compra o próprio produto",
      "Comprador só avalia produto comprado",
      "Produto inativo não pode ser comprado",
      "Vendedor só vê suas vendas",
      "Comprador só vê seus pedidos"
    ],
    edgeCases: [
      "Pedido com produto de vários vendedores",
      "Produto sem estoque",
      "Avaliação sem compra",
      "Vendedor inativo",
      "Cancelamento parcial"
    ],
    learning: [
      "DDD",
      "Domínio complexo",
      "Permissões",
      "Agregados",
      "Modelagem",
      "Regras reais"
    ],
    steps: [
      "Modelar usuários e papéis",
      "Modelar vendedores e compradores",
      "Modelar produtos",
      "Modelar pedidos",
      "Criar regras de compra",
      "Criar avaliações",
      "Criar favoritos",
      "Criar testes de regras"
    ],
    commonSearchTerms: [
      "marketplace domain modeling",
      "DDD aggregates marketplace",
      "buyer seller product order model",
      "domain rules backend"
    ],
    acceptanceCriteria: [
      "Fluxo de compra funciona",
      "Permissões são respeitadas",
      "Avaliação exige compra",
      "Domínio está organizado"
    ]
  },
  {
    id: "12-chat",
    number: "12",
    title: "Chat em Tempo Real",
    level: "Pleno",
    summary:
      "Chat com conversas, mensagens, histórico, usuários online e comunicação em tempo real.",
    context:
      "Compradores e vendedores precisam se comunicar dentro da plataforma.",
    objective:
      "Criar comunicação em tempo real com persistência das mensagens e controle de acesso.",
    requirements: [
      "Criar conversa",
      "Enviar mensagem",
      "Receber mensagem em tempo real",
      "Listar conversas",
      "Listar histórico",
      "Marcar mensagem como lida"
    ],
    businessRules: [
      "Apenas participantes acessam conversa",
      "Mensagem vazia não deve ser enviada",
      "Histórico deve ser paginado",
      "Mensagem de usuário offline deve ficar salva"
    ],
    edgeCases: [
      "Usuário desconectado",
      "Conversa inexistente",
      "Acesso indevido",
      "Muitas mensagens simultâneas",
      "Token inválido no WebSocket"
    ],
    learning: [
      "WebSocket",
      "Tempo real",
      "Autenticação em socket",
      "Histórico",
      "Estado de conexão",
      "Pub/Sub"
    ],
    steps: [
      "Criar model Conversation",
      "Criar model Message",
      "Criar endpoints de histórico",
      "Configurar WebSocket",
      "Autenticar conexão",
      "Enviar e receber mensagens",
      "Persistir mensagens",
      "Criar tela de chat"
    ],
    commonSearchTerms: [
      "WebSocket chat backend",
      "WebSocket authentication JWT",
      "real time messages React",
      "save chat messages database"
    ],
    acceptanceCriteria: [
      "Mensagem chega em tempo real",
      "Histórico é salvo",
      "Acesso indevido é bloqueado",
      "Frontend consegue enviar e receber mensagens"
    ]
  },
  {
    id: "13-pagamentos",
    number: "13",
    title: "Pagamentos com Webhook",
    level: "Pleno",
    summary:
      "Módulo de pagamentos com cobrança fake, status, webhook, idempotência e atualização de pedidos.",
    context:
      "A empresa precisa receber pagamentos e atualizar pedidos automaticamente quando o provedor envia retorno.",
    objective:
      "Simular integração com gateway de pagamento usando webhooks seguros e idempotentes.",
    requirements: [
      "Criar cobrança",
      "Consultar pagamento",
      "Receber webhook",
      "Atualizar pedido",
      "Registrar tentativa",
      "Reprocessar webhook"
    ],
    businessRules: [
      "Pedido só vira pago com pagamento aprovado",
      "Webhook duplicado não duplica pagamento",
      "Valor pago deve bater com pedido",
      "Webhook inválido deve ser rejeitado",
      "Status fora de ordem deve ser tratado"
    ],
    edgeCases: [
      "Webhook duplicado",
      "Webhook fora de ordem",
      "Valor divergente",
      "Pedido inexistente",
      "Gateway indisponível"
    ],
    learning: [
      "Webhook",
      "Idempotência",
      "Integração externa",
      "Estados",
      "Segurança",
      "Consistência"
    ],
    steps: [
      "Criar model Payment",
      "Criar endpoint de cobrança",
      "Criar endpoint de webhook",
      "Validar payload",
      "Aplicar idempotência",
      "Atualizar pedido",
      "Registrar eventos",
      "Criar testes de duplicidade"
    ],
    commonSearchTerms: [
      "webhook idempotency",
      "payment webhook backend",
      "idempotency key database",
      "payment status workflow"
    ],
    acceptanceCriteria: [
      "Pagamento aprovado atualiza pedido",
      "Webhook duplicado é ignorado",
      "Valor divergente é rejeitado",
      "Tentativas ficam registradas"
    ]
  },
  {
    id: "14-observabilidade",
    number: "14",
    title: "Observabilidade",
    level: "Pleno",
    summary:
      "Logs estruturados, correlation ID, métricas, health checks, Prometheus e Grafana.",
    context:
      "Quando algo dá errado em produção, a equipe precisa saber onde, quando e por quê.",
    objective:
      "Adicionar recursos de observabilidade para facilitar diagnóstico e monitoramento.",
    requirements: [
      "Logs estruturados",
      "Correlation ID",
      "Health check",
      "Métricas HTTP",
      "Métricas de dependências",
      "Dashboard Grafana",
      "Alertas básicos"
    ],
    businessRules: [
      "Toda requisição deve ter correlation ID",
      "Erros devem ser logados",
      "Dados sensíveis não devem aparecer em logs",
      "Health check deve indicar dependências"
    ],
    edgeCases: [
      "Banco fora",
      "Redis fora",
      "Kafka fora",
      "Erro 500 frequente",
      "Latência alta"
    ],
    learning: [
      "Logs",
      "Métricas",
      "Health check",
      "Correlation ID",
      "Prometheus",
      "Grafana"
    ],
    steps: [
      "Adicionar logs estruturados",
      "Criar middleware/interceptor de correlation ID",
      "Adicionar health checks",
      "Expor métricas",
      "Configurar Prometheus",
      "Criar dashboard Grafana",
      "Documentar análise de falhas"
    ],
    commonSearchTerms: [
      "structured logging backend",
      "correlation id API",
      "Prometheus metrics backend",
      "health check database redis"
    ],
    acceptanceCriteria: [
      "Logs possuem correlation ID",
      "Health check funciona",
      "Métricas aparecem",
      "Dashboard exibe informações úteis"
    ]
  },
  {
    id: "15-cache-redis",
    number: "15",
    title: "Cache Redis",
    level: "Pleno",
    summary:
      "Cache para melhorar performance com TTL, invalidação, fallback e medição de tempo.",
    context:
      "Algumas consultas ficam lentas, principalmente catálogo e dashboard.",
    objective:
      "Adicionar Redis como cache de leitura sem quebrar consistência básica do sistema.",
    requirements: [
      "Cachear busca por ID",
      "Cachear listagem",
      "Definir TTL",
      "Invalidar cache ao atualizar",
      "Criar fallback se Redis cair",
      "Medir tempo com e sem cache"
    ],
    businessRules: [
      "Cache não deve manter dados antigos por muito tempo",
      "Atualização deve invalidar cache",
      "Redis fora não deve derrubar sistema",
      "Produto removido não deve continuar aparecendo"
    ],
    edgeCases: [
      "Redis indisponível",
      "Cache antigo",
      "Cache vazio",
      "Muitas requisições simultâneas",
      "Invalidação esquecida"
    ],
    learning: [
      "Redis",
      "Cache aside",
      "TTL",
      "Invalidação",
      "Fallback",
      "Performance"
    ],
    steps: [
      "Configurar Redis",
      "Criar camada de cache",
      "Cachear consulta principal",
      "Adicionar TTL",
      "Invalidar ao atualizar",
      "Adicionar fallback",
      "Criar logs de cache hit/miss"
    ],
    commonSearchTerms: [
      "cache aside pattern Redis",
      "Redis TTL backend",
      "cache invalidation strategy",
      "fallback when Redis down"
    ],
    acceptanceCriteria: [
      "Consulta cacheada fica mais rápida",
      "Cache é invalidado ao atualizar",
      "Sistema funciona sem Redis",
      "Logs indicam cache hit/miss"
    ]
  },
  {
    id: "16-saas",
    number: "16",
    title: "SaaS Multiempresa",
    level: "Sênior",
    summary:
      "Plataforma multiempresa com isolamento de dados, usuários, planos, permissões e limites.",
    context:
      "A empresa quer oferecer o sistema para várias organizações usando a mesma plataforma.",
    objective:
      "Implementar multi-tenancy com controle de acesso e isolamento de dados por empresa.",
    requirements: [
      "Criar empresa",
      "Criar usuários por empresa",
      "Controlar permissões",
      "Criar planos",
      "Isolar dados por tenant",
      "Suspender empresa",
      "Limitar recursos por plano"
    ],
    businessRules: [
      "Usuário só acessa dados da própria empresa",
      "Empresa suspensa não cria novos registros",
      "Plano limita recursos",
      "Admin global vê tudo",
      "Admin da empresa gerencia apenas sua empresa"
    ],
    edgeCases: [
      "Usuário em múltiplas empresas",
      "Empresa suspensa",
      "Limite de plano atingido",
      "Tentativa de acessar outro tenant",
      "Troca de plano"
    ],
    learning: [
      "SaaS",
      "Multi-tenancy",
      "RBAC",
      "Planos",
      "Isolamento",
      "Segurança"
    ],
    steps: [
      "Modelar empresa/tenant",
      "Relacionar usuários ao tenant",
      "Criar middleware/filtro de tenant",
      "Aplicar isolamento nas consultas",
      "Criar planos",
      "Criar permissões",
      "Testar acesso cruzado"
    ],
    commonSearchTerms: [
      "multi tenancy backend",
      "tenant isolation database",
      "RBAC permissions SaaS",
      "subscription plans backend"
    ],
    acceptanceCriteria: [
      "Dados ficam isolados por tenant",
      "Usuário não acessa outra empresa",
      "Plano limita recursos",
      "Testes provam isolamento"
    ]
  },
  {
    id: "17-saga-outbox",
    number: "17",
    title: "Saga e Outbox",
    level: "Sênior",
    summary:
      "Fluxo distribuído de pedido com eventos confiáveis, consistência eventual, compensação e Outbox Pattern.",
    context:
      "Pedidos envolvem estoque, pagamento, notificação e entrega. Falhas parciais precisam ser compensadas.",
    objective:
      "Criar um fluxo distribuído robusto usando Saga Pattern e Transactional Outbox.",
    requirements: [
      "Criar pedido",
      "Reservar estoque",
      "Processar pagamento",
      "Confirmar pedido",
      "Compensar falhas",
      "Publicar eventos via Outbox",
      "Garantir idempotência"
    ],
    businessRules: [
      "Pedido não confirma sem estoque",
      "Pedido não confirma sem pagamento",
      "Evento só publica após transação local",
      "Mensagem duplicada deve ser ignorada",
      "Falha deve disparar compensação"
    ],
    edgeCases: [
      "Estoque reservado e pagamento falhou",
      "Evento duplicado",
      "Kafka fora",
      "Consumer fora",
      "Compensação falhou"
    ],
    learning: [
      "Saga",
      "Outbox",
      "Consistência eventual",
      "Compensação",
      "Eventos confiáveis",
      "Idempotência"
    ],
    steps: [
      "Desenhar fluxo da saga",
      "Criar tabela outbox",
      "Salvar evento na mesma transação",
      "Criar publisher de outbox",
      "Criar consumers idempotentes",
      "Criar ações compensatórias",
      "Testar falhas parciais"
    ],
    commonSearchTerms: [
      "Saga pattern microservices",
      "Transactional Outbox Pattern",
      "eventual consistency backend",
      "compensating transaction pattern"
    ],
    acceptanceCriteria: [
      "Fluxo feliz funciona",
      "Falhas são compensadas",
      "Outbox evita perda de evento",
      "Consumers são idempotentes"
    ]
  },
  {
    id: "18-workflow",
    number: "18",
    title: "Workflow Engine",
    level: "Sênior",
    summary:
      "Motor de regras configurável com condições, ações, histórico, versionamento e execução por evento.",
    context:
      "Clientes querem criar regras automáticas sem depender do time de desenvolvimento.",
    objective:
      "Criar um motor simples de workflow com condições e ações configuráveis.",
    requirements: [
      "Criar workflow",
      "Criar condição",
      "Criar ação",
      "Ativar workflow",
      "Executar por evento",
      "Registrar execução",
      "Versionar workflow"
    ],
    businessRules: [
      "Workflow inativo não executa",
      "Condições são avaliadas em ordem",
      "Execuções antigas usam versão antiga",
      "Erro em ação deve ser registrado",
      "Workflow não pode criar loop infinito"
    ],
    edgeCases: [
      "Regra mal configurada",
      "Campo inexistente",
      "Valor nulo",
      "Ação falhando",
      "Workflow circular"
    ],
    learning: [
      "Motor de regras",
      "Strategy Pattern",
      "Chain of Responsibility",
      "Versionamento",
      "Auditoria",
      "Execução dinâmica"
    ],
    steps: [
      "Modelar workflow",
      "Modelar condição",
      "Modelar ação",
      "Criar avaliador de condições",
      "Criar executor de ações",
      "Criar histórico",
      "Adicionar versionamento",
      "Testar regras inválidas"
    ],
    commonSearchTerms: [
      "rules engine backend",
      "Strategy Pattern workflow",
      "workflow versioning database",
      "dynamic rules engine"
    ],
    acceptanceCriteria: [
      "Workflow é criado dinamicamente",
      "Evento dispara execução",
      "Condições são avaliadas",
      "Histórico registra entrada, saída e erro"
    ]
  },
  {
    id: "19-event-platform",
    number: "19",
    title: "Event Platform",
    level: "Sênior",
    summary:
      "Plataforma para receber, validar, publicar, processar e monitorar grandes volumes de eventos.",
    context:
      "A empresa recebe milhares ou milhões de eventos de usuários e sistemas.",
    objective:
      "Criar uma plataforma de ingestão e processamento de eventos com validação, rate limit e workers.",
    requirements: [
      "Receber eventos via API",
      "Validar schema",
      "Publicar no broker",
      "Processar em workers",
      "Armazenar eventos",
      "Controlar rate limit",
      "Gerar métricas"
    ],
    businessRules: [
      "eventId deve ser único",
      "Evento duplicado deve ser ignorado",
      "Evento inválido deve ir para erro",
      "Processamento deve ser assíncrono",
      "Sistema deve expor métricas"
    ],
    edgeCases: [
      "Milhares de eventos simultâneos",
      "Evento duplicado",
      "Payload inválido",
      "Broker indisponível",
      "Worker lento",
      "Banco sobrecarregado"
    ],
    learning: [
      "Alta escala",
      "Ingestão",
      "Rate limit",
      "Backpressure",
      "Workers",
      "Observabilidade"
    ],
    steps: [
      "Criar endpoint de ingestão",
      "Validar payload",
      "Aplicar rate limit",
      "Publicar evento",
      "Criar worker",
      "Salvar resultado",
      "Criar métricas",
      "Testar carga simples"
    ],
    commonSearchTerms: [
      "event ingestion API",
      "rate limiting backend Redis",
      "backpressure event processing",
      "high throughput Kafka API"
    ],
    acceptanceCriteria: [
      "API recebe eventos rapidamente",
      "Duplicados são ignorados",
      "Inválidos são separados",
      "Métricas indicam volume e falhas"
    ]
  },
  {
    id: "20-enterprise-platform",
    number: "20",
    title: "Enterprise Platform",
    level: "Sênior",
    summary:
      "Projeto final com gateway, auth, usuários, clientes, produtos, pedidos, pagamentos, notificações, relatórios, auditoria e observabilidade.",
    context:
      "Uma empresa global precisa de uma plataforma comercial usada por múltiplos países e equipes.",
    objective:
      "Projetar e implementar uma arquitetura completa, escalável, testável e observável.",
    requirements: [
      "API Gateway",
      "Auth Service",
      "Customer Service",
      "Product Service",
      "Order Service",
      "Payment Service",
      "Notification Service",
      "Report Service",
      "Audit Service",
      "CI/CD e observabilidade"
    ],
    businessRules: [
      "Rotas privadas exigem token",
      "Cada serviço tem responsabilidade clara",
      "Pagamento aprovado confirma pedido",
      "Notificação falha não cancela pedido",
      "Eventos críticos são auditados",
      "APIs são versionadas"
    ],
    edgeCases: [
      "Serviço fora do ar",
      "Broker indisponível",
      "Cache indisponível",
      "Token expirado",
      "Evento duplicado",
      "Timeout entre serviços"
    ],
    learning: [
      "Arquitetura",
      "Microsserviços",
      "Gateway",
      "Eventos",
      "Observabilidade",
      "Resiliência",
      "CI/CD"
    ],
    steps: [
      "Desenhar arquitetura",
      "Criar gateway",
      "Criar auth",
      "Criar serviços principais",
      "Configurar eventos",
      "Configurar cache",
      "Adicionar observabilidade",
      "Criar CI/CD",
      "Documentar decisões"
    ],
    commonSearchTerms: [
      "enterprise microservices architecture",
      "API Gateway auth services",
      "event driven microservices",
      "observability microservices"
    ],
    acceptanceCriteria: [
      "Serviços sobem com Docker",
      "Gateway roteia",
      "Auth protege APIs",
      "Eventos funcionam",
      "Logs e métricas existem",
      "Documentação explica arquitetura"
    ]
  }
];

function buildChallenge(base: BaseChallenge, track: ChallengeTrack): Challenge {
  const isJava = track === "java-springboot";

  const trackLabel = isJava ? "Java + Spring Boot" : "Node.js + NestJS";
  const stack = isJava ? javaStack : nodeStack;
  const searchBase = isJava ? javaSearchBase : nodeSearchBase;
  const slugPrefix = isJava ? "java" : "node";

  return {
    ...base,
    slug: `${slugPrefix}-${base.id}`,
    track,
    trackLabel,
    stack,
    searchTerms: [...base.commonSearchTerms, ...searchBase]
  };
}

export const challenges: Challenge[] = [
  ...baseChallenges.map((challenge) => buildChallenge(challenge, "java-springboot")),
  ...baseChallenges.map((challenge) => buildChallenge(challenge, "node-nestjs"))
];

export function getChallengeBySlug(slug: string) {
  return challenges.find((challenge) => challenge.slug === slug);
}

export function getChallengesByTrack(track: ChallengeTrack) {
  return challenges.filter((challenge) => challenge.track === track);
}

export const trackLabels: Record<ChallengeTrack, string> = {
  "java-springboot": "Java + Spring Boot",
  "node-nestjs": "Node.js + NestJS"
};
