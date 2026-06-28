# Padrão de Projeto

Cada projeto deve seguir a mesma organização para facilitar leitura e evolução.

## Estrutura mínima

```txt
nome-do-projeto/
├── README.md
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── Dockerfile
├── frontend/
│   └── README.md
├── docs/
│   ├── requisitos.md
│   ├── regras-de-negocio.md
│   ├── endpoints.md
│   ├── modelo-banco.md
│   ├── casos-de-borda.md
│   ├── decisoes-tecnicas.md
│   └── aprendizados.md
├── postman/
├── docker-compose.yml
└── .env.example
```

## Backend

Evite misturar regra de negócio no controller.

Padrão recomendado:

```txt
controller -> service -> repository -> database
```

Use DTOs para entrada e saída.

Não exponha entidades diretamente na API.

## Documentação obrigatória

Todo projeto precisa explicar:

- O problema
- A solução
- Como rodar
- Como testar
- Quais tecnologias usa
- Quais regras foram implementadas
- Quais decisões técnicas foram tomadas
