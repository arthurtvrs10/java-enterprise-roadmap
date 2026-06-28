# API Gateway e Microsserviços

## Nível

**Júnior+**

## Foco principal

Gateway, roteamento, JWT, serviços separados

## Frontend necessário?

**Não obrigatório**

## Contexto

Este projeto faz parte do Java Enterprise Roadmap. Ele simula uma demanda real de empresa, onde o objetivo não é criar algo bonito, mas sim implementar uma solução funcional, testável e bem documentada.

## Objetivo

Construir uma solução prática aplicando conceitos de Java, Spring Boot, banco de dados, APIs REST, testes, Docker e boas práticas de engenharia de software.

## O que será usado

A stack pode variar de acordo com o projeto, mas a base recomendada é:

- Java 21
- Spring Boot
- Spring Web
- Spring Data JPA
- Spring Validation
- PostgreSQL
- Docker
- Docker Compose
- JUnit
- Mockito
- Testcontainers quando fizer sentido

Projetos mais avançados podem usar:

- Spring Security
- JWT
- Kafka
- Redis
- WebSocket
- Prometheus
- Grafana
- Spring Cloud Gateway

## Como fazer

### 1. Ler o enunciado

Antes de programar, leia o README e os documentos da pasta `docs`.

### 2. Modelar o domínio

Identifique:

- Entidades
- Atributos
- Relacionamentos
- Regras de negócio
- Fluxos principais
- Casos de borda

### 3. Criar o backend

Organização sugerida:

```txt
backend/
├── src/main/java/
│   └── com/roadmap/08apigatewaymicrosservicos/
│       ├── controller/
│       ├── service/
│       ├── repository/
│       ├── entity/
│       ├── dto/
│       ├── mapper/
│       ├── exception/
│       └── config/
├── src/test/java/
├── pom.xml
└── Dockerfile
```

### 4. Criar os endpoints

Documente cada endpoint em `docs/endpoints.md`.

### 5. Criar testes

Crie pelo menos:

- Testes unitários de service
- Testes de validação
- Testes de controller
- Testes de integração quando necessário

### 6. Criar Docker Compose

O projeto deve conseguir subir suas dependências com Docker.

### 7. Documentar aprendizados

Atualize `docs/aprendizados.md` com tudo que você praticou.

## Checklist de entrega

- [ ] README atualizado
- [ ] Requisitos documentados
- [ ] Regras de negócio documentadas
- [ ] Casos de borda documentados
- [ ] Endpoints documentados
- [ ] Modelo de banco documentado
- [ ] Backend implementado
- [ ] Validações implementadas
- [ ] Tratamento de erros implementado
- [ ] Testes criados
- [ ] Docker Compose configurado
- [ ] `.env.example` criado
- [ ] Aprendizados documentados
- [ ] Commits organizados

## Entrega esperada

Ao terminar este projeto, você deve conseguir explicar:

- Qual problema ele resolve
- Como o domínio foi modelado
- Quais regras foram implementadas
- Quais endpoints existem
- Como rodar o projeto
- Como testar o projeto
- Quais decisões técnicas foram tomadas
- O que você aprendeu
