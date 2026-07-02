# Padrão de Segurança

## Senhas

Nunca salve senha em texto puro.

Use:

Java:

```txt
BCryptPasswordEncoder ou PBKDF2
```

Node:

```txt
bcrypt ou argon2
```

## JWT

Token deve conter apenas dados necessários.

Evite colocar:

- senha;
- CPF;
- dados sensíveis;
- permissões gigantes.

## Headers

Rotas protegidas devem receber:

```txt
Authorization: Bearer TOKEN
```

## Roles

Exemplo:

```txt
ADMIN
USER
MANAGER
SELLER
CUSTOMER
```

## Boas práticas

- Validar entrada.
- Proteger rotas privadas.
- Não expor stack trace.
- Não logar senha/token.
- Usar `.env`.
- Não commitar `.env`.
- Implementar CORS com cuidado.
