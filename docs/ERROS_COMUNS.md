# Erros Comuns e Como Resolver

## 1. Porta 5432 já está em uso

Erro comum ao subir PostgreSQL.

Pesquise:

```txt
Docker PostgreSQL port already allocated 5432
```

Solução possível:

- parar outro PostgreSQL;
- mudar a porta no docker-compose.

---

## 2. Java version errada

Erro:

```txt
Unsupported class file major version
```

Pesquise:

```txt
maven java version unsupported class file major version
```

Verifique:

```bash
java -version
```

---

## 3. Banco não conecta

Verifique:

- usuário;
- senha;
- nome do banco;
- porta;
- container rodando.

Comando:

```bash
docker ps
```

---

## 4. Entity não cria tabela

Verifique:

- anotação `@Entity`;
- configuração do banco;
- `spring.jpa.hibernate.ddl-auto`;
- package scanning.

Pesquise:

```txt
Spring Boot JPA entity not creating table
```

---

## 5. Erro 403 no Spring Security

Significa que o usuário está autenticado, mas não tem permissão.

Pesquise:

```txt
Spring Security 403 forbidden JWT roles
```

---

## 6. Erro 401

Significa que não está autenticado.

Verifique:

- token enviado;
- header Authorization;
- prefixo Bearer;
- token expirado.

Formato correto:

```txt
Authorization: Bearer SEU_TOKEN
```

---

## 7. CORS no frontend

Erro comum quando React chama API Spring.

Pesquise:

```txt
Spring Boot CORS React localhost
```

---

## 8. Docker não sobe

Rode:

```bash
docker compose logs -f
```

Leia a mensagem do erro.

Pesquise a mensagem exata.

---

## 9. Teste falha mas aplicação funciona

Isso pode indicar:

- teste mal configurado;
- mock errado;
- contexto Spring pesado;
- dados esperados incorretos.

Pesquise:

```txt
Spring Boot Mockito test service example
MockMvc test validation error
```

---

## 10. Kafka não conecta

Verifique:

- Kafka rodando;
- porta correta;
- bootstrap server;
- tópico criado;
- Docker Compose correto.

Pesquise:

```txt
Spring Boot Kafka connection refused docker compose
```
