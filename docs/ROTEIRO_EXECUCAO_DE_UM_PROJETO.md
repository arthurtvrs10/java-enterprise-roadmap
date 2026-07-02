# Roteiro de Execução de um Projeto

Use este roteiro em todos os projetos.

## Etapa 1 — Preparar

- [ ] Criar branch.
- [ ] Ler README.
- [ ] Ler guia para iniciantes.
- [ ] Ler enunciado.
- [ ] Abrir `task-list.md`.

## Etapa 2 — Entender

Responda:

```txt
Qual problema este projeto resolve?
Quem usa?
Quais dados salva?
Quais ações permite?
Quais erros podem acontecer?
```

## Etapa 3 — Modelar

Crie uma lista:

```txt
Entidades:
- Customer
- Product
- Order
```

Depois atributos:

```txt
Customer:
- id
- name
- email
- cpf
- status
```

Depois relacionamentos:

```txt
Customer tem muitos Orders
Order tem muitos OrderItems
Product aparece em muitos OrderItems
```

## Etapa 4 — Definir endpoints

Antes de codar, escreva:

```txt
POST /customers
GET /customers
GET /customers/{id}
PUT /customers/{id}
DELETE /customers/{id}
```

## Etapa 5 — Implementar mínimo

Primeiro faça funcionar o caminho feliz.

Depois adicione:

- validações;
- erros;
- testes;
- documentação.

## Etapa 6 — Testar manualmente

Teste no Postman:

- cadastro válido;
- campo vazio;
- duplicidade;
- busca inexistente;
- atualização;
- exclusão/inativação.

## Etapa 7 — Testar automaticamente

Crie testes para as regras importantes.

## Etapa 8 — Documentar

Atualize:

```txt
requisitos.md
regras-de-negocio.md
endpoints.md
modelo-banco.md
casos-de-borda.md
decisoes-tecnicas.md
aprendizados.md
```

## Etapa 9 — Revisar

Use:

```txt
docs/GUIA_DE_CODE_REVIEW.md
docs/DEFINITION_OF_DONE.md
docs/RUBRICA_AVALIACAO.md
```

## Etapa 10 — Apresentar

Explique o projeto como se estivesse em entrevista.
