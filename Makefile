start:
	docker compose up -d

stop:
	docker compose down

logs:
	docker compose logs -f

test:
	@echo "Execute os testes dentro de cada projeto específico."
	@echo "Exemplo: cd projects/01-crm-clientes/backend && ./mvnw test"

reset-db:
	docker compose down -v
	docker compose up -d

frontend:
	cd apps/web-admin && npm install && npm run dev
