# 03 — Storage de Arquivos

## Nível

**Júnior**

## Nome do projeto

**Storage de Arquivos**

## Foco principal

Upload/download seguro, metadados, validação de arquivos e segurança

## Contexto do desafio

Este projeto simula uma demanda real de empresa. A ideia é construir uma solução funcional, organizada, testável e documentada, sem gastar tempo com aparência visual desnecessária.

O foco não é criar uma interface bonita.  
O foco é aprender os conceitos técnicos usados em aplicações profissionais.

## Objetivo

Permitir que usuários anexem documentos e imagens com segurança, sem expor caminhos internos do servidor.

## O que será usado

- Java 21
- Spring Boot
- Multipart File
- PostgreSQL
- File System local
- Spring Security
- JUnit

## O que vou aprender neste projeto

- Multipart upload
- Validação de MIME type
- Controle de tamanho
- Geração de nomes únicos
- Download protegido
- Metadados de arquivo
- Path traversal e segurança

## Requisitos funcionais

- [ ] Upload de arquivo
- [ ] Download protegido
- [ ] Listar arquivos por cliente
- [ ] Excluir arquivo
- [ ] Validar PDF, PNG e JPG
- [ ] Bloquear arquivos maiores que 20MB

## Endpoints esperados

- `POST /clientes/{id}/arquivos`
- `GET /clientes/{id}/arquivos`
- `GET /arquivos/{id}/download`
- `DELETE /arquivos/{id}`

## Como fazer

1. Criar entidade FileMetadata
2. Configurar pasta de armazenamento
3. Criar FileStorageService
4. Validar extensão e MIME type
5. Salvar metadados no banco
6. Criar endpoint de download com autenticação
7. Criar testes para arquivo inválido, arquivo grande e download inexistente

## Conceitos avaliados

- Multipart
- Streams
- File IO
- Security
- Metadata
- Validation

## Organização sugerida

```text
03-file-storage/
├── README.md
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── Dockerfile
├── frontend/
│   ├── src/
│   └── package.json
├── docs/
│   ├── regras-de-negocio.md
│   ├── endpoints.md
│   ├── modelo-banco.md
│   └── decisoes-tecnicas.md
├── docker-compose.yml
└── .env.example
```

## Documentação obrigatória

Na pasta `docs/`, documentar:

- Regras de negócio
- Casos de borda
- Modelo de banco de dados
- Endpoints
- Decisões técnicas
- Melhorias futuras

## Como rodar

Quando o projeto for implementado, preencher os comandos reais aqui.

Exemplo:

```bash
docker compose up -d
cd backend
./mvnw spring-boot:run
```

## Como testar

Quando os testes forem implementados:

```bash
cd backend
./mvnw test
```

## Checklist de entrega

- [ ] Código criado
- [ ] Banco configurado
- [ ] Docker Compose funcionando
- [ ] Endpoints implementados
- [ ] Validações implementadas
- [ ] Tratamento de erros implementado
- [ ] Testes principais criados
- [ ] README atualizado
- [ ] Documentação técnica preenchida
- [ ] Commits organizados

## Melhorias futuras

Depois que a versão básica funcionar, evoluir com:

- Mais testes
- Observabilidade
- Logs estruturados
- Melhor tratamento de erros
- CI/CD
- Frontend simples
- Documentação OpenAPI/Swagger
