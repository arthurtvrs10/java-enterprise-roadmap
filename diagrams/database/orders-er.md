# Modelo de Banco — Pedidos

```mermaid
erDiagram
    CUSTOMER ||--o{ ORDERS : places
    ORDERS ||--o{ ORDER_ITEM : contains
    PRODUCT ||--o{ ORDER_ITEM : selected

    CUSTOMER {
        uuid id
        string name
        string email
        string cpf
    }

    PRODUCT {
        uuid id
        string name
        decimal price
        int stock
    }

    ORDERS {
        uuid id
        uuid customer_id
        decimal total
        string status
        datetime created_at
    }

    ORDER_ITEM {
        uuid id
        uuid order_id
        uuid product_id
        int quantity
        decimal unit_price
        decimal subtotal
    }
```
