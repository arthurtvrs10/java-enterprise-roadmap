# Deploy do Site

## Opção 1 — Vercel

1. Suba o repositório para o GitHub.
2. Acesse a Vercel.
3. Importe o repositório.
4. Configure o root do projeto como:

```txt
apps/roadmap-site
```

5. Build command:

```txt
npm run build
```

6. Output padrão do Next.js.

## Opção 2 — Rodar local

```bash
cd apps/roadmap-site
npm install
npm run dev
```

## Variáveis opcionais

Crie `.env.local` se quiser personalizar links:

```txt
NEXT_PUBLIC_GITHUB_URL=https://github.com/seu-usuario/fullstack-enterprise-roadmap
NEXT_PUBLIC_DOCS_URL=https://github.com/seu-usuario/fullstack-enterprise-roadmap/tree/main/docs
```
