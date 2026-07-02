# Padrão de API REST

## Convenção de URLs

Use substantivos no plural:

```txt
GET /customers
POST /customers
GET /customers/{id}
PUT /customers/{id}
PATCH /customers/{id}/status
DELETE /customers/{id}
```

Evite verbos na URL:

```txt
ERRADO: POST /createCustomer
CERTO: POST /customers
```

## Status HTTP

| Situação | Status |
|---|---|
| Criado com sucesso | 201 |
| Busca/listagem com sucesso | 200 |
| Atualização com sucesso | 200 ou 204 |
| Exclusão com sucesso | 204 |
| Dados inválidos | 400 |
| Não autenticado | 401 |
| Sem permissão | 403 |
| Não encontrado | 404 |
| Duplicidade/conflito | 409 |
| Erro inesperado | 500 |

## Paginação

Use:

```txt
GET /customers?page=0&size=10&sort=name,asc
```

Resposta sugerida:

```json
{
  "items": [],
  "page": 0,
  "size": 10,
  "totalItems": 100,
  "totalPages": 10
}
```

## Filtros

Use query params:

```txt
GET /products?name=mouse&status=ACTIVE&categoryId=123
```

## Versionamento

Quando o projeto crescer, use:

```txt
/api/v1/customers
/api/v2/customers
```
