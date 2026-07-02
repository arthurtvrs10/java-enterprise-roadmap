# Como Ler Documentação Oficial

Iniciantes geralmente tentam ler documentação como se fosse um livro. Isso costuma travar.

Documentação deve ser usada como mapa e consulta.

## Método correto

### 1. Leia a introdução

Procure:

- o que é a ferramenta;
- para que serve;
- exemplo mínimo.

### 2. Faça o exemplo mais simples

Não tente adaptar para o projeto logo de cara.

Faça primeiro o exemplo oficial funcionar.

### 3. Volte para seu projeto

Depois de entender o exemplo, adapte aos poucos.

### 4. Pesquise palavras-chave

Exemplo no NestJS:

```txt
docs.nestjs.com validation pipe
docs.nestjs.com guards
docs.nestjs.com exception filters
```

Exemplo no Spring:

```txt
Spring Boot validation
Spring Boot exception handler
Spring Data JPA pagination
```

## O que não fazer

Evite:

- tentar ler 300 páginas antes de codar;
- copiar código sem entender;
- pular a introdução;
- misturar 5 tutoriais diferentes ao mesmo tempo;
- trocar de tecnologia quando aparece erro.

## Técnica dos 3 níveis

Para cada assunto, responda:

### Nível 1

O que é?

### Nível 2

Para que serve?

### Nível 3

Como uso no meu projeto?

Exemplo:

```txt
DTO
1. É um objeto de transferência de dados.
2. Serve para controlar entrada e saída da API.
3. Vou usar CreateCustomerRequest/CreateCustomerDto no cadastro de cliente.
```
