# 15 — Cache com Redis

## Nível

**Pleno**

## Nome do projeto

**Cache com Redis**

## Foco principal

Cache aside, TTL, invalidação, fallback e performance

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Melhorar performance de consultas pesadas usando cache sem quebrar consistência.

## O que será usado

- Java 21
- Spring Boot
- Redis
- PostgreSQL
- Docker Compose
- JUnit

## O que vou aprender neste projeto

- Cache Aside
- TTL
- Invalidação
- Fallback para banco
- Cache de dashboard
- Medição de performance

## Requisitos funcionais

- [ ] Cachear produto por ID
- [ ] Cachear lista de produtos
- [ ] Cachear dashboard
- [ ] Invalidar ao editar
- [ ] Configurar TTL
- [ ] Continuar funcionando sem Redis

## Endpoints esperados

- `GET /produtos/{id}`
- `GET /produtos`
- `GET /dashboard/resumo`

## Como fazer

1. Adicionar Redis no Docker Compose
2. Configurar RedisTemplate ou Spring Cache
3. Cachear consultas de produto
4. Invalidar cache no update
5. Criar fallback quando Redis cair
6. Medir tempo antes/depois

## Conceitos avaliados

- Redis
- Cache Aside
- TTL
- Invalidation
- Performance

## Organização sugerida

```text
15-cache-redis/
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
