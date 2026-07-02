# Como Apresentar o Projeto em Entrevista

Use esta estrutura para explicar qualquer projeto.

## 1. Problema

Explique o contexto.

Exemplo:

> Este projeto simula uma empresa que controlava clientes em planilha e precisava de uma API para centralizar cadastro, busca e validação de dados.

## 2. Solução

Explique o que você construiu.

> Criei uma API REST com cadastro, listagem, edição, paginação, filtros e validação de CPF/e-mail únicos.

## 3. Tecnologias

Liste a stack.

> Usei Spring Boot/PostgreSQL ou NestJS/Prisma/PostgreSQL, Docker e testes automatizados.

## 4. Decisões técnicas

Explique escolhas.

> Separei controller, service, repository/ORM e DTOs para evitar regra de negócio no controller.

## 5. Problemas encontrados

Mostre maturidade.

> Um problema foi lidar com duplicidade e padronização de erros. Resolvi criando tratamento global de exceções.

## 6. Melhorias futuras

Mostre visão.

> Eu adicionaria auditoria, cache, mais testes de integração e CI/CD mais completo.
