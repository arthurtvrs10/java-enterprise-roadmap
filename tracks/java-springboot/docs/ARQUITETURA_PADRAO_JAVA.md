# Arquitetura Padrão Java

```txt
controller -> service -> repository -> database
```

## Pacotes sugeridos

```txt
src/main/java/com/roadmap/project/
├── controller
├── service
├── repository
├── entity
├── dto
├── mapper
├── exception
├── config
└── security
```

## Regra

Controller não deve conter regra de negócio.
