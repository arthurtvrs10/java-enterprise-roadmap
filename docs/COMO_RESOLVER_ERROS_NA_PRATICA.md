# Como Resolver Erros na Prática

Erro faz parte do estudo.

## Passo 1 — Leia a mensagem

Não ignore o erro.

Procure:

- nome do erro;
- arquivo;
- linha;
- causa;
- stack trace.

## Passo 2 — Isole o problema

Pergunte:

```txt
O erro é de compilação?
O erro é de banco?
O erro é de Docker?
O erro é de autenticação?
O erro é de frontend?
```

## Passo 3 — Copie apenas a parte importante

Não pesquise 200 linhas.

Pesquise:

```txt
Cannot connect to database Spring Boot PostgreSQL
NestJS Prisma DATABASE_URL not found
React CORS error backend localhost
Docker port is already allocated
```

## Passo 4 — Teste uma coisa por vez

Não mude 10 arquivos ao mesmo tempo.

Mude uma coisa, teste, depois continue.

## Passo 5 — Documente

No `aprendizados.md`, escreva:

```txt
Erro:
Causa:
Como resolvi:
Como evitar:
```

## Tipos comuns

### Erro de porta

```txt
Port already in use
```

### Erro de banco

```txt
Connection refused
database does not exist
password authentication failed
```

### Erro de validação

```txt
Validation failed
Bad Request
```

### Erro de autenticação

```txt
401 Unauthorized
403 Forbidden
```

### Erro de CORS

```txt
Access to fetch has been blocked by CORS policy
```

## Regra

Todo erro resolvido vira aprendizado documentado.
