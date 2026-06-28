# Checklist técnico geral

Use este checklist antes de considerar qualquer projeto finalizado.

## Código

- [ ] Código separado por responsabilidade
- [ ] Controller não contém regra de negócio
- [ ] Service contém regra de negócio
- [ ] Repository apenas acessa dados
- [ ] DTOs não expõem entidade diretamente
- [ ] Exceptions são tratadas globalmente
- [ ] Nomes de classes e métodos são claros

## API

- [ ] Endpoints seguem padrão REST
- [ ] Status HTTP corretos
- [ ] Erros retornam mensagens úteis
- [ ] Paginação onde necessário
- [ ] Filtros documentados
- [ ] Swagger/OpenAPI, se possível

## Banco

- [ ] Entidades bem modeladas
- [ ] Constraints importantes no banco
- [ ] Índices quando necessário
- [ ] Migrations com Flyway/Liquibase, se possível
- [ ] Não há dados sensíveis expostos

## Testes

- [ ] Testes unitários
- [ ] Testes de integração
- [ ] Testes de erro
- [ ] Testes de caso de borda
- [ ] Testes rodam localmente
- [ ] Testes rodam no CI

## Docker

- [ ] Docker Compose sobe as dependências
- [ ] .env.example existe
- [ ] README explica como rodar
- [ ] Não há senha real versionada

## GitHub

- [ ] README completo
- [ ] Commits organizados
- [ ] Issues ou checklist de tarefas
- [ ] PRs para revisão própria
- [ ] Documentação de decisões técnicas
