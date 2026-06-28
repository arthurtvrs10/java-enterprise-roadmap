# Roadmap completo

## 01 — CRM de Clientes

**Nível:** Júnior

**Foco:** CRUD profissional, validação, paginação, DTOs, exceções e PostgreSQL

**Objetivo:** Substituir uma planilha de clientes por uma API REST organizada, validada e testável.

**Stack:** Java 21, Spring Boot, Spring Web, Spring Data JPA, PostgreSQL, Bean Validation, Docker, JUnit, Mockito

**O que vou aprender:**
- Camadas Controller, Service, Repository
- DTOs de entrada e saída
- Validações com Bean Validation
- Tratamento global de erros
- Paginação e ordenação
- Relacionamento futuro com pedidos
- Testes unitários de regras de negócio

**Funcionalidades principais:**
- Cadastrar cliente
- Listar clientes com paginação
- Buscar por ID
- Buscar por nome, CPF e e-mail
- Editar cliente
- Inativar cliente
- Impedir CPF/e-mail duplicados

**Como fazer:**
1. Criar a entidade Cliente com campos obrigatórios e status
2. Criar DTOs para create, update e response
3. Implementar repository com buscas por CPF, e-mail e nome
4. Implementar service com validações de duplicidade
5. Criar controller REST
6. Criar GlobalExceptionHandler
7. Configurar PostgreSQL via Docker Compose
8. Criar testes para cadastro válido, duplicidade e busca inexistente

**Conceitos avaliados:**
- REST
- CRUD
- DTO
- Entity
- Repository
- Service Layer
- Validation
- HTTP Status
- Pagination


## 02 — Autenticação e Autorização JWT

**Nível:** Júnior

**Foco:** Spring Security, JWT, roles, senhas criptografadas e rotas protegidas

**Objetivo:** Criar autenticação real para proteger APIs e diferenciar usuários comuns de administradores.

**Stack:** Java 21, Spring Boot, Spring Security, JWT, PostgreSQL, PBKDF2 ou BCrypt, JUnit, Docker

**O que vou aprender:**
- Fluxo de login
- Geração e validação de JWT
- Autorização por roles
- Criptografia de senha
- Filtros de segurança
- Erros 401 e 403
- Proteção de endpoints

**Funcionalidades principais:**
- Registrar usuário
- Login
- Gerar access token
- Acessar perfil autenticado
- Criar roles USER e ADMIN
- Proteger rotas administrativas
- Alterar senha

**Como fazer:**
1. Criar entidade User
2. Criar enum Role
3. Configurar PasswordEncoder
4. Criar AuthController
5. Criar JwtService
6. Criar filtro de autenticação
7. Configurar SecurityFilterChain
8. Criar testes para login válido, token inválido e acesso proibido

**Conceitos avaliados:**
- Authentication
- Authorization
- JWT
- Security Filter
- RBAC
- Password Hashing


## 03 — Storage de Arquivos

**Nível:** Júnior

**Foco:** Upload/download seguro, metadados, validação de arquivos e segurança

**Objetivo:** Permitir que usuários anexem documentos e imagens com segurança, sem expor caminhos internos do servidor.

**Stack:** Java 21, Spring Boot, Multipart File, PostgreSQL, File System local, Spring Security, JUnit

**O que vou aprender:**
- Multipart upload
- Validação de MIME type
- Controle de tamanho
- Geração de nomes únicos
- Download protegido
- Metadados de arquivo
- Path traversal e segurança

**Funcionalidades principais:**
- Upload de arquivo
- Download protegido
- Listar arquivos por cliente
- Excluir arquivo
- Validar PDF, PNG e JPG
- Bloquear arquivos maiores que 20MB

**Como fazer:**
1. Criar entidade FileMetadata
2. Configurar pasta de armazenamento
3. Criar FileStorageService
4. Validar extensão e MIME type
5. Salvar metadados no banco
6. Criar endpoint de download com autenticação
7. Criar testes para arquivo inválido, arquivo grande e download inexistente

**Conceitos avaliados:**
- Multipart
- Streams
- File IO
- Security
- Metadata
- Validation


## 04 — Catálogo de Produtos

**Nível:** Júnior

**Foco:** Modelagem relacional, filtros, categorias, estoque e preço

**Objetivo:** Criar uma API de produtos usada por vendedores e pelo sistema de pedidos.

**Stack:** Java 21, Spring Boot, Spring Data JPA, PostgreSQL, Docker, JUnit

**O que vou aprender:**
- Relacionamentos ManyToOne
- Consultas com filtros
- JPQL ou Specifications
- Regras de estoque
- Uso correto de BigDecimal
- SKU único

**Funcionalidades principais:**
- Cadastrar categorias
- Cadastrar produtos
- Filtrar por nome, categoria e preço
- Atualizar estoque
- Inativar produto
- Listar produtos disponíveis

**Como fazer:**
1. Criar entidades Category e Product
2. Criar regras de SKU único e preço positivo
3. Implementar filtros combináveis
4. Criar paginação e ordenação
5. Criar endpoint para ajuste de estoque
6. Testar produto sem estoque e SKU duplicado

**Conceitos avaliados:**
- JPA Relationships
- BigDecimal
- Filters
- Pagination
- Stock Control


## 05 — Sistema de Pedidos

**Nível:** Júnior

**Foco:** Transações, itens de pedido, cálculo de total, fluxo de status e baixa de estoque

**Objetivo:** Criar pedidos com itens, validar estoque e controlar status de compra.

**Stack:** Java 21, Spring Boot, PostgreSQL, Spring Data JPA, JUnit, Docker

**O que vou aprender:**
- Transações com @Transactional
- Agregados simples
- Enums de status
- Cálculo de subtotal e total
- Consistência de estoque
- Regras de negócio reais

**Funcionalidades principais:**
- Criar pedido
- Adicionar múltiplos itens
- Calcular valor total
- Confirmar pedido
- Cancelar pedido
- Listar pedidos por cliente

**Como fazer:**
1. Criar entidades Order e OrderItem
2. Criar enum OrderStatus
3. Buscar cliente e produtos existentes
4. Validar estoque antes de confirmar
5. Reduzir estoque dentro de transação
6. Criar testes de estoque insuficiente, pedido sem item e cancelamento inválido

**Conceitos avaliados:**
- Transactions
- Aggregate
- State Machine básico
- Consistency
- Domain Rules


## 06 — Processamento de Pedidos com Kafka

**Nível:** Júnior+

**Foco:** Producer, Consumer, eventos, retry, DLQ e idempotência básica

**Objetivo:** Transformar processamento síncrono de pedidos em fluxo assíncrono baseado em eventos.

**Stack:** Java 21, Spring Boot, Apache Kafka, PostgreSQL, Docker Compose, JUnit

**O que vou aprender:**
- Publicação de eventos
- Consumo de mensagens
- Topics
- Consumer groups
- Retry
- Dead Letter Queue
- Correlation ID
- Idempotência

**Funcionalidades principais:**
- Publicar evento PedidoCriado
- Consumir evento em outro serviço
- Registrar processamento
- Reprocessar falhas
- Enviar mensagens inválidas para DLQ

**Como fazer:**
1. Criar DTO de evento PedidoCriadoEvent
2. Configurar Kafka no Docker Compose
3. Criar producer no Order Service
4. Criar consumer no Processing Service
5. Criar tabela de eventos processados
6. Adicionar correlationId nos logs
7. Testar mensagem duplicada e consumer com erro

**Conceitos avaliados:**
- Event Driven
- Kafka
- Retry
- DLQ
- Idempotency
- Async Processing


## 07 — Serviço de Notificações

**Nível:** Júnior+

**Foco:** Comunicação assíncrona, histórico, envio simulado, retries e desacoplamento

**Objetivo:** Enviar notificações quando pedidos mudarem de status sem travar o sistema principal.

**Stack:** Java 21, Spring Boot, Kafka, PostgreSQL, Docker, JUnit

**O que vou aprender:**
- Serviços desacoplados
- Eventos de domínio
- Histórico de notificações
- Retries
- Falhas externas
- Persistência de tentativas

**Funcionalidades principais:**
- Consumir eventos de pedido
- Enviar e-mail fake
- Registrar histórico
- Reprocessar notificações com falha
- Consultar notificações por cliente

**Como fazer:**
1. Criar evento PedidoStatusAlteradoEvent
2. Criar NotificationService
3. Criar adapter de envio fake
4. Persistir status PENDENTE, ENVIADA e FALHA
5. Criar retry manual ou automático
6. Testar evento duplicado e falha no envio

**Conceitos avaliados:**
- Observer
- Event Consumer
- Retry
- Decoupling
- Audit Trail


## 08 — API Gateway e Microsserviços

**Nível:** Júnior+

**Foco:** Separação de serviços, gateway, autenticação centralizada e comunicação interna

**Objetivo:** Separar o sistema em serviços menores e usar um Gateway como ponto único de entrada.

**Stack:** Java 21, Spring Boot, Spring Cloud Gateway, JWT, PostgreSQL, Docker Compose, OpenFeign

**O que vou aprender:**
- API Gateway
- Roteamento
- Validação de JWT no gateway
- Bancos separados por serviço
- Comunicação HTTP
- Timeout
- Resiliência básica

**Funcionalidades principais:**
- Gateway roteando requests
- Auth Service
- Customer Service
- Product Service
- Order Service
- Validação de token
- Logs de entrada

**Como fazer:**
1. Criar projeto gateway
2. Configurar rotas por path
3. Separar serviços por pasta
4. Criar Docker Compose com todos os bancos
5. Validar JWT no gateway
6. Fazer Order Service chamar Product Service
7. Documentar portas e rotas

**Conceitos avaliados:**
- Microservices
- Gateway
- Service Boundary
- Database per Service
- HTTP Communication


## 09 — Dashboard Operacional

**Nível:** Júnior+

**Foco:** SQL, métricas de negócio, agregações e performance de consulta

**Objetivo:** Criar endpoints de métricas para diretoria acompanhar vendas, clientes e pedidos.

**Stack:** Java 21, Spring Boot, PostgreSQL, SQL Nativo/JPQL, React simples opcional, JUnit

**O que vou aprender:**
- GROUP BY
- SUM
- COUNT
- AVG
- Filtros por período
- Relatórios
- Consultas otimizadas
- DTOs de dashboard

**Funcionalidades principais:**
- Total de pedidos
- Faturamento mensal
- Ticket médio
- Produtos mais vendidos
- Clientes mais ativos
- Pedidos por status

**Como fazer:**
1. Criar DashboardController
2. Criar queries agregadas
3. Criar DTOs de resposta
4. Ignorar pedidos cancelados no faturamento
5. Adicionar filtros obrigatórios por data
6. Testar períodos sem venda e divisão por zero

**Conceitos avaliados:**
- SQL Aggregation
- Reports
- Performance
- Business Metrics


## 10 — Qualidade e Testes Automatizados

**Nível:** Júnior+

**Foco:** JUnit, Mockito, MockMvc, Testcontainers, testes de API e CI

**Objetivo:** Adicionar uma camada sólida de testes para reduzir medo de alterar o sistema.

**Stack:** Java 21, JUnit 5, Mockito, MockMvc, Testcontainers, PostgreSQL, GitHub Actions

**O que vou aprender:**
- Pirâmide de testes
- Mocks
- Testes unitários
- Testes de integração
- Testes de controller
- Banco real em container
- Pipeline de CI

**Funcionalidades principais:**
- Testar services
- Testar controllers
- Testar repositories
- Testar autenticação
- Executar testes no CI
- Gerar cobertura básica

**Como fazer:**
1. Escolher projetos anteriores para testar
2. Criar testes unitários para regras de negócio
3. Criar testes com MockMvc para endpoints
4. Configurar Testcontainers
5. Criar workflow do GitHub Actions
6. Escrever README explicando como rodar testes

**Conceitos avaliados:**
- Unit Testing
- Integration Testing
- CI
- Regression
- Quality Gate


## 11 — Marketplace

**Nível:** Pleno

**Foco:** Domínio mais complexo, compradores, vendedores, avaliações, vendas e DDD básico

**Objetivo:** Construir uma plataforma onde vendedores anunciam produtos e compradores realizam compras.

**Stack:** Java 21, Spring Boot, PostgreSQL, Redis opcional, Kafka opcional, JUnit

**O que vou aprender:**
- Modelagem de domínio complexa
- DDD tático básico
- Agregados
- Separação por contexto
- Regras de autorização
- Avaliações vinculadas à compra

**Funcionalidades principais:**
- Cadastrar vendedor
- Cadastrar comprador
- Cadastrar produto por vendedor
- Comprar produto
- Avaliar produto
- Favoritar produto
- Listar vendas por vendedor

**Como fazer:**
1. Separar pacotes por domínio
2. Modelar Buyer, Seller, Product, Order e Review
3. Garantir que vendedor não compra próprio produto
4. Garantir que avaliação só existe após compra
5. Criar testes de regras complexas
6. Documentar decisões de domínio

**Conceitos avaliados:**
- DDD
- Aggregates
- Domain Rules
- Authorization
- Modeling


## 12 — Chat em Tempo Real

**Nível:** Pleno

**Foco:** WebSocket, STOMP, mensagens persistidas, usuário online/offline

**Objetivo:** Permitir comunicação em tempo real entre comprador e vendedor.

**Stack:** Java 21, Spring Boot, WebSocket, STOMP, PostgreSQL, React + TypeScript

**O que vou aprender:**
- WebSocket
- STOMP
- Canais privados
- Autenticação em socket
- Histórico paginado
- Estado online/offline

**Funcionalidades principais:**
- Criar conversa
- Enviar mensagem
- Receber em tempo real
- Listar histórico
- Marcar como lida
- Notificar usuário online

**Como fazer:**
1. Criar entidades Conversation e Message
2. Configurar WebSocket
3. Criar canais por usuário
4. Validar participantes da conversa
5. Persistir mensagens
6. Criar frontend simples de chat
7. Testar acesso indevido a conversa

**Conceitos avaliados:**
- Realtime
- WebSocket
- Pub/Sub
- Security
- Messaging


## 13 — Pagamentos com Webhook

**Nível:** Pleno

**Foco:** Integração externa, webhooks, idempotência, estados de pagamento

**Objetivo:** Simular gateway de pagamento e atualizar pedidos de forma segura.

**Stack:** Java 21, Spring Boot, PostgreSQL, Webhook fake, Kafka opcional, JUnit

**O que vou aprender:**
- Webhooks
- Idempotência
- Estados de pagamento
- Validação de valor
- Reprocessamento
- Integração externa resiliente

**Funcionalidades principais:**
- Criar cobrança
- Consultar pagamento
- Receber webhook
- Atualizar pedido
- Registrar tentativas
- Reprocessar webhook

**Como fazer:**
1. Criar Payment entity
2. Criar PaymentStatus enum
3. Criar endpoint de webhook
4. Salvar externalPaymentId
5. Ignorar webhook duplicado
6. Validar valor do pedido
7. Testar webhook fora de ordem

**Conceitos avaliados:**
- Webhook
- Idempotency
- External Integration
- Payment State Machine


## 14 — Observabilidade, Logs e Métricas

**Nível:** Pleno

**Foco:** Actuator, Micrometer, Prometheus, Grafana, logs estruturados e correlation ID

**Objetivo:** Deixar os serviços observáveis para encontrar problemas em produção.

**Stack:** Java 21, Spring Boot Actuator, Micrometer, Prometheus, Grafana, Loki/ELK, Docker

**O que vou aprender:**
- Health checks
- Métricas HTTP
- Métricas de JVM
- Logs estruturados
- Correlation ID
- Dashboards
- Alertas básicos

**Funcionalidades principais:**
- Expor /actuator/health
- Expor /actuator/prometheus
- Criar dashboard Grafana
- Adicionar correlationId por requisição
- Centralizar logs
- Criar métricas customizadas

**Como fazer:**
1. Adicionar Actuator e Micrometer
2. Configurar Prometheus
3. Configurar Grafana
4. Criar filtro de correlationId
5. Padronizar logs JSON
6. Criar dashboard com latência e erros
7. Simular falhas e observar

**Conceitos avaliados:**
- Observability
- Metrics
- Logging
- Monitoring
- Tracing básico


## 15 — Cache com Redis

**Nível:** Pleno

**Foco:** Cache aside, TTL, invalidação, fallback e performance

**Objetivo:** Melhorar performance de consultas pesadas usando cache sem quebrar consistência.

**Stack:** Java 21, Spring Boot, Redis, PostgreSQL, Docker Compose, JUnit

**O que vou aprender:**
- Cache Aside
- TTL
- Invalidação
- Fallback para banco
- Cache de dashboard
- Medição de performance

**Funcionalidades principais:**
- Cachear produto por ID
- Cachear lista de produtos
- Cachear dashboard
- Invalidar ao editar
- Configurar TTL
- Continuar funcionando sem Redis

**Como fazer:**
1. Adicionar Redis no Docker Compose
2. Configurar RedisTemplate ou Spring Cache
3. Cachear consultas de produto
4. Invalidar cache no update
5. Criar fallback quando Redis cair
6. Medir tempo antes/depois

**Conceitos avaliados:**
- Redis
- Cache Aside
- TTL
- Invalidation
- Performance


## 16 — SaaS Multiempresa

**Nível:** Sênior

**Foco:** Multi-tenancy, isolamento de dados, planos, permissões e limites por empresa

**Objetivo:** Transformar o sistema em uma plataforma SaaS usada por várias empresas com dados isolados.

**Stack:** Java 21, Spring Boot, PostgreSQL, JWT, Redis opcional, Docker, JUnit

**O que vou aprender:**
- Multi-tenancy
- Tenant ID
- RBAC por empresa
- Limites de plano
- Assinatura
- Isolamento de dados
- Testes de segurança

**Funcionalidades principais:**
- Criar empresa
- Criar usuários por empresa
- Definir planos
- Bloquear empresa suspensa
- Isolar clientes/produtos/pedidos por tenant
- Admin global e admin da empresa

**Como fazer:**
1. Criar entidade Organization/Tenant
2. Adicionar tenantId em entidades
3. Extrair tenant do JWT
4. Criar filtro para validar tenant
5. Aplicar tenant em queries
6. Criar testes provando que empresa A não acessa empresa B
7. Implementar limites por plano

**Conceitos avaliados:**
- SaaS
- Multi-tenancy
- Data Isolation
- RBAC
- Plans


## 17 — Pedidos Distribuídos com Saga e Outbox

**Nível:** Sênior

**Foco:** Consistência eventual, compensação, outbox, saga e idempotência em microsserviços

**Objetivo:** Coordenar pedido, estoque, pagamento e notificação sem transação distribuída tradicional.

**Stack:** Java 21, Spring Boot, Kafka, PostgreSQL, Docker Compose, Scheduler, JUnit

**O que vou aprender:**
- Saga Pattern
- Outbox Pattern
- Compensação
- Consistência eventual
- Eventos confiáveis
- Consumers idempotentes

**Funcionalidades principais:**
- Criar pedido
- Reservar estoque
- Processar pagamento
- Confirmar pedido
- Compensar falhas
- Publicar eventos via outbox

**Como fazer:**
1. Criar serviços Order, Stock, Payment e Notification
2. Criar tabela outbox em cada serviço
3. Publicar eventos após commit local
4. Criar orquestração ou coreografia de saga
5. Implementar compensação de estoque
6. Testar falha no pagamento e evento duplicado

**Conceitos avaliados:**
- Saga
- Outbox
- Eventual Consistency
- Distributed Systems
- Idempotency


## 18 — Motor de Workflow e Regras

**Nível:** Sênior

**Foco:** Regras dinâmicas, versionamento, execução, auditoria e padrões Strategy/Chain

**Objetivo:** Permitir que usuários configurem regras de negócio sem alterar código.

**Stack:** Java 21, Spring Boot, PostgreSQL, Kafka opcional, JUnit

**O que vou aprender:**
- Rule Engine
- Strategy Pattern
- Chain of Responsibility
- Versionamento
- Histórico de execução
- Validação de regra

**Funcionalidades principais:**
- Criar workflow
- Criar condições
- Criar ações
- Ativar/desativar
- Executar por evento
- Registrar histórico
- Versionar regras

**Como fazer:**
1. Modelar Workflow, Condition e Action
2. Criar operadores como EQUALS, GREATER_THAN e CONTAINS
3. Criar actions como SEND_NOTIFICATION e CHANGE_STATUS
4. Criar executor de workflow
5. Registrar input/output/erro
6. Testar regra mal configurada e múltiplas regras válidas

**Conceitos avaliados:**
- Rules Engine
- Strategy
- Chain of Responsibility
- Audit
- Versioning


## 19 — Plataforma de Processamento de Eventos

**Nível:** Sênior

**Foco:** Alta escala, ingestão de eventos, rate limit, Kafka, workers e observabilidade

**Objetivo:** Receber grande volume de eventos, validar, publicar, processar e medir falhas.

**Stack:** Java 21, Spring Boot, Kafka, Redis, PostgreSQL ou MongoDB, Prometheus, Docker

**O que vou aprender:**
- Ingestão de eventos
- Backpressure
- Rate limiting
- Workers
- Idempotência
- Métricas de volume
- DLQ

**Funcionalidades principais:**
- Receber eventos via API
- Validar schema
- Publicar no Kafka
- Processar em workers
- Ignorar duplicados
- Aplicar rate limit
- Expor métricas

**Como fazer:**
1. Criar endpoint /events
2. Definir EventEnvelope
3. Validar eventId único
4. Publicar no Kafka
5. Criar workers por tipo de evento
6. Criar Redis para rate limit
7. Medir eventos por segundo e falhas
8. Testar carga simples

**Conceitos avaliados:**
- Streaming
- Rate Limit
- Backpressure
- Async Workers
- High Throughput


## 20 — Plataforma Comercial Global

**Nível:** Sênior

**Foco:** Arquitetura completa com gateway, auth, domínio, Kafka, Redis, CI/CD e observabilidade

**Objetivo:** Integrar tudo em uma plataforma comercial próxima de um ambiente de empresa grande.

**Stack:** Java 21, Spring Boot, Spring Security, Spring Cloud Gateway, Kafka, PostgreSQL, Redis, Docker, GitHub Actions, Prometheus, Grafana, Testcontainers

**O que vou aprender:**
- Arquitetura de ponta a ponta
- Microsserviços
- Event Driven
- Segurança
- CI/CD
- Observabilidade
- Testes
- Resiliência

**Funcionalidades principais:**
- Auth
- Usuários
- Clientes
- Produtos
- Pedidos
- Pagamentos
- Notificações
- Relatórios
- Auditoria
- Métricas

**Como fazer:**
1. Definir arquitetura dos serviços
2. Criar contratos de API
3. Criar eventos Kafka
4. Configurar docker-compose geral
5. Adicionar gateway e auth
6. Integrar serviços principais
7. Adicionar Redis e observabilidade
8. Criar pipeline CI
9. Documentar decisões técnicas como ADRs

**Conceitos avaliados:**
- Enterprise Architecture
- Microservices
- Event Driven
- CI/CD
- Observability
- Resilience
- DDD
- Clean Architecture
