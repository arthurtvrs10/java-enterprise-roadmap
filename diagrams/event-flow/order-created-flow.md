# Fluxo de Pedido Criado

```mermaid
sequenceDiagram
    participant User
    participant WebAdmin
    participant Gateway
    participant OrderService
    participant Kafka
    participant PaymentService
    participant NotificationService

    User->>WebAdmin: Cria pedido
    WebAdmin->>Gateway: POST /orders
    Gateway->>OrderService: Encaminha requisição
    OrderService->>OrderService: Valida estoque e calcula total
    OrderService->>Kafka: Publica OrderCreated
    Kafka->>PaymentService: Consome evento
    Kafka->>NotificationService: Consome evento
```
