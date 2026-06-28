# 07 — Serviço de Notificações

## Nível

**Júnior+**

## Nome do projeto

**Serviço de Notificações**

## Foco principal

Comunicação assíncrona, histórico, envio simulado, retries e desacoplamento

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Enviar notificações quando pedidos mudarem de status sem travar o sistema principal.

## O que será usado

- Java 21
- Spring Boot
- Kafka
- PostgreSQL
- Docker
- JUnit

## O que vou aprender neste projeto

- Serviços desacoplados
- Eventos de domínio
- Histórico de notificações
- Retries
- Falhas externas
- Persistência de tentativas

## Requisitos funcionais

- [ ] Consumir eventos de pedido
- [ ] Enviar e-mail fake
- [ ] Registrar histórico
- [ ] Reprocessar notificações com falha
- [ ] Consultar notificações por cliente

## Endpoints esperados

- `GET /clientes/{id}/notificacoes`
- `POST /notificacoes/{id}/reenviar`

## Como fazer

1. Criar evento PedidoStatusAlteradoEvent
2. Criar NotificationService
3. Criar adapter de envio fake
4. Persistir status PENDENTE, ENVIADA e FALHA
5. Criar retry manual ou automático
6. Testar evento duplicado e falha no envio

## Conceitos avaliados

- Observer
- Event Consumer
- Retry
- Decoupling
- Audit Trail

## Organização sugerida

```text
07-notificacoes/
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
