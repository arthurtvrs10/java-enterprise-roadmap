# Comandos Essenciais

Este arquivo existe para quem ainda não domina terminal, Git, Docker, Maven e Node.

---

## Terminal

Entrar em uma pasta:

```bash
cd nome-da-pasta
```

Voltar uma pasta:

```bash
cd ..
```

Listar arquivos:

```bash
ls
```

No Windows PowerShell:

```powershell
dir
```

Criar pasta:

```bash
mkdir nome-da-pasta
```

---

## Git

Iniciar repositório:

```bash
git init
```

Ver status:

```bash
git status
```

Adicionar arquivos:

```bash
git add .
```

Criar commit:

```bash
git commit -m "docs: estrutura inicial"
```

Criar branch:

```bash
git checkout -b feature/01-crm-backend
```

Enviar para o GitHub:

```bash
git push -u origin main
```

---

## Maven

Rodar aplicação Spring Boot:

```bash
./mvnw spring-boot:run
```

No Windows:

```bash
mvnw.cmd spring-boot:run
```

Rodar testes:

```bash
./mvnw test
```

Gerar build:

```bash
./mvnw clean package
```

---

## Docker

Subir containers:

```bash
docker compose up -d
```

Ver containers:

```bash
docker ps
```

Ver logs:

```bash
docker compose logs -f
```

Parar containers:

```bash
docker compose down
```

Apagar volumes:

```bash
docker compose down -v
```

---

## Node e React

Instalar dependências:

```bash
npm install
```

Rodar frontend:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Testes:

```bash
npm test
```
