# Guia de Code Review

Use este guia para revisar seu próprio código.

## Organização

- O controller está simples?
- A regra de negócio está no service/use case?
- Os DTOs existem?
- Os nomes fazem sentido?
- O código está fácil de ler?

## Segurança

- Senhas estão criptografadas?
- Token está protegido?
- Rotas privadas exigem autenticação?
- Dados sensíveis não aparecem em logs?

## Banco

- Existem constraints?
- Relacionamentos estão corretos?
- Campos obrigatórios estão definidos?
- Há migrations?

## Testes

- Existe teste do caminho feliz?
- Existe teste de erro?
- Existe teste de regra importante?

## Documentação

- README explica como rodar?
- Endpoints estão documentados?
- Regras de negócio estão documentadas?
- Aprendizados foram preenchidos?
