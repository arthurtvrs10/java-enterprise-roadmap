# Arquitetura de Microsserviços

```mermaid
flowchart LR
    WebAdmin[Web Admin React] --> Gateway[API Gateway]
    Gateway --> Auth[Auth Service]
    Gateway --> Customers[Customer Service]
    Gateway --> Products[Product Service]
    Gateway --> Orders[Order Service]
    Orders --> Kafka[(Kafka)]
    Kafka --> Notifications[Notification Service]
    Kafka --> Payments[Payment Service]
    Auth --> AuthDB[(PostgreSQL)]
    Customers --> CustomerDB[(PostgreSQL)]
    Products --> ProductDB[(PostgreSQL)]
    Orders --> OrderDB[(PostgreSQL)]
    Products --> Redis[(Redis)]
```
