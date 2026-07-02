# Padrão de Erros da API

Todas as APIs devem retornar erros em formato consistente.

## Formato sugerido

```json
{
  "timestamp": "2026-07-02T10:00:00",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "path": "/customers",
  "details": [
    {
      "field": "email",
      "message": "must be a valid email"
    }
  ]
}
```

## Erros comuns

### Validação

Status: `400`

Quando campos obrigatórios faltam ou estão inválidos.

### Não autenticado

Status: `401`

Quando não há token ou o token é inválido.

### Sem permissão

Status: `403`

Quando o usuário está autenticado, mas não pode acessar o recurso.

### Não encontrado

Status: `404`

Quando o recurso não existe.

### Conflito

Status: `409`

Quando há duplicidade, como CPF ou e-mail já cadastrado.

## Regras

- Não retornar stack trace para o usuário.
- Não retornar senha, token ou dados sensíveis.
- Registrar erro nos logs.
- Retornar mensagens claras.
