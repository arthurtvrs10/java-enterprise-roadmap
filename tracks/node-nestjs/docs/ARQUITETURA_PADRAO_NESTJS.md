# Arquitetura Padrão NestJS

```txt
request -> controller -> dto/pipe -> service -> prisma/typeorm -> database
```

## Estrutura sugerida

```txt
src/
├── main.ts
├── app.module.ts
├── common/
│   ├── filters
│   ├── guards
│   ├── interceptors
│   └── pipes
├── database/
│   └── prisma.service.ts
└── modules/
    └── customers/
        ├── customers.module.ts
        ├── customers.controller.ts
        ├── customers.service.ts
        └── dto/
```

## Regra

Controller recebe requisição.  
Service executa regra.  
Banco fica isolado via Prisma/TypeORM.
