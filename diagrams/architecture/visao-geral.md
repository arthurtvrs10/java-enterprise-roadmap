# Visão Geral

```mermaid
flowchart LR
    Web[apps/web-admin] --> Java[tracks/java-springboot]
    Web --> Node[tracks/node-nestjs]
    Java --> PG[(PostgreSQL)]
    Node --> PG
    Java --> Redis[(Redis)]
    Node --> Redis
    Java --> Kafka[(Kafka)]
    Node --> Kafka
```
