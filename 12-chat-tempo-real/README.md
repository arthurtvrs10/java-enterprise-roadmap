# 12 — Chat em Tempo Real

## Nível

**Pleno**

## Nome do projeto

**Chat em Tempo Real**

## Foco principal

WebSocket, STOMP, mensagens persistidas, usuário online/offline

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Permitir comunicação em tempo real entre comprador e vendedor.

## O que será usado

- Java 21
- Spring Boot
- WebSocket
- STOMP
- PostgreSQL
- React + TypeScript

## O que vou aprender neste projeto

- WebSocket
- STOMP
- Canais privados
- Autenticação em socket
- Histórico paginado
- Estado online/offline

## Requisitos funcionais

- [ ] Criar conversa
- [ ] Enviar mensagem
- [ ] Receber em tempo real
- [ ] Listar histórico
- [ ] Marcar como lida
- [ ] Notificar usuário online

## Endpoints esperados

- `POST /conversas`
- `GET /conversas`
- `GET /conversas/{id}/mensagens`
- `WebSocket /ws`

## Como fazer

1. Criar entidades Conversation e Message
2. Configurar WebSocket
3. Criar canais por usuário
4. Validar participantes da conversa
5. Persistir mensagens
6. Criar frontend simples de chat
7. Testar acesso indevido a conversa

## Conceitos avaliados

- Realtime
- WebSocket
- Pub/Sub
- Security
- Messaging

## Organização sugerida

```text
12-chat-tempo-real/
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
