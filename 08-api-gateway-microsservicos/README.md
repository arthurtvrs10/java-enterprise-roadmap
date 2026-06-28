# 08 — API Gateway e Microsserviços

## Nível

**Júnior+**

## Nome do projeto

**API Gateway e Microsserviços**

## Foco principal

Separação de serviços, gateway, autenticação centralizada e comunicação interna

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Separar o sistema em serviços menores e usar um Gateway como ponto único de entrada.

## O que será usado

- Java 21
- Spring Boot
- Spring Cloud Gateway
- JWT
- PostgreSQL
- Docker Compose
- OpenFeign

## O que vou aprender neste projeto

- API Gateway
- Roteamento
- Validação de JWT no gateway
- Bancos separados por serviço
- Comunicação HTTP
- Timeout
- Resiliência básica

## Requisitos funcionais

- [ ] Gateway roteando requests
- [ ] Auth Service
- [ ] Customer Service
- [ ] Product Service
- [ ] Order Service
- [ ] Validação de token
- [ ] Logs de entrada

## Endpoints esperados

- `POST /auth/login`
- `GET /customers/** via gateway`
- `GET /products/** via gateway`
- `POST /orders/** via gateway`

## Como fazer

1. Criar projeto gateway
2. Configurar rotas por path
3. Separar serviços por pasta
4. Criar Docker Compose com todos os bancos
5. Validar JWT no gateway
6. Fazer Order Service chamar Product Service
7. Documentar portas e rotas

## Conceitos avaliados

- Microservices
- Gateway
- Service Boundary
- Database per Service
- HTTP Communication

## Organização sugerida

```text
08-api-gateway-microsservicos/
├── README.md
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── Dockerfile
├── frontend/
│   ├── src/
│   └── package.json
├── docs/
│   ├── regras-de-negocio.md
│   ├── endpoints.md
│   ├── modelo-banco.md
│   └── decisoes-tecnicas.md
├── docker-compose.yml
└── .env.example
```

## Documentação obrigatória

Na pasta `docs/`, documentar:

- Regras de negócio
- Casos de borda
- Modelo de banco de dados
- Endpoints
- Decisões técnicas
- Melhorias futuras

## Como rodar

Quando o projeto for implementado, preencher os comandos reais aqui.

Exemplo:

```bash
docker compose up -d
cd backend
./mvnw spring-boot:run
```

## Como testar

Quando os testes forem implementados:

```bash
cd backend
./mvnw test
```

## Checklist de entrega

- [ ] Código criado
- [ ] Banco configurado
- [ ] Docker Compose funcionando
- [ ] Endpoints implementados
- [ ] Validações implementadas
- [ ] Tratamento de erros implementado
- [ ] Testes principais criados
- [ ] README atualizado
- [ ] Documentação técnica preenchida
- [ ] Commits organizados

## Melhorias futuras

Depois que a versão básica funcionar, evoluir com:

- Mais testes
- Observabilidade
- Logs estruturados
- Melhor tratamento de erros
- CI/CD
- Frontend simples
- Documentação OpenAPI/Swagger
