# Como Implementar um Endpoint

Este guia mostra o caminho mental para criar um endpoint em Spring Boot.

Exemplo:

```txt
POST /clientes
```

Objetivo: cadastrar um cliente.

---

## 1. Criar o DTO de entrada

Pesquise:

```txt
Spring Boot request DTO validation
```

Exemplo:

```java
public record CreateCustomerRequest(
    @NotBlank String name,
    @NotBlank String cpf,
    @Email String email,
    @NotBlank String phone
) {}
```

---

## 2. Criar a Entity

Pesquise:

```txt
JPA entity Spring Boot example
```

Exemplo:

```java
@Entity
@Table(name = "customers")
public class Customer {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private String name;
    private String cpf;
    private String email;
    private String phone;
}
```

---

## 3. Criar o Repository

Pesquise:

```txt
Spring Data JPA repository findByEmail
```

Exemplo:

```java
public interface CustomerRepository extends JpaRepository<Customer, UUID> {
    boolean existsByCpf(String cpf);
    boolean existsByEmail(String email);
}
```

---

## 4. Criar o Service

Pesquise:

```txt
Spring Boot service layer example
```

Aqui ficam as regras de negócio.

Exemplo:

```java
@Service
public class CustomerService {
    public CustomerResponse create(CreateCustomerRequest request) {
        // validar duplicidade
        // criar entity
        // salvar
        // retornar response
    }
}
```

---

## 5. Criar o Controller

Pesquise:

```txt
Spring Boot RestController POST example
```

Exemplo:

```java
@RestController
@RequestMapping("/customers")
public class CustomerController {
    @PostMapping
    public ResponseEntity<CustomerResponse> create(@Valid @RequestBody CreateCustomerRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }
}
```

---

## 6. Criar tratamento de erro

Pesquise:

```txt
Spring Boot RestControllerAdvice exception handler
```

Crie erros padronizados para:

- validação;
- entidade não encontrada;
- duplicidade;
- erro interno.

---

## 7. Testar no Postman

Exemplo de JSON:

```json
{
  "name": "Arthur Tavares",
  "cpf": "12345678900",
  "email": "arthur@email.com",
  "phone": "61999999999"
}
```

---

## 8. Criar teste

Pesquise:

```txt
JUnit Mockito service test Spring Boot
MockMvc post json test
```

Teste pelo menos:

- cadastro válido;
- CPF duplicado;
- e-mail duplicado;
- nome vazio.

---

## Fluxo mental

Sempre pense assim:

```txt
Request -> Controller -> Service -> Repository -> Database
Response <- Controller <- Service <- Repository <- Database
```

Nunca coloque regra de negócio diretamente no Controller.
