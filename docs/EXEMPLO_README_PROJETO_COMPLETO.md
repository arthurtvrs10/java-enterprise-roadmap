# Exemplo de README de Projeto Completo

# CRM de Clientes

## Nível

Júnior

## Contexto

Uma empresa controla clientes em planilha e precisa substituir esse processo por uma API.

## Objetivo

Criar uma API para cadastrar, listar, buscar, editar e inativar clientes.

## Tecnologias

- Java + Spring Boot ou Node + NestJS
- PostgreSQL
- Docker
- Testes automatizados

## Requisitos Funcionais

- Cadastrar cliente
- Listar clientes
- Buscar por ID
- Buscar por nome
- Editar cliente
- Inativar cliente
- Paginar resultados

## Regras de Negócio

- CPF deve ser único
- E-mail deve ser único
- Nome é obrigatório
- Cliente criado começa como ativo
- Cliente inexistente deve retornar 404

## Endpoints

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/customers` | Cadastra cliente |
| GET | `/customers` | Lista clientes |
| GET | `/customers/{id}` | Busca cliente |
| PUT | `/customers/{id}` | Atualiza cliente |
| DELETE | `/customers/{id}` | Inativa cliente |

## Como rodar

```bash
docker compose up -d
```

## Como testar

```bash
# Java
./mvnw test

# Node
npm test
```

## Decisões técnicas

- Usei DTOs para separar entrada e saída.
- Usei service para concentrar regras de negócio.
- Usei constraint única no banco para CPF e e-mail.

## Melhorias futuras

- Auditoria
- Exportação CSV
- Histórico de alterações
- Testes de integração mais completos
