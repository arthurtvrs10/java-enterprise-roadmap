# 02 — Autenticação e Autorização JWT

## Nível

**Júnior**

## Nome do projeto

**Autenticação e Autorização JWT**

## Foco principal

Spring Security, JWT, roles, senhas criptografadas e rotas protegidas

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Criar autenticação real para proteger APIs e diferenciar usuários comuns de administradores.

## O que será usado

- Java 21
- Spring Boot
- Spring Security
- JWT
- PostgreSQL
- PBKDF2 ou BCrypt
- JUnit
- Docker

## O que vou aprender neste projeto

- Fluxo de login
- Geração e validação de JWT
- Autorização por roles
- Criptografia de senha
- Filtros de segurança
- Erros 401 e 403
- Proteção de endpoints

## Requisitos funcionais

- [ ] Registrar usuário
- [ ] Login
- [ ] Gerar access token
- [ ] Acessar perfil autenticado
- [ ] Criar roles USER e ADMIN
- [ ] Proteger rotas administrativas
- [ ] Alterar senha

## Endpoints esperados

- `POST /auth/register`
- `POST /auth/login`
- `GET /me`
- `PATCH /me/password`
- `GET /admin/users`

## Como fazer

1. Criar entidade User
2. Criar enum Role
3. Configurar PasswordEncoder
4. Criar AuthController
5. Criar JwtService
6. Criar filtro de autenticação
7. Configurar SecurityFilterChain
8. Criar testes para login válido, token inválido e acesso proibido

## Conceitos avaliados

- Authentication
- Authorization
- JWT
- Security Filter
- RBAC
- Password Hashing

## Organização sugerida

```text
02-auth-jwt/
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
