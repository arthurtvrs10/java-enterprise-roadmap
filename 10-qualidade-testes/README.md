# 10 — Qualidade e Testes Automatizados

## Nível

**Júnior+**

## Nome do projeto

**Qualidade e Testes Automatizados**

## Foco principal

JUnit, Mockito, MockMvc, Testcontainers, testes de API e CI

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Adicionar uma camada sólida de testes para reduzir medo de alterar o sistema.

## O que será usado

- Java 21
- JUnit 5
- Mockito
- MockMvc
- Testcontainers
- PostgreSQL
- GitHub Actions

## O que vou aprender neste projeto

- Pirâmide de testes
- Mocks
- Testes unitários
- Testes de integração
- Testes de controller
- Banco real em container
- Pipeline de CI

## Requisitos funcionais

- [ ] Testar services
- [ ] Testar controllers
- [ ] Testar repositories
- [ ] Testar autenticação
- [ ] Executar testes no CI
- [ ] Gerar cobertura básica

## Endpoints esperados

- `Não é um produto isolado: aplicar testes nos projetos 01 a 09`

## Como fazer

1. Escolher projetos anteriores para testar
2. Criar testes unitários para regras de negócio
3. Criar testes com MockMvc para endpoints
4. Configurar Testcontainers
5. Criar workflow do GitHub Actions
6. Escrever README explicando como rodar testes

## Conceitos avaliados

- Unit Testing
- Integration Testing
- CI
- Regression
- Quality Gate

## Organização sugerida

```text
10-qualidade-testes/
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
