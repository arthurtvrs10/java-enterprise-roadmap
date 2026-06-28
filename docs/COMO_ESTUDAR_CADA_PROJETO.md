# Como Estudar Cada Projeto

Cada projeto deve ser feito em etapas. Não tente implementar tudo de uma vez.

---

## Etapa 1 — Entender o problema

Antes de programar, responda:

- Qual problema este sistema resolve?
- Quem usa esse sistema?
- Quais dados precisam ser salvos?
- Quais ações o usuário pode fazer?
- Quais erros podem acontecer?

Exemplo no CRM:

```txt
Problema: empresa controla clientes em planilha.
Usuário: funcionário administrativo.
Dados: nome, CPF, e-mail, telefone, status.
Ações: cadastrar, editar, listar, buscar, inativar.
Erros: CPF duplicado, e-mail inválido, cliente inexistente.
```

---

## Etapa 2 — Modelar entidades

Liste as entidades.

Exemplo:

```txt
Cliente
```

Depois liste atributos:

```txt
id
nome
cpf
email
telefone
status
createdAt
updatedAt
```

---

## Etapa 3 — Criar os endpoints

Antes de codar, escreva os endpoints.

Exemplo:

```txt
POST /clientes
GET /clientes
GET /clientes/{id}
PUT /clientes/{id}
DELETE /clientes/{id}
```

---

## Etapa 4 — Criar regras de negócio

Liste regras antes de programar.

Exemplo:

```txt
CPF não pode repetir.
E-mail não pode repetir.
Nome é obrigatório.
Cliente novo começa como ATIVO.
```

---

## Etapa 5 — Criar backend mínimo

Ordem recomendada:

```txt
Entity
Repository
DTO
Service
Controller
Exception Handler
Tests
```

---

## Etapa 6 — Testar manualmente

Use Postman ou Insomnia.

Teste:

- cadastro válido;
- cadastro inválido;
- busca existente;
- busca inexistente;
- duplicidade;
- paginação.

---

## Etapa 7 — Criar testes automatizados

Comece pelos services.

Exemplo:

```txt
Deve cadastrar cliente válido.
Não deve cadastrar CPF duplicado.
Não deve cadastrar e-mail inválido.
Deve lançar erro ao buscar cliente inexistente.
```

---

## Etapa 8 — Documentar aprendizados

Ao terminar, preencha:

```txt
docs/aprendizados.md
```

Explique:

- o que aprendeu;
- onde teve dificuldade;
- como resolveu;
- o que faria diferente.

---

## Etapa 9 — Fazer commit

Faça commits pequenos.

Exemplo:

```bash
git add .
git commit -m "feat(customer): add customer creation"
```

---

## Etapa 10 — Revisar antes de avançar

Checklist:

- [ ] Entendi o problema?
- [ ] Modelei as entidades?
- [ ] Criei endpoints?
- [ ] Apliquei regras?
- [ ] Testei erros?
- [ ] Documentei?
- [ ] Consigo explicar?

Se sim, avance.
