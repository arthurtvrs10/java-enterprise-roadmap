# Padrão Docker e Variáveis de Ambiente

## `.env.example`

Todo projeto deve ter um `.env.example`.

Nunca commite `.env` real.

Exemplo:

```txt
DATABASE_URL=
DATABASE_USERNAME=
DATABASE_PASSWORD=
JWT_SECRET=
REDIS_HOST=
REDIS_PORT=
KAFKA_BOOTSTRAP_SERVERS=
```

## Docker Compose

Use Docker Compose para dependências:

- PostgreSQL
- Redis
- Kafka
- Mailhog quando simular e-mail
- Prometheus/Grafana em observabilidade

## Comandos

```bash
docker compose up -d
docker compose logs -f
docker compose down
docker compose down -v
```

## Regra

O projeto deve ser fácil de rodar por outra pessoa.
