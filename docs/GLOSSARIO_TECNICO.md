# Glossário Técnico

Este glossário existe para ajudar quem ainda não conhece os termos usados nos projetos.

## API

Um conjunto de endpoints que permite que sistemas conversem entre si.

Exemplo:

```txt
Frontend chama API -> API busca dados no banco -> API retorna JSON
```

## REST

Estilo de construção de APIs usando HTTP.

Exemplo:

```txt
GET /clientes
POST /clientes
PUT /clientes/1
DELETE /clientes/1
```

## Endpoint

Uma URL da API que executa uma ação.

Exemplo:

```txt
POST /api/clientes
```

## JSON

Formato usado para enviar e receber dados.

Exemplo:

```json
{
  "nome": "Arthur",
  "email": "arthur@email.com"
}
```

## DTO

Objeto usado para entrada ou saída de dados da API.

Você usa DTO para não expor diretamente sua entidade do banco.

## Entity

Classe Java que representa uma tabela do banco.

## Repository

Camada responsável por acessar o banco de dados.

## Service

Camada onde ficam as regras de negócio.

## Controller

Camada que recebe requisições HTTP.

## JPA

Tecnologia usada para mapear classes Java para tabelas do banco.

## Spring Boot

Framework que facilita criar aplicações Java.

## Bean Validation

Validação de campos.

Exemplo:

```java
@NotBlank
@Email
```

## Exception Handler

Classe que centraliza tratamento de erros da API.

## JWT

Token usado para autenticação.

## Role

Papel do usuário.

Exemplo:

```txt
ADMIN
USER
```

## Docker

Ferramenta para rodar aplicações e bancos em containers.

## Docker Compose

Ferramenta para subir vários containers juntos.

## Kafka

Ferramenta de mensageria usada para comunicação assíncrona.

## Redis

Banco em memória usado para cache.

## CI/CD

Pipeline automático para testar e validar código no GitHub.

## Pull Request

Pedido de revisão de uma alteração antes de entrar na branch principal.

## Teste unitário

Teste pequeno que valida uma regra isolada.

## Teste de integração

Teste que valida várias partes funcionando juntas.

## Testcontainers

Biblioteca que permite rodar banco real em containers durante testes.
