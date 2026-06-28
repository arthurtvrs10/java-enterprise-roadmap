# Padrão de projeto

Todos os projetos devem seguir um padrão mínimo de organização.

## Estrutura

```text
projeto/
├── README.md
├── backend/
├── frontend/
├── docs/
├── docker-compose.yml
└── .env.example
```

## Backend

O backend deve ter separação clara:

```text
src/main/java/com/roadmap/projeto/
├── api/
│   ├── controller/
│   ├── dto/
│   └── exception/
├── domain/
│   ├── model/
│   ├── service/
│   └── repository/
├── infra/
│   ├── persistence/
│   ├── security/
│   └── config/
└── Application.java
```

## README obrigatório de cada projeto

Cada README deve conter:

- Nome do projeto
- Nível
- Contexto
- Objetivo
- O que será usado
- O que será aprendido
- Requisitos funcionais
- Regras de negócio
- Endpoints
- Modelo de dados
- Como rodar
- Como testar
- Checklist de entrega
- Melhorias futuras

## Critério de qualidade

Um projeto não deve ser considerado finalizado apenas porque "funciona na minha máquina".

Ele precisa ser entendível, executável, testável e documentado.
